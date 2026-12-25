"""Lab: the same Transformer with and without positions. Only what is added to the embeddings changes."""
import math

import torch
import torch.nn as nn

from common import PAD, save
from gloss import VI, EN, TEST, TRAIN, run, translate_words

SENTENCE = "the girl sees the black dog and it follows her"
D, MAX_LEN = 64, 32


def sine_positions(length, d):
    """Row = position, column = dimension. Each pair of columns is a sine and a cosine of one speed."""
    pos = torch.arange(length)[:, None]
    speed = 1 / 10000 ** (torch.arange(0, d, 2) / d)
    table = torch.zeros(length, d)
    table[:, 0::2] = torch.sin(pos * speed)
    table[:, 1::2] = torch.cos(pos * speed)
    return table


class Tagger(nn.Module):
    def __init__(self, positions):
        super().__init__()
        self.embedding = nn.Embedding(len(EN), D, PAD)
        nn.init.normal_(self.embedding.weight, std=D ** -0.5)
        if positions == "learned":
            self.positions = nn.Parameter(torch.randn(MAX_LEN, D) * D ** -0.5)
        else:
            self.register_buffer("positions", sine_positions(MAX_LEN, D) * (positions == "sine"))
        layer = nn.TransformerEncoderLayer(D, 4, 4 * D, dropout=0, batch_first=True, norm_first=True)
        self.encoder = nn.TransformerEncoder(layer, 1, nn.LayerNorm(D), enable_nested_tensor=False)
        self.out = nn.Linear(D, len(VI))

    def forward(self, x):
        h = self.embedding(x) * math.sqrt(D) + self.positions[:x.shape[1]]
        return self.out(self.encoder(h, src_key_padding_mask=x == PAD))


@torch.no_grad()
def shuffle_test(model):
    """Biggest change in any score when the words are shuffled and the outputs are put back in order."""
    x = torch.tensor([EN.encode(SENTENCE.split())])
    order = torch.randperm(x.shape[1], generator=torch.Generator().manual_seed(0))
    return (model(x[:, order]) - model(x)[:, order]).abs().max().item()


@torch.no_grad()
def two_the(model):
    """Biggest difference between the scores of the first "the" (cô) and the second "the" (con)."""
    y = model(torch.tensor([EN.encode(SENTENCE.split())]))[0]
    return (y[0] - y[3]).abs().max().item()


if __name__ == "__main__":
    rows = []
    for positions in ("none", "sine", "learned"):
        row, model = run(lambda: Tagger(positions), steps=600, lr=3e-3)
        rows.append({"variant": positions, **row, "shuffle_changes_scores_by": round(shuffle_test(model), 5),
                     "two_the_differ_by": round(two_the(model), 5), "example": translate_words(model, SENTENCE)})
    save("positional_encoding", {"task": "word by word", "steps": 600, "lr": 3e-3, "train": len(TRAIN), "test": len(TEST),
                                 "example": SENTENCE, "answer": "cô gái thấy con đen chó và nó theo cô"}, rows)
