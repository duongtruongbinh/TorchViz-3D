"""Lab: train the same translator with and without the causal mask in the Decoder."""
import math

import torch

from common import EOS, PAD, Translator, Vocab, count, exact, fit, pairs, save, seq2seq_loss
from data import make

SEEDS, STEPS = range(3), 700
train = make(4000, 0)
test = make(400, 1, exclude=train)
en_vocab, vi_vocab = Vocab([e[0] for e in train]), Vocab([e[2] for e in train])
src, tgt = pairs(train, en_vocab, vi_vocab)
test_src, test_tgt = pairs(test, en_vocab, vi_vocab)


class MaskedTranslator(Translator):
    def decode(self, tgt, memory, src, causal=True):
        n = tgt.shape[1]
        mask = torch.zeros(n, n)
        if causal:  # row = the word being written, column = the word it looks at
            for row in range(n):
                mask[row, row + 1:] = -math.inf
        h = self.net.decoder(self.embed(self.tgt, tgt), memory, tgt_mask=mask, memory_key_padding_mask=src == PAD)
        return self.out(h)


@torch.no_grad()
def right_answer_given(model, causal):
    """Share of words right when the Decoder input is the correct sentence, as in training."""
    guess = model(test_src, test_tgt[:, :-1], causal).argmax(-1)
    real = test_tgt[:, 1:] != PAD
    return 100 * (guess == test_tgt[:, 1:])[real].float().mean().item()


@torch.no_grad()
def write_alone(model, causal, max_len=20):
    """The Decoder input is what the model wrote itself."""
    memory, out = model.encode(test_src), torch.full((len(test), 1), EOS)
    for _ in range(max_len):
        out = torch.cat([out, model.decode(out, memory, test_src, causal)[:, -1:].argmax(-1)], 1)
    return out


read = lambda ids: " ".join(vi_vocab.words[i] for i in ids.tolist()[1:]).split(" <EOS>")[0]
rows, outputs = [], {}
for name, causal in (("causal mask", True), ("no mask", False)):
    runs = []
    for seed in SEEDS:
        torch.manual_seed(seed)
        model = MaskedTranslator(len(en_vocab), len(vi_vocab))
        curve, seconds = fit(model, seq2seq_loss(model, src, tgt, causal=causal), len(train), STEPS)
        out = write_alone(model, causal)
        outputs.setdefault(name, out)
        runs.append((curve[-1], right_answer_given(model, causal), exact(out, test_tgt), seconds))
        print(name, runs[-1], flush=True)
    loss, words, alone, seconds = map(list, zip(*runs))
    rows.append({"variant": name, "train_loss": loss, "words_when_answer_given": words,
                 "exact_when_writing_alone": alone, "seconds": seconds, "params": count(model)})

save("causal_mask", {"train": len(train), "test": len(test), "steps": STEPS, "d": 64, "layers": "2 + 2", "lr": 2e-3,
                     "examples": [{"english": " ".join(test[i][0]), "correct": " ".join(test[i][2]),
                                   **{n: read(o[i]) for n, o in outputs.items()}} for i in range(8)]}, rows)
