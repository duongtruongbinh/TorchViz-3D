"""Lab: single-head Self-Attention written by hand. Variants switch positions, attention and Q, K, V on or off."""
import math

import torch
import torch.nn as nn

from common import PAD, positions, save
from gloss import VI, EN, TEST, TRAIN, run, translate_words

SENTENCE = "the girl sees the black dog and it follows her"
D = 64


class SelfAttention(nn.Module):
    def __init__(self, qkv=True, scale=True):
        super().__init__()
        self.qkv, self.scale = qkv, scale
        if qkv:
            self.q, self.k, self.v = (nn.Linear(D, D, bias=False) for _ in range(3))

    def forward(self, x, is_pad):
        q, k, v = (self.q(x), self.k(x), self.v(x)) if self.qkv else (x, x, x)
        scores = q @ k.transpose(1, 2)                                  # every word with every word
        if self.scale:
            scores = scores / math.sqrt(D)
        scores = scores.masked_fill(is_pad[:, None], float("-inf"))     # never look at <PAD>
        self.weights = scores.softmax(-1)                               # each row sums to 1
        return self.weights @ v


class Tagger(nn.Module):
    """The word vectors are random and stay fixed, so only the attention can learn to use the other words."""

    def __init__(self, use_positions=True, attention=True, train_embedding=False, **kw):
        super().__init__()
        self.use_positions = use_positions
        self.embedding = nn.Embedding(len(EN), D, PAD)
        self.embedding.weight.requires_grad_(train_embedding)
        self.attention = SelfAttention(**kw) if attention else None
        self.out = nn.Linear(D, len(VI))

    def forward(self, x):
        h = self.embedding(x)
        if self.use_positions:
            h = h + positions(x.shape[1], D)
        if self.attention:
            h = h + self.attention(h, x == PAD)  # keep the word itself (the Residual Connection lab studies this +)
        return self.out(h)


@torch.no_grad()
def attention_matrix(model):
    """Row = the word that looks, column = the word it looks at."""
    model(torch.tensor([EN.encode(SENTENCE.split())]))
    return model.attention.weights[0]


# name, options, learning rate (the best of 0.003, 0.01 and 0.03 on separate sentences)
VARIANTS = [
    ("embedding only", dict(use_positions=False, attention=False), 1e-2),
    ("+ positions only", dict(attention=False), 1e-2),
    ("+ attention only", dict(use_positions=False), 1e-2),
    ("positions and attention", dict(), 1e-2),
    ("no Q, K, V: scores from X times X", dict(qkv=False), 3e-2),
    ("no division by sqrt(d)", dict(scale=False), 3e-2),
    ("trained embedding, positions and attention", dict(train_embedding=True), 1e-2),
    ("trained embedding, no Q, K, V", dict(train_embedding=True, qkv=False), 3e-2),
]

if __name__ == "__main__":
    rows = []
    for name, options, lr in VARIANTS:
        build = lambda: Tagger(**options)
        row, model = run(build, steps=1200, lr=lr)
        row = {"variant": name, "lr": lr, **row, "example": translate_words(model, SENTENCE)}
        if model.attention:
            row["largest_weight_before_training"] = round(attention_matrix(build()).max(-1).values.mean().item(), 2)
            row["attention"] = [" ".join(f"{w:.2f}" for w in line) for line in attention_matrix(model).tolist()]
        rows.append(row)
    save("self_attention", {"task": "word by word", "steps": 1200, "train": len(TRAIN), "test": len(TEST),
                            "example": SENTENCE, "answer": "cô gái thấy con đen chó và nó theo cô"}, rows)
