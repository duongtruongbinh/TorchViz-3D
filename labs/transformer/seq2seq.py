"""Lab: an Encoder alone against an Encoder plus Decoder on whole-sentence translation.

The Encoder alone gives one Vietnamese word for each English word. The Decoder writes the sentence word by word.
"""
import torch
import torch.nn as nn
import torch.nn.functional as F

from common import EOS, PAD, Translator, Vocab, count, exact, fit, pad, pairs, positions, save, seq2seq_loss
from data import make

SEEDS, STEPS, D = range(3), 500, 64
train = make(4000, 0, tenses=True)
test = make(400, 1, tenses=True, exclude=train)
en_vocab = Vocab([en for en, _, _ in train])
vi_vocab = Vocab([gloss + vi for _, gloss, vi in train])
src, tgt = pairs(train, en_vocab, vi_vocab)
test_src, test_tgt = pairs(test, en_vocab, vi_vocab)
word_by_word = pad([vi_vocab.encode(gloss) + [EOS] for _, gloss, _ in train])

# Three kinds of test sentence, by what must change after translating word by word
kind = ["same" if gloss == vi else "order" if sorted(gloss) == sorted(vi) else "extra" for _, gloss, vi in test]
KINDS = ["same", "order", "extra"]


class EncoderOnly(nn.Module):
    def __init__(self):
        super().__init__()
        self.embed = nn.Embedding(len(en_vocab), D, PAD)
        layer = nn.TransformerEncoderLayer(D, 4, 4 * D, 0.0, batch_first=True, norm_first=True)
        self.encoder = nn.TransformerEncoder(layer, 5, enable_nested_tensor=False)  # 5 layers: about as many weights as 2 + 2
        self.out = nn.Linear(D, len(vi_vocab))

    def forward(self, ids):
        x = self.embed(ids) + positions(ids.shape[1], D)
        return self.out(self.encoder(x, src_key_padding_mask=ids == PAD))


@torch.no_grad()
def write(model, src, max_len=30):
    """Start with <EOS>, then keep adding the most likely next word."""
    memory = model.encode(src)                    # the Encoder runs once
    out = torch.full((len(src), 1), EOS)
    for _ in range(max_len):
        scores = model.decode(out, memory, src)   # the Decoder sees every word written so far
        next_word = scores[:, -1:].argmax(-1)
        out = torch.cat([out, next_word], 1)
    return out


def run(name, seed):
    torch.manual_seed(seed)
    if name == "encoder only":
        model = EncoderOnly()
        loss = lambda i: F.cross_entropy(model(src[i]).flatten(0, 1), word_by_word[i].flatten(), ignore_index=PAD)
    else:
        model = Translator(len(en_vocab), len(vi_vocab), D, use_positions=name != "no positions")
        loss = seq2seq_loss(model, src, tgt)
    seconds = fit(model, loss, len(train), STEPS)[1]
    if name == "encoder only":
        with torch.no_grad():
            words = model(test_src).argmax(-1)
        guess = torch.cat([torch.full((len(test), 1), EOS), words], 1)
    else:
        guess = write(model, test_src)
    pick = lambda k: torch.tensor([x == k for x in kind])
    scores = {"exact": exact(guess, test_tgt)} | {k: exact(guess[pick(k)], test_tgt[pick(k)]) for k in KINDS}
    return scores, seconds, count(model), guess


rows, outputs = [], {}
for name in ("encoder only", "encoder + decoder", "no positions"):
    runs = [run(name, seed) for seed in SEEDS]
    rows.append({"variant": name, **{k: [r[0][k] for r in runs] for k in runs[0][0]},
                 "seconds": [r[1] for r in runs], "params": runs[0][2]})
    outputs[name] = runs[0][3]
    print(rows[-1], flush=True)

read = lambda ids: " ".join(vi_vocab.words[i] for i in ids.tolist()[1:]).split(" <EOS>")[0]
examples = [{"english": " ".join(test[i][0]), "correct": " ".join(test[i][2]), **{n: read(g[i]) for n, g in outputs.items()}}
            for k in KINDS for i in [j for j in range(len(test)) if kind[j] == k][:3]]
save("seq2seq", {"train": len(train), "test": len(test), "steps": STEPS, "d": D, "layers": "5, or 2 + 2", "lr": 2e-3,
                 "kinds": {k: kind.count(k) for k in KINDS}, "examples": examples}, rows)
