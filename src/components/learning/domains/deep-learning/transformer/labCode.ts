// Python that the Transformer Code Labs run before their first cell: sentences, vocabulary, training loop, scoring.
// <LabSetup parts="..."> shows the parts a lab needs in one closed block, so the lesson pages keep only the code to read.

interface Part {
  /** Named in the label of the closed block. */
  title?: string;
  /** Other parts whose names this code uses. */
  needs?: readonly string[];
  code: string;
}

/** In the order they must run. */
const PARTS: Record<string, Part> = {
  sentences: {
    title: 'tạo câu',
    code: `
import random

# Tiếng Anh, từ tiếng Việt thay cho "the", danh từ tiếng Việt
HE = [("boy", "cậu", "bé"), ("king", "ông", "vua")]
SHE = [("girl", "cô", "gái"), ("fairy", "bà", "tiên")]
ANIMALS = [("dog", "con", "chó"), ("cat", "con", "mèo"), ("bird", "con", "chim")]
THINGS = [("car", "chiếc", "xe"), ("book", "quyển", "sách"), ("apple", "quả", "táo"),
          ("flower", "bông", "hoa"), ("cake", "cái", "bánh")]
SIZES = [("small", "nhỏ"), ("big", "to")]
COLORS = [("black", "đen"), ("white", "trắng"), ("red", "đỏ")]
VERBS = [("see", "thấy"), ("like", "thích"), ("want", "muốn")]
# Động từ chỉ đi với người hoặc con vật
VERBS_LIVING = [("follow", "theo"), ("help", "giúp"), ("call", "gọi")]
# Động từ có ba dạng, dùng khi tenses=True
STEMS = [("pull", "kéo"), ("paint", "vẽ"), ("clean", "rửa")]
ENDINGS = ["s", "ed", "ing"]
# Các dạng không bao giờ có trong tập train
NEW_FORMS = [("follow", "ed"), ("paint", "ing"), ("help", "s"), ("clean", "ed")]

def pronouns(noun):
    """Đại từ làm chủ ngữ, đại từ làm tân ngữ, và từ tiếng Việt."""
    if noun in HE:
        return "he", "him", noun[1]
    if noun in SHE:
        return "she", "her", noun[1]
    return "it", "it", "nó"

def adjective(r, noun):
    return r.choice(SIZES if noun in HE + SHE else SIZES + COLORS)

def noun_phrase(r, noun):
    """Các cặp (từ Anh, từ Việt) theo thứ tự tiếng Anh, rồi cụm tiếng Việt đúng thứ tự."""
    en, classifier, vi = noun
    if r.random() < 0.4:
        adj, adj_vi = adjective(r, noun)
        return [("the", classifier), (adj, adj_vi), (en, vi)], [classifier, vi, adj_vi]
    return [("the", classifier), (en, vi)], [classifier, vi]

def verb_phrase(r, living, tenses, new_form):
    negative = r.random() < 0.25
    if not tenses:
        en, vi = r.choice(VERBS + VERBS_LIVING * living)
        if negative:
            return [("does", "có"), ("not", "không"), (en, vi)], ["không", vi]
        return [(en + "s", vi)], [vi]
    choices = [(stem, ending) for stem in STEMS + VERBS_LIVING * living for ending in ENDINGS
               if ((stem[0], ending) in NEW_FORMS) == new_form]
    (en, vi), ending = r.choice(choices)
    past = ["đã"] * (ending == "ed")
    if ending == "ing":
        no = [("not", "không")] * negative
        return ([("is", "đang")] + no + [(en + "ing", vi)],
                ["đang"] + ["không"] * negative + [vi])
    if negative and not new_form:                       # "did not follow" không còn đuôi
        helper = "did" if ending == "ed" else "does"
        return [(helper, "có"), ("not", "không"), (en, vi)], past + ["không", vi]
    return [(en + ending, vi)], past + [vi]

def clause(r, tenses, new_form):
    """Một mệnh đề. Hai danh từ không bao giờ chung đại từ, nên chỉ có một bản dịch đúng."""
    groups = [HE, SHE, ANIMALS]
    subject_group = r.choice(groups)
    subject = r.choice(subject_group)
    obj = r.choice(r.choice([g for g in groups + [THINGS] if g is not subject_group
                             and not (subject_group is ANIMALS and g is THINGS)]))
    living = obj not in THINGS
    subject_words, subject_vi = noun_phrase(r, subject)
    verb_words, verb_vi = verb_phrase(r, living, tenses, new_form)
    obj_words, obj_vi = noun_phrase(r, obj)
    words, vi = subject_words + verb_words + obj_words, subject_vi + verb_vi + obj_vi
    k = r.random()
    if k > 0.85:
        return words, vi
    if k < 0.4:                                         # because it is small
        noun = r.choice([subject, obj])
        he, _, he_vi = pronouns(noun)
        adj, adj_vi = adjective(r, noun)
        return (words + [("because", "vì"), (he, he_vi), ("is", "là"), (adj, adj_vi)],
                vi + ["vì", he_vi, adj_vi])
    if living and r.random() < 0.5:                     # and it follows her
        subject, obj = obj, subject
    he, _, he_vi = pronouns(subject)
    _, him, him_vi = pronouns(obj)
    verb_words, verb_vi = verb_phrase(r, obj not in THINGS, tenses, False)
    return (words + [("and", "và"), (he, he_vi)] + verb_words + [(him, him_vi)],
            vi + ["và", he_vi] + verb_vi + [him_vi])

def make(n, seed, clauses=1, exclude=(), tenses=False, new_form=False):
    """n câu khác nhau, mỗi câu gồm (tiếng Anh, dịch từng từ, tiếng Việt đúng).
    Câu tiếng Anh đã có trong exclude thì không tạo lại."""
    r = random.Random(seed)
    seen = {" ".join(english) for english, _, _ in exclude}
    out = []
    while len(out) < n:
        words, vi = clause(r, tenses, new_form)
        for _ in range(clauses - 1):
            more_words, more_vi = clause(r, tenses, new_form)
            words, vi = words + [(".", ".")] + more_words, vi + ["."] + more_vi
        english = [en for en, _ in words]
        if " ".join(english) not in seen:
            seen.add(" ".join(english))
            out.append((english, [gloss for _, gloss in words], vi))
    return out
`,
  },
  skewed: {
    title: 'chọn câu',
    needs: ['sentences'],
    code: `
import random

# Danh từ càng đứng sau thì càng hiếm, như trong văn bản thật
NOUNS = ["girl", "dog", "boy", "cat", "car", "king",
         "book", "fairy", "apple", "bird", "flower", "cake"]
RARITY = {noun: 1 + k // 2 for k, noun in enumerate(NOUNS)}

def make_skewed(n, seed, exclude=()):
    r, out = random.Random(seed), []
    for example in make(8 * n, seed, exclude=exclude):
        chance = 1.0
        for word in example[0]:
            chance /= RARITY.get(word, 1)
        if r.random() < chance:
            out.append(example)
    return out[:n]
`,
  },
  joined: {
    title: 'nối mệnh đề',
    needs: ['sentences'],
    code: `
import random

def make_joined():
    """Câu có 1, 2 hoặc 3 mệnh đề. Mệnh đề của tập test không xuất hiện trong tập train."""
    short = [e for e in make(40000, seed=0) if len(e[0]) <= 7]
    r, cut = random.Random(0), len(short) * 4 // 5

    def join(clauses, n, k):
        picked = [r.sample(clauses, k) for _ in range(n)]
        return [tuple(sum((c[side] + ["."] for c in p), []) for side in range(3))
                for p in picked]

    train = [e for k in (1, 2, 3) for e in join(short[:cut], 4000, k)]
    return train, {k: join(short[cut:], 300, k) for k in (1, 2, 3)}
`,
  },
  vocab: {
    title: 'từ vựng',
    code: `
import torch

PAD, EOS, UNK = 0, 1, 2
SPECIAL = ["<PAD>", "<EOS>", "<UNK>"]

class Vocab:
    def __init__(self, sentences):
        self.words = SPECIAL + sorted({w for s in sentences for w in s} - set(SPECIAL))
        self.ids = {w: i for i, w in enumerate(self.words)}

    def __len__(self):
        return len(self.words)

    def encode(self, words):
        return [self.ids.get(w, UNK) for w in words]

def pad(rows):
    """Thêm <PAD> để mọi câu dài bằng nhau."""
    n = max(map(len, rows))
    return torch.tensor([row + [PAD] * (n - len(row)) for row in rows])
`,
  },
  positions: {
    title: 'vị trí',
    code: `
import math
import torch

def positions(length, d):
    pos = torch.arange(length)[:, None]
    freq = torch.exp(-math.log(10000) * torch.arange(0, d, 2) / d)
    out = torch.zeros(length, d)
    out[:, 0::2], out[:, 1::2] = torch.sin(pos * freq), torch.cos(pos * freq)
    return out
`,
  },
  translator: {
    title: 'Transformer',
    needs: ['vocab', 'positions'],
    code: `
import math
import warnings
import torch
from torch import nn

warnings.filterwarnings("ignore", message="enable_nested_tensor")

class Translator(nn.Module):
    """nn.Transformer nhận câu tiếng Anh và các từ đã viết, trả về điểm của từ tiếp theo."""

    def __init__(self, n_src, n_tgt, d=64, heads=4, layers=2, dropout=0.0):
        super().__init__()
        self.d = d
        self.src, self.tgt = nn.Embedding(n_src, d, PAD), nn.Embedding(n_tgt, d, PAD)
        for table in (self.src, self.tgt):
            nn.init.normal_(table.weight, std=d ** -0.5)
        self.net = nn.Transformer(d, heads, layers, layers, 4 * d, dropout,
                                  batch_first=True, norm_first=True)
        self.net.encoder.enable_nested_tensor = False
        self.out = nn.Linear(d, n_tgt)

    def embed(self, table, ids):
        return table(ids) * math.sqrt(self.d) + positions(ids.shape[1], self.d)

    def encode(self, src):
        return self.net.encoder(self.embed(self.src, src), src_key_padding_mask=src == PAD)

    def decode(self, tgt, memory, src, causal=True):
        n = tgt.shape[1]
        mask = torch.ones(n, n, dtype=torch.bool).triu(1) if causal else None
        return self.out(self.net.decoder(self.embed(self.tgt, tgt), memory, tgt_mask=mask,
                                         memory_key_padding_mask=src == PAD))

    def forward(self, src, tgt, causal=True):
        return self.decode(tgt, self.encode(src), src, causal)
`,
  },
  fit: {
    title: 'vòng lặp train',
    code: `
import time
import torch
from torch import nn

torch.set_num_threads(1)                                # mô hình nhỏ nên một luồng là đủ

def fit(model, loss_fn, n, steps, lr=2e-3, batch=64, warmup=100, clip=1.0):
    """loss_fn nhận số thứ tự của các câu trong batch. Trả về số giây đã train."""
    opt = torch.optim.AdamW(model.parameters(), lr=lr)
    model.train()
    start = time.time()
    for step in range(steps):
        rate = lr * (min(1, (step + 1) / warmup) if warmup else 1) * (1 - step / steps)
        for group in opt.param_groups:
            group["lr"] = rate
        loss = loss_fn(torch.randint(0, n, (batch,)))
        opt.zero_grad()
        loss.backward()
        if clip:
            nn.utils.clip_grad_norm_(model.parameters(), clip)
        opt.step()
    model.eval()
    return time.time() - start
`,
  },
  count: {
    code: `
def count(model):
    return sum(p.numel() for p in model.parameters())
`,
  },
  score: {
    title: 'cách chấm',
    needs: ['vocab'],
    code: `
import torch
import torch.nn.functional as F

def pairs(examples, src_vocab, tgt_vocab):
    """Token ID của hai câu. Câu tiếng Việt có <EOS> ở cả đầu và cuối."""
    return (pad([src_vocab.encode(english) + [EOS] for english, _, _ in examples]),
            pad([[EOS] + tgt_vocab.encode(vi) + [EOS] for _, _, vi in examples]))

def seq2seq_loss(model, src, tgt, **options):
    return lambda i: F.cross_entropy(model(src[i], tgt[i, :-1], **options).flatten(0, 1),
                                     tgt[i, 1:].flatten(), ignore_index=PAD)

@torch.no_grad()
def translate(model, src, max_len, **options):
    """Viết từng từ một, luôn chọn từ có điểm cao nhất."""
    memory, out = model.encode(src), torch.full((len(src), 1), EOS)
    for _ in range(max_len):
        word = model.decode(out, memory, src, **options)[:, -1:].argmax(-1)
        out = torch.cat([out, word], dim=1)
    return out

def exact(guess, target):
    """Phần trăm số câu đúng mọi từ cho tới <EOS>."""
    cut = lambda row: row[1:row.index(EOS, 1)] if EOS in row[1:] else row[1:]
    rows = list(zip(guess.tolist(), target.tolist()))
    return 100 * sum(cut(g) == cut(t) for g, t in rows) / len(rows)
`,
  },
  task: {
    needs: ['translator', 'fit', 'score'],
    code: `
import torch

class Task:
    """Đổi câu thành Token ID, train, chấm và dịch. cut là cách tách câu tiếng Anh."""

    def __init__(self, train, test, cut=lambda words: words):
        self.cut = cut
        train, test = ([(cut(en), gloss, vi) for en, gloss, vi in part]
                       for part in (train, test))
        self.en = Vocab([en for en, _, _ in train])
        self.vi = Vocab([vi for _, _, vi in train])
        self.src, self.tgt = pairs(train, self.en, self.vi)
        self.test_src, self.test_tgt = pairs(test, self.en, self.vi)

    def train(self, make_model=None, steps=500, lr=3e-3):
        torch.manual_seed(0)
        small = lambda: Translator(len(self.en), len(self.vi), d=48, layers=1)
        model = (make_model or small)()
        fit(model, seq2seq_loss(model, self.src, self.tgt), len(self.src), steps, lr)
        return model

    def score(self, model):
        """Phần trăm số câu test đúng mọi từ."""
        guess = translate(model, self.test_src, self.test_tgt.shape[1])
        return round(exact(guess, self.test_tgt), 1)

    def translate(self, model, sentence):
        ids = torch.tensor([self.en.encode(self.cut(sentence.split())) + [EOS]])
        words = [self.vi.words[i] for i in translate(model, ids, 30)[0].tolist()[1:]]
        return " ".join(words).split(" <EOS>")[0]
`,
  },
  gloss: {
    title: 'dịch từng từ',
    needs: ['sentences', 'vocab', 'fit'],
    code: `
import torch
import torch.nn.functional as F

TRAIN = make(4000, seed=0)
TEST = make(1000, seed=1, exclude=TRAIN)
EN = Vocab([english for english, _, _ in TRAIN])
VI = Vocab([gloss for _, gloss, _ in TRAIN])

def tensors(examples):
    return (pad([EN.encode(english) for english, _, _ in examples]),
            pad([VI.encode(gloss) for _, gloss, _ in examples]))

@torch.no_grad()
def percent_right(model):
    """Phần trăm số câu test đúng mọi từ."""
    x, y = tensors(TEST)
    right = (model(x).argmax(-1) == y) | (x == PAD)
    return 100 * right.all(1).float().mean().item()

def run(build, steps, lr, seeds=5, **options):
    """Train lại từ đầu seeds lần. Trả về điểm của từng lần và mô hình cuối cùng."""
    x, y = tensors(TRAIN)
    scores = []
    for seed in range(seeds):
        torch.manual_seed(seed)
        model = build()
        loss = lambda i: F.cross_entropy(model(x[i]).flatten(0, 1), y[i].flatten(),
                                         ignore_index=PAD)
        fit(model, loss, len(x), steps, lr, **options)
        scores.append(percent_right(model))
    return scores, model

@torch.no_grad()
def translate_words(model, sentence):
    """Một từ tiếng Việt cho mỗi từ tiếng Anh."""
    ids = torch.tensor([EN.encode(sentence.split())])
    return " ".join(VI.words[i] for i in model(ids)[0].argmax(-1))
`,
  },
};

/** The named parts and everything they need, imports first. Throws on an unknown name. */
export function labSetup(parts: string): { titles: string[]; code: string } {
  const wanted = new Set<string>();
  const add = (name: string) => {
    if (!PARTS[name]) throw new Error(`Unknown lab part "${name}"`);
    PARTS[name].needs?.forEach(add);
    wanted.add(name);
  };
  parts.split(' ').forEach(add);
  const used = Object.keys(PARTS).filter((name) => wanted.has(name)).map((name) => PARTS[name]);
  const lines = used.flatMap((part) => part.code.split('\n'));
  const isImport = (line: string) => /^(import|from) /.test(line);
  const imports = [...new Set(lines.filter(isImport))].sort((a, b) => Number(/torch/.test(a)) - Number(/torch/.test(b)));
  const bodies = used.map((part) => part.code.split('\n').filter((line) => !isImport(line)).join('\n').trim());
  return { titles: used.flatMap((part) => part.title ?? []), code: [imports.join('\n'), ...bodies].join('\n\n') };
}
