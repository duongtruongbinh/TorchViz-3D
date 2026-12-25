"""Lab: dropout and label smoothing on a training set that is too small."""
import torch
import torch.nn.functional as F

from common import PAD, Translator, Vocab, count, exact, fit, pairs, save, translate
from data import make

SEEDS, STEPS, N = range(3), 400, 200
train = make(N, 0)
test = make(400, 1, exclude=train)
every_word = train + make(2000, 2)  # only to fill the vocabulary, so that no test word is unknown
fr_vocab, en_vocab = Vocab([e[0] for e in every_word]), Vocab([e[2] for e in every_word])
src, tgt = pairs(train, fr_vocab, en_vocab)
test_src, test_tgt = pairs(test, fr_vocab, en_vocab)


def loss_of(model, src, tgt, smoothing=0.0):
    return F.cross_entropy(model(src, tgt[:, :-1]).flatten(0, 1), tgt[:, 1:].flatten(),
                           ignore_index=PAD, label_smoothing=smoothing)


@torch.no_grad()
def evaluate(model, src, tgt):
    return loss_of(model, src, tgt).item(), exact(translate(model, src, tgt.shape[1]), tgt)


@torch.no_grad()
def confidence(model):
    """Average probability (in %) given to the chosen word, for right and for wrong words of the test set."""
    prob, word = model(test_src, test_tgt[:, :-1]).softmax(-1).max(-1)
    real, right = test_tgt[:, 1:] != PAD, word == test_tgt[:, 1:]
    return 100 * prob[real & right].mean().item(), 100 * prob[real & ~right].mean().item()


rows = []
for dropout, smoothing in ((0, 0), (0.1, 0), (0.3, 0), (0, 0.1)):
    runs = []
    for seed in SEEDS:
        torch.manual_seed(seed)
        model = Translator(len(fr_vocab), len(en_vocab), dropout=dropout)
        _, seconds = fit(model, lambda i: loss_of(model, src[i], tgt[i], smoothing), N, STEPS)
        runs.append((*evaluate(model, src, tgt), *evaluate(model, test_src, test_tgt), *confidence(model), seconds))
    names = ("train_loss", "train_exact", "test_loss", "test_exact",
             "confidence_when_right", "confidence_when_wrong", "seconds")
    rows.append({"variant": f"dropout {dropout}, smoothing {smoothing}", **{k: list(v) for k, v in zip(names, zip(*runs))},
                 "params": count(model)})
    print(rows[-1], flush=True)

save("dropout", {"train": N, "test": len(test), "steps": STEPS, "d": 64, "layers": "2 + 2", "lr": 2e-3}, rows)
