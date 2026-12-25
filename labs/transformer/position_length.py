"""Lab: three ways to give positions, tested on longer sentences. Then sharing K and V between heads."""
import math

import torch
import torch.nn as nn
import torch.nn.functional as F

from common import EOS, PAD, Vocab, count, fit, pad, positions, save
from data import make

SEEDS, STEPS, D, LAYERS = range(3), 900, 48, 2


def rotate(x):
    """RoPE: turn each pair of numbers in a query or key by an angle that grows with its position."""
    n, d = x.shape[-2:]
    angle = torch.arange(n)[:, None] * 10000 ** (-torch.arange(0, d, 2) / d)
    a, b = x[..., 0::2], x[..., 1::2]
    return torch.stack([a * angle.cos() - b * angle.sin(), a * angle.sin() + b * angle.cos()], -1).flatten(-2)


class Block(nn.Module):
    def __init__(self, d, heads, kv_heads, rope):
        super().__init__()
        self.heads, self.kv_heads, self.rope = heads, kv_heads, rope
        size = d // heads
        self.q, self.out = nn.Linear(d, d, bias=False), nn.Linear(d, d, bias=False)
        self.k, self.v = (nn.Linear(d, size * kv_heads, bias=False) for _ in range(2))
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.ReLU(), nn.Linear(4 * d, d))
        self.norm1, self.norm2 = nn.LayerNorm(d), nn.LayerNorm(d)

    def forward(self, x, mask):
        h = self.norm1(x)
        split = lambda t, heads: t.unflatten(-1, (heads, -1)).transpose(1, 2)
        q, k, v = split(self.q(h), self.heads), split(self.k(h), self.kv_heads), split(self.v(h), self.kv_heads)
        if self.rope:
            q, k = rotate(q), rotate(k)
        k, v = (t.repeat_interleave(self.heads // self.kv_heads, 1) for t in (k, v))  # several heads read the same K and V
        a = F.scaled_dot_product_attention(q, k, v, attn_mask=mask)
        x = x + self.out(a.transpose(1, 2).flatten(2))
        return x + self.mlp(self.norm2(x))


class Tagger(nn.Module):
    """One Vietnamese word for each English word."""

    def __init__(self, kind, d=D, heads=4, kv_heads=4):
        super().__init__()
        self.kind = kind
        self.embed = nn.Embedding(len(en_vocab), d, PAD)
        nn.init.normal_(self.embed.weight, std=d ** -0.5)
        if kind == "learned":
            self.table = nn.Parameter(torch.randn(64, d))
        self.blocks = nn.ModuleList(Block(d, heads, kv_heads, kind == "RoPE") for _ in range(LAYERS))
        self.norm, self.out = nn.LayerNorm(d), nn.Linear(d, len(vi_vocab))

    def forward(self, ids):
        x = self.embed(ids) * math.sqrt(self.embed.embedding_dim)
        if self.kind != "RoPE":
            x = x + (self.table[:ids.shape[1]] if self.kind == "learned" else positions(*x.shape[1:]))
        mask = (ids != PAD)[:, None, None]
        for block in self.blocks:
            x = block(x, mask)
        return self.out(self.norm(x))


def encode(examples):
    return (pad([en_vocab.encode(e[0]) + [EOS] for e in examples]), pad([vi_vocab.encode(e[1]) + [EOS] for e in examples]))


def train_model(seed, src, tgt, steps, **kw):
    torch.manual_seed(seed)
    model = Tagger(**kw)
    loss = lambda i: F.cross_entropy(model(src[i]).flatten(0, 1), tgt[i].flatten(), ignore_index=PAD)
    return model, fit(model, loss, len(src), steps)[1]


@torch.no_grad()
def score(model, examples):
    src, tgt = encode(examples)
    guess = model(src).argmax(-1)
    right = (guess == tgt) | (tgt == PAD)
    return 100 * right.all(1).float().mean().item(), 100 * right[tgt != PAD].float().mean().item(), guess


one, two = make(3000, 0), make(3000, 5, clauses=2)
train = one + two
en_vocab, vi_vocab = Vocab([e[0] for e in train]), Vocab([e[1] for e in train])
tests = {k: make(400, 10 + k, clauses=k, exclude=train) for k in (1, 2, 3)}
src, tgt = encode(train)
rows, outputs = [], {}
for kind in ("learned", "sine and cosine", "RoPE"):
    row = {"variant": kind, **{f"exact_{k}_clauses": [] for k in tests}, "words_3_clauses": [], "seconds": []}
    for seed in SEEDS:
        model, seconds = train_model(seed, src, tgt, STEPS, kind=kind)
        for k, examples in tests.items():
            sentence, word, guess = score(model, examples)
            row[f"exact_{k}_clauses"].append(sentence)
        row["words_3_clauses"].append(word)
        row["seconds"].append(seconds)
        outputs.setdefault(kind, guess)
    rows.append({**row, "params": count(model)})
    print(rows[-1], flush=True)

# Grouped-query attention: 8 heads for Q, fewer for K and V. One clause is enough here.
src, tgt = encode(one)
for kv_heads in (8, 2, 1):
    runs = [train_model(seed, src, tgt, 300, kind="RoPE", d=64, heads=8, kv_heads=kv_heads) for seed in SEEDS]
    rows.append({"variant": f"{kv_heads} K,V heads for 8 Q heads", "exact_1_clauses": [score(m, tests[1])[0] for m, _ in runs],
                 "seconds": [s for _, s in runs], "params": count(runs[0][0]),
                 "cache_numbers_per_word": LAYERS * 2 * kv_heads * 64 // 8})
    print(rows[-1], flush=True)

read = lambda ids, n: " ".join(vi_vocab.words[i] for i in ids[:n].tolist())
examples = [{"english": " ".join(en), "correct": " ".join(gloss), **{n: read(g[i], len(en)) for n, g in outputs.items()}}
            for i, (en, gloss, _) in enumerate(tests[3][:6])]
save("position_length", {"train": len(train), "test": 400, "steps": STEPS, "d": D, "layers": LAYERS, "lr": 2e-3,
                         "longest_training_sentence": max(len(e[0]) for e in train),
                         "longest_test_sentence": max(len(e[0]) for e in tests[3]), "examples": examples}, rows)
