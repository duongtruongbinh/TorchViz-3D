"""Lab: a decoder-only translator, then the same model with a cache of K and V."""
import math
import time

import torch
import torch.nn as nn
import torch.nn.functional as F

from common import EOS, PAD, Vocab, count, fit, pad, positions, save
from data import make

SEEDS, STEPS, D, HEADS, LAYERS = range(3), 500, 64, 4, 3


class Block(nn.Module):
    def __init__(self, d, heads):
        super().__init__()
        self.heads = heads
        self.q, self.k, self.v, self.out = (nn.Linear(d, d, bias=False) for _ in range(4))
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))
        self.norm1, self.norm2 = nn.LayerNorm(d), nn.LayerNorm(d)

    def forward(self, x, cache=None):
        split = lambda t: t.unflatten(-1, (self.heads, -1)).transpose(1, 2)
        h = self.norm1(x)
        q, k, v = split(self.q(h)), split(self.k(h)), split(self.v(h))
        if cache is not None:
            if "k" in cache:                      # join the saved K and V with those of the new word
                k, v = torch.cat([cache["k"], k], 2), torch.cat([cache["v"], v], 2)
            cache["k"], cache["v"] = k, v
        # One new word may look at everything saved, so it needs no mask
        a = F.scaled_dot_product_attention(q, k, v, is_causal=q.shape[2] > 1)
        x = x + self.out(a.transpose(1, 2).flatten(2))
        return x + self.mlp(self.norm2(x))


class DecoderOnly(nn.Module):
    def __init__(self, words, d=D, heads=HEADS, layers=LAYERS):
        super().__init__()
        self.embed = nn.Embedding(words, d, PAD)
        nn.init.normal_(self.embed.weight, std=d ** -0.5)
        self.blocks = nn.ModuleList(Block(d, heads) for _ in range(layers))
        self.norm, self.out = nn.LayerNorm(d), nn.Linear(d, words)
        self.register_buffer("pos", positions(600, d))

    def forward(self, ids, caches=None, start=0):
        x = self.embed(ids) * math.sqrt(self.embed.embedding_dim) + self.pos[start:start + ids.shape[1]]
        for i, block in enumerate(self.blocks):
            x = block(x, caches[i] if caches else None)
        return self.out(self.norm(x))


@torch.no_grad()
def write(model, prompt, n, use_cache, stop=None):
    ids = torch.tensor([prompt])
    caches = [{} for _ in model.blocks] if use_cache else None
    new, start = ids, 0
    for _ in range(n):
        scores = model(new, caches, start) if use_cache else model(ids)
        word = scores[:, -1:].argmax(-1)
        start, new = ids.shape[1], word           # with a cache, the next step reads only this word
        ids = torch.cat([ids, word], 1)
        if word.item() == stop:
            break
    return ids[0, len(prompt):].tolist()


train = make(4000, 0)
test = make(300, 1, exclude=train)
text = lambda e: e[0] + ["<SEP>"] + e[2]          # one sequence: English, separator, Vietnamese
vocab = Vocab([text(e) for e in train])
ids = pad([vocab.encode(text(e)) + [EOS] for e in train])
target = ids[:, 1:].clone()
sep = (ids == vocab.ids["<SEP>"]).int().argmax(1)
target[torch.arange(target.shape[1]) < sep[:, None]] = PAD  # loss only on the Vietnamese part

rows = []
for name, use_cache in (("no cache", False), ("cache", True)):
    rows.append({"variant": name, "exact": [], "seconds_300_sentences": []})
same = []
for seed in SEEDS:
    torch.manual_seed(seed)
    model = DecoderOnly(len(vocab))
    loss = lambda i: F.cross_entropy(model(ids[i, :-1]).flatten(0, 1), target[i].flatten(), ignore_index=PAD)
    _, train_seconds = fit(model, loss, len(train), STEPS)
    outputs = []
    write(model, [5, 6, 7], 20, True)             # warm up, so that the timing is fair
    for row, use_cache in zip(rows, (False, True)):
        t = time.time()
        outputs.append([write(model, vocab.encode(e[0] + ["<SEP>"]), 30, use_cache, EOS) for e in test])
        row["seconds_300_sentences"].append(time.time() - t)
        row["exact"].append(100 * sum(o == vocab.encode(e[2]) + [EOS] for o, e in zip(outputs[-1], test)) / len(test))
    same.append(100 * sum(a == b for a, b in zip(*outputs)) / len(test))
    print(seed, same, rows, flush=True)

# Speed: an untrained, larger model is enough, because only the amount of work matters
torch.manual_seed(0)
big = DecoderOnly(1000, d=256, heads=8, layers=4).eval()
for use_cache in (False, True):
    write(big, [5, 6, 7], 20, use_cache)          # warm up
same_long = {}
for n in (50, 200, 500):
    out = []
    for row, use_cache in zip(rows, (False, True)):
        times = []
        for _ in range(3):
            t = time.time()
            text_ = write(big, [5, 6, 7], n, use_cache)
            times.append(time.time() - t)
        out.append(text_)
        row[f"seconds_{n}_words"] = times
    same_long[n] = out[0] == out[1]
    print(n, same_long, [r[f"seconds_{n}_words"] for r in rows], flush=True)
for row in rows:
    row["params"] = count(model)

save("kv_cache", {"train": len(train), "test": len(test), "steps": STEPS, "d": D, "layers": LAYERS, "lr": 2e-3,
                  "train_seconds": round(train_seconds, 1), "same_text_percent": same, "same_long_text": same_long,
                  "speed_model": {"d": 256, "layers": 4, "params": count(big), "trained": False},
                  "example": {"input": " ".join(test[0][0]) + " <SEP>", "output": " ".join(test[0][2])}}, rows)
