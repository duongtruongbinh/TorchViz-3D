"""Traditional text cleaning before the black box: does it help a translator, or delete what it needs?"""
import unicodedata

import nltk
import torch
from nltk.corpus import stopwords
from nltk.stem.snowball import SnowballStemmer

from common import Translator, Vocab, count, exact, fit, pairs, save, seq2seq_loss, translate
from data import make

SEEDS, STEPS = 3, 500
nltk.download("stopwords", quiet=True)
STOPWORDS = set(stopwords.words("french"))
stem = SnowballStemmer("french").stem


def lowercase_no_accents(words):
    return ["".join(c for c in unicodedata.normalize("NFD", w.lower()) if not unicodedata.combining(c)) for w in words]


CLEANERS = {
    "nothing": lambda words: words,
    "lowercase, no accents": lowercase_no_accents,
    "stemming": lambda words: [stem(w) for w in words],
    "no stopwords": lambda words: [w for w in words if w not in STOPWORDS],
}
train = make(4000, seed=0, tenses=True)
test = make(500, seed=1, tenses=True, exclude=train)
en_vocab = Vocab([en for _, _, en in train])


def read(ids, vocab):
    words = [vocab.words[i] for i in ids.tolist()[1:]]
    return " ".join(words[:words.index("<EOS>")] if "<EOS>" in words else words)


def run(clean, seed, lr=3e-3):
    cleaned = lambda examples: [(clean(fr), gloss, en) for fr, gloss, en in examples]
    fr_vocab = Vocab([fr for fr, _, _ in cleaned(train)])
    src, tgt = pairs(cleaned(train), fr_vocab, en_vocab)
    x, y = pairs(cleaned(test), fr_vocab, en_vocab)
    torch.manual_seed(seed)
    model = Translator(len(fr_vocab), len(en_vocab), d=48, layers=1)
    curve, seconds = fit(model, seq2seq_loss(model, src, tgt), len(src), STEPS, lr=lr)
    guess = translate(model, x, y.shape[1])
    return {"exact": exact(guess, y), "final_loss": curve[-1], "seconds": seconds, "params": count(model),
            "vocab_size": len(fr_vocab), "guess": guess}


if __name__ == "__main__":
    rows = []
    for name, clean in CLEANERS.items():
        runs = [run(clean, seed) for seed in range(SEEDS)]
        rows.append({"variant": name, "cleaned": [" ".join(clean(fr)) for fr, _, _ in test[:6]],
                     "outputs": [read(g, en_vocab) for g in runs[0]["guess"][:6]], "vocab_size": runs[0]["vocab_size"],
                     "source_words": round(sum(len(clean(fr)) for fr, _, _ in train) / len(train), 1),
                     "params": runs[0]["params"],
                     **{k: [r[k] for r in runs] for k in ("exact", "final_loss", "seconds")}})
    used = {w for fr, _, _ in train for w in fr}
    save("preprocessing", {"seeds": SEEDS, "steps": STEPS, "train": len(train), "test": len(test), "lr": 3e-3, "d": 48, "layers": 1,
                           "examples": [{"french": " ".join(fr), "english": " ".join(en)} for fr, _, en in test[:6]],
                           "stopwords_in_data": sorted(used & STOPWORDS)}, rows)
