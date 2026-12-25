"""A word Vocabulary keeps only the N most frequent English words. The others all become <UNK>."""
import random
from collections import Counter

import torch

from common import SPECIAL, UNK, Translator, Vocab, count, exact, fit, pairs, save, seq2seq_loss, translate
from data import make

SEEDS, STEPS = 3, 500
KEEP = [None, 35, 30, 25, 20]  # None keeps every word

# In real text a few words are very common and most are rare. Here noun number k is about k / 2 times rarer.
NOUNS = ["girl", "dog", "boy", "cat", "car", "king", "book", "fairy", "apple", "bird", "flower", "cake"]
RARITY = {noun: 1 + k // 2 for k, noun in enumerate(NOUNS)}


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
frequency = Counter(w for en, _, _ in train for w in en)
vi_vocab = Vocab([vi for _, _, vi in train])


def read(ids, vocab):
    words = [vocab.words[i] for i in ids.tolist()[1:]]
    return " ".join(words[:words.index("<EOS>")] if "<EOS>" in words else words)


def run(keep, seed, lr=3e-3):
    en_vocab = Vocab([[w for w, _ in frequency.most_common(keep)]])
    src, tgt = pairs(train, en_vocab, vi_vocab)
    x, y = pairs(test, en_vocab, vi_vocab)
    torch.manual_seed(seed)
    model = Translator(len(en_vocab), len(vi_vocab), d=48, layers=1)
    _, seconds = fit(model, seq2seq_loss(model, src, tgt), len(src), STEPS, lr=lr)
    guess = translate(model, x, y.shape[1])
    has_unk = (x == UNK).any(1)
    return {"exact": exact(guess, y), "seconds": seconds, "params": count(model), "guess": guess, "en_vocab": en_vocab,
            "exact_with_unk": exact(guess[has_unk], y[has_unk]) if has_unk.any() else None,
            "exact_without_unk": exact(guess[~has_unk], y[~has_unk]) if (~has_unk).any() else None}


if __name__ == "__main__":
    rows, words = [], [w for en, _, _ in test for w in en]
    for keep in KEEP:
        runs = [run(keep, seed) for seed in range(SEEDS)]
        known = runs[0]["en_vocab"].ids
        rows.append({"variant": f"{keep or len(frequency)} words", "vocab_size": len(known) - len(SPECIAL),
                     "unk_tokens_percent": round(100 * sum(w not in known for w in words) / len(words), 1),
                     "sentences_with_unk_percent": round(100 * sum(any(w not in known for w in en) for en, _, _ in test) / len(test), 1),
                     "dropped_words": [w for w in frequency if w not in known], "params": runs[0]["params"],
                     "outputs": [read(g, vi_vocab) for g in runs[0]["guess"][:6]],
                     **{k: [r[k] for r in runs] for k in ("exact", "exact_with_unk", "exact_without_unk", "seconds")
                        if runs[0][k] is not None}})
    save("vocabulary", {"seeds": SEEDS, "steps": STEPS, "train": len(train), "test": len(test), "lr": 3e-3, "d": 48, "layers": 1,
                        "examples": [{"english": " ".join(en), "vietnamese": " ".join(vi)} for en, _, vi in test[:6]],
                        "word_counts": dict(frequency.most_common())}, rows)
