"""Lab: the activation function inside the MLP.

In French the verb often needs its object: "prend le train" is takes, "prend le café" is has. To make
that hard on purpose, this lab uses a made-up table, not real French: 32 invented verbs, 96 invented
nouns, and one of 8 translations drawn at random for every (verb, noun) pair. A random table cannot be
guessed, so there is no test set. The score is how much of the table the model is able to store.
"""
import torch
import torch.nn as nn
import torch.nn.functional as F

from common import count, fit, save

VERBS, NOUNS, TRANSLATIONS = 32, 96, 8
D, HIDDEN = 32, 128
PAIRS = torch.cartesian_prod(torch.arange(VERBS), VERBS + torch.arange(NOUNS))
ANSWERS = torch.randint(0, TRANSLATIONS, (len(PAIRS),), generator=torch.Generator().manual_seed(7))
ACTIVATIONS = {"none": lambda z: z, "sigmoid": torch.sigmoid, "tanh": torch.tanh, "relu": F.relu, "gelu": F.gelu}


class MLP(nn.Module):
    def __init__(self, name):
        super().__init__()
        self.name = name
        hidden = HIDDEN * 2 // 3 if name == "swiglu" else HIDDEN  # SwiGLU has a third matrix, so it gets a smaller one
        self.up, self.down = nn.Linear(D, hidden), nn.Linear(hidden, D)
        if name == "swiglu":
            self.gate = nn.Linear(D, hidden)

    def forward(self, x):
        if self.name == "swiglu":
            return self.down(F.silu(self.gate(x)) * self.up(x))
        return self.down(ACTIVATIONS[self.name](self.up(x)))


class Model(nn.Module):
    def __init__(self, name):
        super().__init__()
        self.embedding = nn.Embedding(VERBS + NOUNS, D)
        self.attention = nn.MultiheadAttention(D, 4, batch_first=True)
        self.mlp = MLP(name) if name != "no MLP" else None
        self.out = nn.Linear(D, TRANSLATIONS)

    def forward(self, x):
        h = self.embedding(x)
        h = h + self.attention(h, h, h, need_weights=False)[0]
        if self.mlp:
            h = h + self.mlp(h)
        return self.out(h[:, 0])  # the verb's output


def run(name, lr, steps=1000, seeds=3):
    model, scores, times = None, [], []
    for seed in range(seeds):
        torch.manual_seed(seed)
        model = Model(name)
        _, seconds = fit(model, lambda i: F.cross_entropy(model(PAIRS[i]), ANSWERS[i]), len(PAIRS), steps, lr, batch=256)
        with torch.no_grad():
            scores.append(100 * (model(PAIRS).argmax(-1) == ANSWERS).float().mean().item())
        times.append(seconds)
    return count(model), scores, times


if __name__ == "__main__":
    rows = []
    for name in ("no MLP", *ACTIVATIONS, "swiglu"):
        # Two learning rates for everyone: some functions need a bigger one
        params, small, seconds = run(name, lr=1e-2)
        _, big, _ = run(name, lr=3e-2)
        rows.append({"variant": name, "params": params, "seconds": seconds, "pairs_lr_0.01": small, "pairs_lr_0.03": big})
    save("activation", {"task": "store a random table of made-up (verb, noun) pairs", "pairs": len(PAIRS),
                        "translations": TRANSLATIONS, "steps": 1000}, rows)
