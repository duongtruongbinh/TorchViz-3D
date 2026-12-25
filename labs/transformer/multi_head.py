"""Lab: one Self-Attention layer with 1, 2, 4 or 8 heads. The heads share the same 32 dimensions, so the size is equal."""
import torch
import torch.nn as nn

from common import PAD, positions, save
from gloss import EN, FR, TEST, TRAIN, run, translate_words

SENTENCE = "la fille voit le chien et il la cherche"
D = 32


class Tagger(nn.Module):
    def __init__(self, heads):
        super().__init__()
        self.embedding = nn.Embedding(len(FR), D, PAD)
        self.attention = nn.MultiheadAttention(D, heads, batch_first=True)
        self.out = nn.Linear(D, len(EN))

    def forward(self, x):
        h = self.embedding(x) + positions(x.shape[1], D)
        new, self.weights = self.attention(h, h, h, key_padding_mask=x == PAD, average_attn_weights=False)
        return self.out(h + new)


if __name__ == "__main__":
    rows = []
    for heads in (1, 2, 4, 8):
        short, _ = run(lambda: Tagger(heads), steps=300, lr=2e-2)
        row, model = run(lambda: Tagger(heads), steps=1000, lr=2e-2)
        example = translate_words(model, SENTENCE)
        rows.append({"variant": f"{heads} heads", **row, "sentences_after_300_steps": short["sentences"],
                     "ambiguous_after_300_steps": short["ambiguous"], "example": example,
                     # What each head looks at for the last "la" (her): one line per head, one number per French word
                     "heads_for_last_la": [" ".join(f"{w:.2f}" for w in head[7]) for head in model.weights[0].tolist()]})
    save("multi_head", {"task": "word by word", "steps": 1000, "lr": 2e-2, "train": len(TRAIN), "test": len(TEST),
                        "example": SENTENCE, "answer": "the girl sees the dog and it her seeks"}, rows)
