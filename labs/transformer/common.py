"""Training loop, black-box translator and scoring shared by the Transformer labs."""
import json
import math
import time
import warnings
from pathlib import Path

import torch
import torch.nn as nn
import torch.nn.functional as F

PAD, EOS, UNK = 0, 1, 2
SPECIAL = ["<PAD>", "<EOS>", "<UNK>"]
torch.set_num_threads(1)
warnings.filterwarnings("ignore", message="enable_nested_tensor")


class Vocab:
    def __init__(self, sentences):
        self.words = SPECIAL + sorted({w for s in sentences for w in s} - set(SPECIAL))
        self.ids = {w: i for i, w in enumerate(self.words)}

    def __len__(self):
        return len(self.words)

    def encode(self, words):
        return [self.ids.get(w, UNK) for w in words]


def pad(rows):
    n = max(map(len, rows))
    return torch.tensor([r + [PAD] * (n - len(r)) for r in rows])


def positions(length, d):
    pos = torch.arange(length)[:, None]
    freq = torch.exp(-math.log(10000) * torch.arange(0, d, 2) / d)
    out = torch.zeros(length, d)
    out[:, 0::2], out[:, 1::2] = torch.sin(pos * freq), torch.cos(pos * freq)
    return out


class Translator(nn.Module):
    """nn.Transformer as a black box: source ids and the words written so far in, scores out."""

    def __init__(self, n_src, n_tgt, d=64, heads=4, layers=2, dropout=0.0, use_positions=True):
        super().__init__()
        self.d, self.use_positions = d, use_positions
        self.src, self.tgt = nn.Embedding(n_src, d, PAD), nn.Embedding(n_tgt, d, PAD)
        for e in (self.src, self.tgt):
            nn.init.normal_(e.weight, std=d ** -0.5)
        self.net = nn.Transformer(d, heads, layers, layers, 4 * d, dropout, batch_first=True, norm_first=True)
        self.net.encoder.enable_nested_tensor = False
        self.out = nn.Linear(d, n_tgt)

    def embed(self, table, ids):
        x = table(ids) * math.sqrt(self.d)
        return x + positions(ids.shape[1], self.d) if self.use_positions else x

    def encode(self, src):
        return self.net.encoder(self.embed(self.src, src), src_key_padding_mask=src == PAD)

    def decode(self, tgt, memory, src, causal=True):
        t = tgt.shape[1]
        mask = torch.ones(t, t, dtype=torch.bool).triu(1) if causal else None
        h = self.net.decoder(self.embed(self.tgt, tgt), memory, tgt_mask=mask, memory_key_padding_mask=src == PAD)
        return self.out(h)

    def forward(self, src, tgt, causal=True):
        return self.decode(tgt, self.encode(src), src, causal)


def pairs(examples, src_vocab, tgt_vocab):
    """Source ids, and target ids with <EOS> at both ends (the chapter starts the Decoder with <EOS>)."""
    return (pad([src_vocab.encode(en) + [EOS] for en, _, _ in examples]),
            pad([[EOS] + tgt_vocab.encode(vi) + [EOS] for _, _, vi in examples]))


def fit(model, loss_fn, n, steps, lr=2e-3, batch=64, warmup=100, clip=1.0):
    """loss_fn receives a batch of example indices. Returns the loss curve and the seconds spent."""
    opt = torch.optim.AdamW(model.parameters(), lr=lr)
    model.train()
    start, curve = time.time(), []
    for step in range(steps):
        rate = lr * (min(1, (step + 1) / warmup) if warmup else 1) * (1 - step / steps)
        for group in opt.param_groups:
            group["lr"] = rate
        loss = loss_fn(torch.randint(0, n, (batch,)))
        opt.zero_grad()
        loss.backward()
        if clip:
            nn.utils.clip_grad_norm_(model.parameters(), clip)
        opt.step()
        curve.append(loss.item())
    model.eval()
    return curve, time.time() - start


def seq2seq_loss(model, src, tgt, **kw):
    return lambda i: F.cross_entropy(model(src[i], tgt[i, :-1], **kw).flatten(0, 1), tgt[i, 1:].flatten(), ignore_index=PAD)


@torch.no_grad()
def translate(model, src, max_len, **kw):
    """Greedy: write one word at a time, always the most likely one."""
    memory, out = model.encode(src), torch.full((len(src), 1), EOS)
    for _ in range(max_len):
        out = torch.cat([out, model.decode(out, memory, src, **kw)[:, -1:].argmax(-1)], 1)
    return out


def exact(guess, target):
    """Share of sentences (0 to 100) where every word up to <EOS> is right."""
    cut = lambda row: row[1:row.index(EOS, 1)] if EOS in row[1:] else row[1:]
    pairs_ = list(zip(guess.tolist(), target.tolist()))
    return 100 * sum(cut(g) == cut(t) for g, t in pairs_) / len(pairs_)


def count(model):
    return sum(p.numel() for p in model.parameters())


def save(lab, setup, rows):
    """rows: one dict per variant. A list of numbers is one value per seed; mean, min and max are added."""
    out = []
    for row in rows:
        new = {}
        for k, v in row.items():
            if isinstance(v, list) and v and all(isinstance(x, (int, float)) for x in v):
                real = [x for x in v if x == x]  # NaN: nothing to measure for that seed, saved as null
                v = {"mean": round(sum(real) / len(real), 2), "min": round(min(real), 2), "max": round(max(real), 2),
                     "seeds": [round(x, 2) if x == x else None for x in v]}
            new[k] = v
        out.append(new)
    path = Path(__file__).parent / "results" / f"{lab}.json"
    path.write_text(json.dumps({"setup": setup, "rows": out}, ensure_ascii=False, indent=1) + "\n")
    print(path.read_text())
