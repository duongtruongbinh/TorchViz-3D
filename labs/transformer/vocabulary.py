"""A word Vocabulary keeps only the N most frequent French words. The others all become <UNK>."""
import random
from collections import Counter

import torch

from common import SPECIAL, UNK, Translator, Vocab, count, exact, fit, pairs, save, seq2seq_loss, translate
from data import FEMININE, MASCULINE, make

SEEDS, STEPS = 3, 500
KEEP = [None, 30, 25, 20, 15]  # None keeps every word

# In real text a few words are very common and most are rare. Here noun number k of each gender is k times rarer.
RARITY = {fr: k for nouns in (MASCULINE, FEMININE) for k, (fr, _, _) in enumerate(nouns, 1)}


def skewed(n, seed, exclude=()):
    r, out = random.Random(seed), []
    for example in make(8 * n, seed, exclude=exclude):
        chance = 1.0
        for word in example[0]:
            chance /= RARITY.get(word, 1)
        if r.random() < chance:
            out.append(example)
    return out[:n]


train = skewed(4000, seed=0)
test = skewed(500, seed=1, exclude=train)
frequency = Counter(w for fr, _, _ in train for w in fr)
en_vocab = Vocab([en for _, _, en in train])


def read(ids, vocab):
    words = [vocab.words[i] for i in ids.tolist()[1:]]
    return " ".join(words[:words.index("<EOS>")] if "<EOS>" in words else words)


def run(keep, seed, lr=3e-3):
    fr_vocab = Vocab([[w for w, _ in frequency.most_common(keep)]])
    src, tgt = pairs(train, fr_vocab, en_vocab)
    x, y = pairs(test, fr_vocab, en_vocab)
    torch.manual_seed(seed)
    model = Translator(len(fr_vocab), len(en_vocab), d=48, layers=1)
    _, seconds = fit(model, seq2seq_loss(model, src, tgt), len(src), STEPS, lr=lr)
    guess = translate(model, x, y.shape[1])
    has_unk = (x == UNK).any(1)
    return {"exact": exact(guess, y), "seconds": seconds, "params": count(model), "guess": guess, "fr_vocab": fr_vocab,
            "exact_with_unk": exact(guess[has_unk], y[has_unk]) if has_unk.any() else None,
            "exact_without_unk": exact(guess[~has_unk], y[~has_unk]) if (~has_unk).any() else None}


if __name__ == "__main__":
    rows, words = [], [w for fr, _, _ in test for w in fr]
    for keep in KEEP:
        runs = [run(keep, seed) for seed in range(SEEDS)]
        known = runs[0]["fr_vocab"].ids
        rows.append({"variant": f"{keep or len(frequency)} words", "vocab_size": len(known) - len(SPECIAL),
                     "unk_tokens_percent": round(100 * sum(w not in known for w in words) / len(words), 1),
                     "sentences_with_unk_percent": round(100 * sum(any(w not in known for w in fr) for fr, _, _ in test) / len(test), 1),
                     "dropped_words": [w for w in frequency if w not in known], "params": runs[0]["params"],
                     "outputs": [read(g, en_vocab) for g in runs[0]["guess"][:6]],
                     **{k: [r[k] for r in runs] for k in ("exact", "exact_with_unk", "exact_without_unk", "seconds")
                        if runs[0][k] is not None}})
    save("vocabulary", {"seeds": SEEDS, "steps": STEPS, "train": len(train), "test": len(test), "lr": 3e-3, "d": 48, "layers": 1,
                        "examples": [{"french": " ".join(fr), "english": " ".join(en)} for fr, _, en in test[:6]],
                        "word_counts": dict(frequency.most_common())}, rows)
