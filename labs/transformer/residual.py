"""Lab: a stack of Self-Attention layers with and without the residual connection x + layer(x)."""
import torch
import torch.nn as nn
import torch.nn.functional as F

from common import PAD, positions, save
from gloss import VI, EN, TEST, TRAIN, run, translate_words

SENTENCE = "the girl sees the black dog and it follows her"
D = 32


class Tagger(nn.Module):
    def __init__(self, depth, residual):
        super().__init__()
        self.residual = residual
        self.embedding = nn.Embedding(len(EN), D, PAD)
        self.norms = nn.ModuleList(nn.LayerNorm(D) for _ in range(depth))
        self.layers = nn.ModuleList(nn.MultiheadAttention(D, 4, batch_first=True) for _ in range(depth))
        self.out = nn.Linear(D, len(VI))

    def hidden(self, x):
        h = self.embedding(x) + positions(x.shape[1], D)
        for norm, layer in zip(self.norms, self.layers):
            z = norm(h)
            new, _ = layer(z, z, z, key_padding_mask=x == PAD, need_weights=False)
            h = h + new if self.residual else new
        return h

    def forward(self, x):
        return self.out(self.hidden(x))


@torch.no_grad()
def similarity(model):
    """Mean cosine similarity between the vectors of different words after the last layer (1 = all the same)."""
    h = F.normalize(model.hidden(torch.tensor([EN.encode(SENTENCE.split())]))[0], dim=-1)
    n = len(h)
    return ((h @ h.T).sum().item() - n) / (n * (n - 1))


if __name__ == "__main__":
    rows = []
    for depth in (2, 4, 8):
        for residual in (True, False):
            build = lambda: Tagger(depth, residual)
            row, model = run(build, steps=600, lr=3e-3, seeds=3)
            rows.append({"variant": f"{depth} layers, {'with' if residual else 'no'} residual", **row,
                         "similarity_before_training": round(similarity(build().eval()), 4),
                         "similarity_after_training": round(similarity(model), 4), "example": translate_words(model, SENTENCE)})
    save("residual", {"task": "word by word", "steps": 600, "lr": 3e-3, "train": len(TRAIN), "test": len(TEST),
                      "example": SENTENCE, "answer": "cô gái thấy con đen chó và nó theo cô"}, rows)
