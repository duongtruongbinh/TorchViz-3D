"""Lab: where do words sit in the embedding space? An untrained nn.Embedding against the table of a pretrained model."""
import torch
import torch.nn.functional as F
from sklearn.decomposition import PCA
from torch import nn
from transformers import AutoModel, AutoTokenizer

from common import save

GROUP = 3  # every three neighbours in WORDS belong together
WORDS = ["je", "tu", "il", "étudiant", "élève", "professeur", "lundi", "mardi", "jeudi", "rouge", "bleu", "vert"]
NAME = "almanach/camembert-base"


def cosine(vectors):
    unit = F.normalize(vectors, dim=1)
    return unit @ unit.T


def same_group(vectors):
    """How many words have their closest word (by cosine) in their own group."""
    near = cosine(vectors).fill_diagonal_(-1).argmax(1)
    return int((near // GROUP == torch.arange(len(WORDS)) // GROUP).sum())


def untrained(d, seed):
    torch.manual_seed(seed)
    return nn.Embedding(len(WORDS), d)(torch.arange(len(WORDS))).detach()


def describe(variant, vectors):
    points = PCA(n_components=2).fit_transform(vectors.numpy())
    return {"variant": variant, "same_group": same_group(vectors), "points": [[round(v, 3) for v in p] for p in points.tolist()],
            "first_vector": " ".join(f"{v:.4f}" for v in vectors[0, :3].tolist()),
            "cosine": [[round(v, 2) for v in row] for row in cosine(vectors).tolist()]}


def neighbours(table, tokenizer, word, k=6):
    """Closest tokens in the whole vocabulary, the word itself left out."""
    unit = F.normalize(table, dim=1)
    i = tokenizer(word, add_special_tokens=False).input_ids[0]
    score, index = (unit @ unit[i]).topk(k + 1)
    return [[tokenizer.convert_ids_to_tokens(j), round(s, 2)] for s, j in zip(score.tolist()[1:], index.tolist()[1:])]


if __name__ == "__main__":
    tokenizer = AutoTokenizer.from_pretrained(NAME)
    layer = AutoModel.from_pretrained(NAME).get_input_embeddings()
    ids = torch.tensor([tokenizer(w, add_special_tokens=False).input_ids for w in WORDS])  # fails if a word is split
    pretrained = layer(ids).squeeze(1).detach()
    counts = {d: [same_group(untrained(d, s)) for s in range(200)] for d in (3, pretrained.shape[1])}
    save("embedding", {"model": NAME, "table": list(layer.weight.shape), "ids": ids.squeeze(1).tolist(), "words": WORDS,
                       "same_group_over_200_seeds": {d: {"mean": sum(c) / len(c), "min": min(c), "max": max(c)} for d, c in counts.items()},
                       "neighbours": {w: neighbours(layer.weight.detach(), tokenizer, w) for w in ("étudiant", "lundi", "rouge")}},
         [describe("untrained, 3 dimensions", untrained(3, 0)), describe("pretrained, 768 dimensions", pretrained)])
