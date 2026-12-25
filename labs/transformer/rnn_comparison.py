"""RNN and LSTM against the Transformer: the same sentences, about the same number of parameters.

nn.RNN and nn.LSTM hand only the last hidden state to the decoder (no attention).
"""
import random
import time

import torch
import torch.nn as nn

from common import EOS, PAD, Translator, Vocab, count, exact, fit, pairs, save, seq2seq_loss, translate
from data import make

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
torch.set_default_device(DEVICE)  # every new tensor and layer goes there
SEEDS, STEPS = 3, 800
VARIANTS = {"nn.RNN": (nn.RNN, 192, 1e-3), "nn.LSTM": (nn.LSTM, 96, 1e-2), "nn.Transformer": (None, 48, 3e-3)}


class Recurrent(nn.Module):
    def __init__(self, kind, n_src, n_tgt, d):
        super().__init__()
        self.src, self.tgt = nn.Embedding(n_src, d, PAD), nn.Embedding(n_tgt, d, PAD)
        self.encoder, self.decoder = kind(d, d, batch_first=True), kind(d, d, batch_first=True)
        self.out = nn.Linear(d, n_tgt)

    def encode(self, src):
        lengths = (src != PAD).sum(1).cpu()  # stop at the last real word, not at the padding
        packed = nn.utils.rnn.pack_padded_sequence(self.src(src), lengths, batch_first=True, enforce_sorted=False)
        return self.encoder(packed)[1]  # only the last hidden state

    def forward(self, src, tgt):
        return self.decode(tgt, self.encode(src), src)

    def decode(self, tgt, state, src):
        return self.out(self.decoder(self.tgt(tgt), state)[0])


def build(kind, d, n_src, n_tgt):
    return Recurrent(kind, n_src, n_tgt, d) if kind else Translator(n_src, n_tgt, d=d)


def load():
    """Join 1, 2 or 3 short clauses with a full stop. The clauses of the tests never appear in training."""
    short = [e for e in make(40000, seed=0) if len(e[0]) <= 7]
    r, cut = random.Random(0), len(short) * 4 // 5

    def join(clauses, n, k):
        picked = [r.sample(clauses, k) for _ in range(n)]
        return [tuple(sum((c[side] + ["."] for c in p), []) for side in range(3)) for p in picked]

    train = [e for k in (1, 2, 3) for e in join(short[:cut], 4000, k)]
    tests = {k: join(short[cut:], 300, k) for k in (1, 2, 3)}
    return train, tests, Vocab([en for en, _, _ in train]), Vocab([vi for _, _, vi in train])


def words_right(guess, target):
    """Share of words (0 to 100) that are right at their position: a softer score than exact()."""
    real = (target != PAD) & (target != EOS)
    return 100 * (guess[:, :target.shape[1]] == target)[real].float().mean().item()


def read(ids, vocab):
    words = [vocab.words[i] for i in ids.tolist()[1:]]
    return " ".join(words[:words.index("<EOS>")] if "<EOS>" in words else words)


def run(kind, d, lr, seed, steps, train, tests, en_vocab, vi_vocab):
    torch.manual_seed(seed)
    model = build(kind, d, len(en_vocab), len(vi_vocab))
    src, tgt = pairs(train, en_vocab, vi_vocab)

    def loss(i):  # cut the padding that this batch does not need
        x, y = src[i], tgt[i]
        x, y = x[:, :(x != PAD).sum(1).max()], y[:, :(y != PAD).sum(1).max()]
        return seq2seq_loss(model, x, y)(slice(None))

    curve, seconds = fit(model, loss, len(src), steps, lr=lr)
    scores, words, outputs = {}, {}, {}
    for k, test in tests.items():
        x, y = pairs(test, en_vocab, vi_vocab)
        outputs[k] = translate(model, x, y.shape[1])
        scores[k], words[k] = exact(outputs[k], y), words_right(outputs[k], y)
    return model, scores, words, seconds, curve, outputs


def milliseconds(layer, length, d, repeats=5):
    """Fastest of a few encoder forward and backward passes on 16 random sequences."""
    x, best = torch.randn(16, length, d), float("inf")
    for _ in range(repeats):
        start = time.time()
        y = layer(x)
        (y[0] if isinstance(y, tuple) else y).sum().backward()
        if DEVICE == "cuda":
            torch.cuda.synchronize()
        best = min(best, time.time() - start)
    return 1000 * best


def speed(kind, d):
    if kind:
        layer = kind(d, d, batch_first=True)
    else:
        layer = nn.TransformerEncoder(
            nn.TransformerEncoderLayer(d, 4, 4 * d, 0.0, batch_first=True, norm_first=True), 2, enable_nested_tensor=False)
    return {"encoder_params": count(layer), **{f"ms_{t}_tokens": round(milliseconds(layer, t, d), 1) for t in (16, 64, 256, 1024)}}


if __name__ == "__main__":
    data, rows = load(), []
    for name, (kind, d, lr) in VARIANTS.items():
        runs = [run(kind, d, lr, seed, STEPS, *data) for seed in range(SEEDS)]
        rows.append({"variant": name, "d": d, "lr": lr, "params": count(runs[0][0]),
                     **{f"exact_{k}_clauses": [r[1][k] for r in runs] for k in (1, 2, 3)},
                     **{f"words_right_{k}_clauses": [r[2][k] for r in runs] for k in (1, 2, 3)},
                     "final_loss": [r[4][-1] for r in runs], "seconds": [r[3] for r in runs],
                     "outputs": [read(runs[0][5][k][i], data[3]) for k in (1, 2, 3) for i in range(2)],
                     **speed(kind, d)})
    save("rnn_comparison", {"device": DEVICE, "seeds": SEEDS, "steps": STEPS, "batch": 64, "train": len(data[0]),
                            "test_per_length": 300, "speed": "encoder forward + backward, 16 sequences",
                            "examples": [{"english": " ".join(en), "vietnamese": " ".join(vi)}
                                         for k in (1, 2, 3) for en, _, vi in data[1][k][:2]]}, rows)
