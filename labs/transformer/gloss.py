"""Word by word translation, the task of the first Transformer labs: English words in, `gloss` words out."""
import torch
import torch.nn.functional as F

from common import PAD, Vocab, count, fit, pad
from data import AMBIGUOUS, make

TRAIN = make(4000, seed=0)
TEST = make(1000, seed=1, exclude=TRAIN)
EN = Vocab([en for en, _, _ in TRAIN])
VI = Vocab([gloss for _, gloss, _ in TRAIN])


def tensors(examples):
    return pad([EN.encode(en) for en, _, _ in examples]), pad([VI.encode(gloss) for _, gloss, _ in examples])


@torch.no_grad()
def score(model, examples):
    """Share of sentences with every word right, and share of the, he, she, him, her that are right (0 to 100)."""
    x, y = tensors(examples)
    right = model(x).argmax(-1) == y
    ambiguous = torch.isin(x, torch.tensor(EN.encode(AMBIGUOUS)))
    sentences = (right | (x == PAD)).all(1)
    return 100 * sentences.float().mean().item(), 100 * right[ambiguous].float().mean().item()


def run(build, steps, lr, seeds=5, examples=TEST, **options):
    """Train build() once per seed. Returns the table row and the model of the last seed. `options` go to fit()."""
    x, y = tensors(TRAIN)
    row = {"params": 0, "seconds": [], "sentences": [], "ambiguous": []}
    for seed in range(seeds):
        torch.manual_seed(seed)
        model = build()
        loss = lambda i: F.cross_entropy(model(x[i]).flatten(0, 1), y[i].flatten(), ignore_index=PAD)
        _, seconds = fit(model, loss, len(x), steps, lr, **options)
        sentences, ambiguous = score(model, examples)
        row["seconds"].append(seconds)
        row["sentences"].append(sentences)
        row["ambiguous"].append(ambiguous)
    row["params"] = count(model)
    return row, model


@torch.no_grad()
def translate_words(model, english):
    """One sentence given as a string, one Vietnamese word per English word."""
    return " ".join(VI.words[i] for i in model(torch.tensor([EN.encode(english.split())]))[0].argmax(-1))
