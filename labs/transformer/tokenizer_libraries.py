"""One sentence, many tokenizers: the same text through real libraries. No training of a translator here."""
import io

import sentencepiece as spm
import tiktoken
from tokenizers import Tokenizer, models, pre_tokenizers, trainers
from transformers import AutoTokenizer

from common import save
from data import make

SENTENCES = {
    "french": "le garçon cherchait la voiture noire et il ne la trouve pas",
    "vietnamese": "cậu bé đang tìm chiếc xe màu đen nhưng không thấy",
    "english": "the boy was seeking the black car and he does not find it",
}
VOCAB_SIZE = 70
corpus = [" ".join(fr) for fr, _, _ in make(4000, seed=0, tenses=True)]


def train_hf(model, trainer, split):
    tokenizer = Tokenizer(model)
    tokenizer.pre_tokenizer = split
    tokenizer.train_from_iterator(corpus, trainer)
    return lambda text: tokenizer.encode(text).tokens, tokenizer.get_vocab_size()


def train_sentencepiece():
    model = io.BytesIO()
    spm.SentencePieceTrainer.train(sentence_iterator=iter(corpus), model_writer=model, vocab_size=VOCAB_SIZE,
                                   model_type="unigram", minloglevel=2)
    sp = spm.SentencePieceProcessor(model_proto=model.getvalue())
    # A letter that never occurs in our sentences becomes the unknown token
    show = lambda i: "[UNK]" if i == sp.unk_id() else sp.id_to_piece(i)
    return lambda text: [show(i) for i in sp.encode(text)], sp.get_piece_size()


def openai(name):
    enc = tiktoken.get_encoding(name)
    # A token is a piece of bytes. A letter such as "ậ" can be cut in two, then its bytes are shown as <E1><BA>
    def show(b):
        try:
            return b.decode()
        except UnicodeDecodeError:
            return "".join(chr(x) if x < 128 else f"<{x:02X}>" for x in b)
    return lambda text: [show(enc.decode_single_token_bytes(i)) for i in enc.encode(text)], enc.n_vocab


def bert(name):
    tokenizer = AutoTokenizer.from_pretrained(name)  # tokenizer files only, no weights
    return tokenizer.tokenize, len(tokenizer)


special = dict(vocab_size=VOCAB_SIZE, special_tokens=["[UNK]"], show_progress=False)
TOKENIZERS = {
    "str.split": ("our sentences", (str.split, len({w for s in corpus for w in s.split()}))),
    "tokenizers BPE": ("our sentences", train_hf(models.BPE(unk_token="[UNK]"), trainers.BpeTrainer(**special), pre_tokenizers.Metaspace())),
    "tokenizers WordPiece": ("our sentences", train_hf(models.WordPiece(unk_token="[UNK]"), trainers.WordPieceTrainer(**special),
                                                        pre_tokenizers.Whitespace())),
    "sentencepiece Unigram": ("our sentences", train_sentencepiece()),
    "tiktoken gpt2": ("pretrained", openai("gpt2")),
    "tiktoken cl100k_base": ("pretrained", openai("cl100k_base")),
    "tiktoken o200k_base": ("pretrained", openai("o200k_base")),
    "bert-base-uncased": ("pretrained", bert("bert-base-uncased")),
    "bert-base-multilingual-cased": ("pretrained", bert("bert-base-multilingual-cased")),
}

rows = []
for name, (trained_on, (tokenize, size)) in TOKENIZERS.items():
    row = {"variant": name, "trained_on": trained_on, "vocab_size": size, "tokens": {}, "count": {}}
    for language, text in SENTENCES.items():
        row["tokens"][language] = tokenize(text)
        row["count"][language] = len(row["tokens"][language])
    rows.append(row)
save("tokenizer_libraries", {"sentences": SENTENCES, "words": {k: len(s.split()) for k, s in SENTENCES.items()},
                             "own_vocab_size": VOCAB_SIZE, "training_sentences": len(corpus)}, rows)
