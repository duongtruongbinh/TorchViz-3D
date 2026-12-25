"""Lab: where to put normalization in a 6-layer Encoder, tested with a large learning rate."""
import math

import torch
import torch.nn as nn
import torch.nn.functional as F

from common import PAD, Vocab, count, fit, pad, positions, save
from data import make

SEEDS, STEPS, D, LAYERS = range(5), 120, 48, 6
train = make(3000, 0)
test = make(400, 1, exclude=train)
en_vocab, vi_vocab = Vocab([e[0] for e in train]), Vocab([e[1] for e in train])
src, tgt = pad([en_vocab.encode(e[0]) for e in train]), pad([vi_vocab.encode(e[1]) for e in train])
test_src, test_tgt = pad([en_vocab.encode(e[0]) for e in test]), pad([vi_vocab.encode(e[1]) for e in test])


class Block(nn.Module):
    def __init__(self, where, norm):
        super().__init__()
        self.where = where
        self.attention = nn.MultiheadAttention(D, 4, batch_first=True)
        self.mlp = nn.Sequential(nn.Linear(D, 4 * D), nn.ReLU(), nn.Linear(4 * D, D))
        self.norm1, self.norm2 = (norm(D), norm(D)) if where != "none" else (nn.Identity(), nn.Identity())

    def forward(self, x, padding):
        attend = lambda q: self.attention(q, q, q, key_padding_mask=padding, need_weights=False)[0]
        if self.where == "post":                  # normalize after adding
            x = self.norm1(x + attend(x))
            return self.norm2(x + self.mlp(x))
        x = x + attend(self.norm1(x))             # normalize the input of each part ("none": Identity)
        return x + self.mlp(self.norm2(x))


class Tagger(nn.Module):
    """One Vietnamese word for each English word."""

    def __init__(self, where, norm=nn.LayerNorm):
        super().__init__()
        self.embed = nn.Embedding(len(en_vocab), D, PAD)
        nn.init.normal_(self.embed.weight, std=D ** -0.5)
        self.blocks = nn.ModuleList(Block(where, norm) for _ in range(LAYERS))
        self.last = norm(D) if where == "pre" else nn.Identity()  # Pre-LN needs one more at the end
        self.out = nn.Linear(D, len(vi_vocab))

    def forward(self, ids):
        x = self.embed(ids) * math.sqrt(D) + positions(ids.shape[1], D)
        for block in self.blocks:
            x = block(x, ids == PAD)
        return self.out(self.last(x))


VARIANTS = {"none": ("none", nn.LayerNorm), "Post-LN": ("post", nn.LayerNorm),
            "Pre-LN": ("pre", nn.LayerNorm), "Pre-RMSNorm": ("pre", nn.RMSNorm)}
RUNS = [(name, lr, 0) for lr in (0.01, 0.03) for name in VARIANTS]
# Warmup: the learning rate climbs from 0 during the first 40 or 80 steps
RUNS += [("Post-LN", 0.03, 40), ("Post-LN", 0.03, 80), ("Pre-LN", 0.03, 80)]
rows = []
for name, lr, warmup in RUNS:
    losses, scores, seconds = [], [], []
    for seed in SEEDS:
        torch.manual_seed(seed)
        model = Tagger(*VARIANTS[name])
        loss = lambda i: F.cross_entropy(model(src[i]).flatten(0, 1), tgt[i].flatten(), ignore_index=PAD)
        curve, s = fit(model, loss, len(train), STEPS, lr=lr, warmup=warmup, clip=None)
        with torch.no_grad():
            right = (model(test_src).argmax(-1) == test_tgt) | (test_tgt == PAD)
        losses.append(curve[-1]), scores.append(100 * right.all(1).float().mean().item()), seconds.append(s)
    rows.append({"variant": name, "lr": lr, "warmup": warmup, "exact": scores, "train_loss": losses,
                 "seconds": seconds, "params": count(model)})
    print(rows[-1], flush=True)

save("normalization", {"train": len(train), "test": len(test), "steps": STEPS, "d": D, "layers": LAYERS, "clip": None}, rows)
