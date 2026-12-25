"""Lab: ways to pick the next word, all from the same trained model.

Some French words get several valid English translations, so the model has a real reason to be unsure.
"""
import math
import random

import torch

from common import EOS, Translator, Vocab, count, fit, pairs, save, seq2seq_loss
from data import make

SEEDS, STEPS, SAMPLES, MAX_LEN = range(3), 700, 10, 20
# "is" is the most likely first word (30 + 30), but "seeks" is the most likely translation (40)
OPTIONS = {"seeks": [("seeks", 0.4), ("is seeking", 0.3), ("is looking for", 0.3)],
           "does_not_seek": [("does not seek", 0.4), ("is not seeking", 0.3), ("is not looking for", 0.3)],
           "car": [("car", 0.7), ("automobile", 0.3)],
           "small": [("small", 0.6), ("little", 0.4)]}


def versions(words):
    """Every valid translation of a sentence, with its probability."""
    out = {"": 1.0}
    for word in " ".join(words).replace("does not seek", "does_not_seek").split():
        out = {f"{s} {new}".strip(): p * q for s, p in out.items() for new, q in OPTIONS.get(word, [(word, 1.0)])}
    return out


base = make(4000, 0)
test = [e for e in make(1000, 1, exclude=base) if len(versions(e[2])) > 1][:200]
r = random.Random(0)
train = []
for fr, gloss, en in base:
    valid = versions(en)
    for text in r.choices(list(valid), list(valid.values()), k=3):  # each sentence appears three times
        train.append((fr, gloss, text.split()))
fr_vocab, en_vocab = Vocab([e[0] for e in train]), Vocab([e[2] for e in train])
src, tgt = pairs(train, fr_vocab, en_vocab)
test_src, _ = pairs(test, fr_vocab, en_vocab)


def cut(scores, top_k=None, top_p=None):
    """Remove unlikely words: outside the k best, or outside the smallest group that reaches probability p."""
    if top_k:
        scores = scores.masked_fill(scores < scores.topk(top_k).values[:, -1:], -math.inf)
    if top_p:
        prob, order = scores.softmax(-1).sort(descending=True)
        drop = prob.cumsum(-1) - prob >= top_p    # the group is already big enough before this word
        scores = scores.masked_fill(drop.gather(-1, order.argsort(-1)), -math.inf)
    return scores


@torch.no_grad()
def write(model, src, temperature=0, **limits):
    memory, out = model.encode(src), torch.full((len(src), 1), EOS)
    for _ in range(MAX_LEN):
        scores = model.decode(out, memory, src)[:, -1]
        if temperature == 0:                      # greedy
            word = scores.argmax(-1, keepdim=True)
        else:
            word = torch.multinomial(cut(scores / temperature, **limits).softmax(-1), 1)
        out = torch.cat([out, word], 1)
    return out


@torch.no_grad()
def beam_search(model, src, width=4):
    """One sentence at a time. Keep the `width` best unfinished texts, return the most likely full one."""
    memory, texts, total = model.encode(src), torch.tensor([[EOS]]), torch.zeros(1)
    done = []
    for _ in range(MAX_LEN):
        n = len(texts)
        logp = model.decode(texts, memory.expand(n, -1, -1), src.expand(n, -1))[:, -1].log_softmax(-1)
        total, best = (total[:, None] + logp).flatten().topk(width)
        texts = torch.cat([texts[best // logp.shape[1]], (best % logp.shape[1])[:, None]], 1)
        ended = texts[:, -1] == EOS
        done += zip(total[ended].tolist(), texts[ended])
        texts, total = texts[~ended], total[~ended]
        if len(texts) == 0 or (done and max(d[0] for d in done) > total.max()):
            break
    return max(done, key=lambda d: d[0])[1] if done else texts[0]


def read(ids):
    return " ".join(en_vocab.words[i] for i in ids.tolist()[1:]).split(" <EOS>")[0]


def score(texts):
    """texts: for each test sentence, the list of outputs."""
    valid = [versions(e[2]) for e in test]
    flat = [(t, v) for ts, v in zip(texts, valid) for t in ts]
    return {"valid": 100 * sum(t in v for t, v in flat) / len(flat),
            "different": sum(len(set(ts)) for ts in texts) / len(texts),
            "different_and_valid": sum(len(set(ts) & set(v)) for ts, v in zip(texts, valid)) / len(texts),
            "most_likely": 100 * sum(v.get(t, 0) >= max(v.values()) - 1e-9 for t, v in flat) / len(flat)}


SETTINGS = [("greedy", {}), ("beam 4", None),
            ("T 0.5", {"temperature": 0.5}), ("T 1.0", {"temperature": 1.0}), ("T 1.5", {"temperature": 1.5}),
            ("T 1.5, top-k 3", {"temperature": 1.5, "top_k": 3}), ("T 1.5, top-p 0.9", {"temperature": 1.5, "top_p": 0.9})]
results, examples = {name: [] for name, _ in SETTINGS}, []
for seed in SEEDS:
    torch.manual_seed(seed)
    model = Translator(len(fr_vocab), len(en_vocab))
    seconds = fit(model, seq2seq_loss(model, src, tgt), len(train), STEPS)[1]
    for name, kw in SETTINGS:
        if name == "greedy":
            texts = [[read(row)] * SAMPLES for row in write(model, test_src)]  # always the same output
        elif name == "beam 4":
            texts = [[read(beam_search(model, row[None]))] * SAMPLES for row in test_src]
        else:
            out = [read(row) for row in write(model, test_src.repeat_interleave(SAMPLES, 0), **kw)]
            texts = [out[i:i + SAMPLES] for i in range(0, len(out), SAMPLES)]
        results[name].append(score(texts))
        if seed == 0:
            examples.append({"variant": name, "outputs": [{t: ts.count(t) for t in sorted(set(ts), key=ts.count, reverse=True)[:8]} for ts in texts[:4]]})
        print(seed, name, results[name][-1], flush=True)

save("decoding", {"train": len(train), "test": len(test), "steps": STEPS, "samples": SAMPLES, "options": OPTIONS,
                  "params": count(model), "train_seconds": round(seconds, 1),
                  "valid_translations_per_sentence": round(sum(len(versions(e[2])) for e in test) / len(test), 2),
                  "sentences": [{"french": " ".join(e[0]), "valid": versions(e[2])} for e in test[:4]], "examples": examples},
     [{"variant": name, **{k: [x[k] for x in rs] for k in rs[0]}} for name, rs in results.items()])
