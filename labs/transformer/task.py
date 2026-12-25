"""Whole-sentence translation, the task of the Transformer labs that use a complete model."""
import torch

from common import EOS, Translator, Vocab, exact, fit, pairs, seq2seq_loss, translate


class Task:
    """Sentences turned into Token IDs. `cut` turns the list of English words into the tokens the model reads."""

    def __init__(self, train, test, cut=lambda words: words):
        self.cut = cut
        train, test = ([(cut(en), gloss, vi) for en, gloss, vi in part] for part in (train, test))
        self.en, self.vi = Vocab([en for en, _, _ in train]), Vocab([vi for _, _, vi in train])
        self.src, self.tgt = pairs(train, self.en, self.vi)
        self.test_src, self.test_tgt = pairs(test, self.en, self.vi)

    def train(self, make_model=None, steps=500, lr=3e-3, seed=0):
        """Train a model. By default a small nn.Transformer."""
        torch.manual_seed(seed)
        model = make_model() if make_model else Translator(len(self.en), len(self.vi), d=48, layers=1)
        fit(model, seq2seq_loss(model, self.src, self.tgt), len(self.src), steps, lr)
        return model

    def score(self, model):
        """Share of test sentences with every word right (0 to 100)."""
        return round(exact(translate(model, self.test_src, self.test_tgt.shape[1]), self.test_tgt), 1)

    def translate(self, model, sentence):
        ids = torch.tensor([self.en.encode(self.cut(sentence.split())) + [EOS]])
        words = [self.vi.words[i] for i in translate(model, ids, 30)[0].tolist()[1:]]
        return " ".join(words[:words.index("<EOS>")] if "<EOS>" in words else words)
