"""Cut the English source into words, characters or subwords, then translate with the same black box.

Training never contains four verb forms (followed, painting, helps, cleaned), although it contains
their stems and endings in other verbs. The new_form test asks for exactly those forms.
"""
import io

import sentencepiece as spm
import torch
from tokenizers import Tokenizer, models, pre_tokenizers, trainers

from common import PAD, Translator, Vocab, count, exact, fit, pairs, save, seq2seq_loss, translate
from data import make

SEEDS, STEPS = 3, 500
train = make(4000, seed=0, tenses=True)
tests = {"seen_forms": make(300, seed=1, tenses=True, exclude=train), "new_forms": make(300, seed=2, tenses=True, new_form=True)}
corpus = [" ".join(en) for en, _, _ in train]
vi_vocab = Vocab([vi for _, _, vi in train])


WORDS = ("follows", "following", "followed", "painting", "helps", "cleaned")  # the last four are new


def bpe(size):
    tokenizer = Tokenizer(models.BPE())
    tokenizer.pre_tokenizer = pre_tokenizers.Metaspace()  # "▁" marks the start of a word
    tokenizer.train_from_iterator(corpus, trainers.BpeTrainer(vocab_size=size, show_progress=False))
    return lambda text: tokenizer.encode(text).tokens


def wordpiece(size):
    tokenizer = Tokenizer(models.WordPiece(unk_token="<UNK>"))
    tokenizer.pre_tokenizer = pre_tokenizers.Whitespace()  # "##" marks a piece that continues a word
    tokenizer.train_from_iterator(corpus, trainers.WordPieceTrainer(vocab_size=size, special_tokens=["<UNK>"], show_progress=False))
    return lambda text: tokenizer.encode(text).tokens


def unigram(size):
    model = io.BytesIO()
    spm.SentencePieceTrainer.train(sentence_iterator=iter(corpus), model_writer=model, vocab_size=size,
                                   model_type="unigram", minloglevel=2)
    sp = spm.SentencePieceProcessor(model_proto=model.getvalue())
    return lambda text: sp.encode(text, out_type=str)


TOKENIZERS = {"word": str.split, "character": list, "BPE 35": bpe(35), "BPE 90": bpe(90), "BPE 200": bpe(200),
              "WordPiece 90": wordpiece(90), "Unigram 35": unigram(35), "Unigram 55": unigram(55)}


def read(ids, vocab):
    words = [vocab.words[i] for i in ids.tolist()[1:]]
    return " ".join(words[:words.index("<EOS>")] if "<EOS>" in words else words)


def run(tokenize, seed, lr=3e-3):
    cut = lambda examples: [(tokenize(" ".join(en)), gloss, vi) for en, gloss, vi in examples]
    en_vocab = Vocab([en for en, _, _ in cut(train)])
    src, tgt = pairs(cut(train), en_vocab, vi_vocab)
    torch.manual_seed(seed)
    model = Translator(len(en_vocab), len(vi_vocab), d=48, layers=1)

    def loss(i):  # cut the padding that this batch does not need
        x = src[i]
        return seq2seq_loss(model, x[:, :(x != PAD).sum(1).max()], tgt[i])(slice(None))

    curve, seconds = fit(model, loss, len(src), STEPS, lr=lr)
    out = {"seconds": seconds, "params": count(model), "vocab_size": len(en_vocab), "final_loss": curve[-1],
           "known": en_vocab.ids, "source_tokens": sum(len(en) for en, _, _ in cut(train)) / len(train), "guess": {}}
    for name, test in tests.items():
        x, y = pairs(cut(test), en_vocab, vi_vocab)
        out["guess"][name] = translate(model, x, y.shape[1])
        out[name] = exact(out["guess"][name], y)
    for form in WORDS[2:]:  # the last test is new_forms: score each new verb form on its own
        rows = torch.tensor([form in en for en, _, _ in test])
        out[form] = exact(out["guess"][name][rows], y[rows])
    return out


if __name__ == "__main__":
    rows = []
    for name, tokenize in TOKENIZERS.items():
        runs = [run(tokenize, seed) for seed in range(SEEDS)]
        rows.append({"variant": name, "vocab_size": runs[0]["vocab_size"], "source_tokens": round(runs[0]["source_tokens"], 1),
                     "params": runs[0]["params"],
                     "pieces": {w: tokenize(w) for w in WORDS},
                     "pieces_never_trained": sorted({p for w in WORDS for p in tokenize(w) if p not in runs[0]["known"]}),
                     "outputs": [read(g, vi_vocab) for g in runs[0]["guess"]["new_forms"][:6]],
                     **{k: [r[k] for r in runs] for k in ("new_forms", *WORDS[2:], "seen_forms", "final_loss", "seconds")}})
    save("tokenization", {"seeds": SEEDS, "steps": STEPS, "train": len(train), "test_each": 300, "lr": 3e-3, "d": 48, "layers": 1,
                          "examples": [{"english": " ".join(en), "vietnamese": " ".join(vi)} for en, _, vi in tests["new_forms"][:6]]}, rows)
