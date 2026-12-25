"""Toy French to English sentences shared by every Transformer lab of chapter 1.5.

One clause always holds one masculine and one feminine noun, so "il", "elle", "le" and "la"
have exactly one right translation, and it can only be found by looking at other words.
"""
import random

# French, English, is a person
MASCULINE = [("garçon", "boy", 1), ("père", "father", 1), ("roi", "king", 1),
             ("chien", "dog", 0), ("livre", "book", 0), ("gâteau", "cake", 0)]
FEMININE = [("fille", "girl", 1), ("femme", "woman", 1), ("reine", "queen", 1),
            ("pomme", "apple", 0), ("voiture", "car", 0), ("fleur", "flower", 0)]
ADJ_AFTER = [(("noir", "noire"), "black"), (("vert", "verte"), "green"), (("blanc", "blanche"), "white")]
ADJ_BEFORE = [(("petit", "petite"), "small"), (("grand", "grande"), "big")]
VERBS = [("voit", "see", "sees"), ("cherche", "seek", "seeks"),
         ("porte", "carry", "carries"), ("regarde", "watch", "watches")]
# Verbs with a stem and a tense ending, for the tokenization labs
STEMS = [("cherch", "seek", "seeks", "seeking"), ("port", "carry", "carries", "carrying"),
         ("regard", "watch", "watches", "watching"), ("montr", "show", "shows", "showing"),
         ("trouv", "find", "finds", "finding"), ("gard", "keep", "keeps", "keeping")]
ENDINGS = ["e", "ait", "era"]  # present, past in progress, future
# Stem and ending are both common, but these combinations are kept out of training
NEW_FORMS = [("cherch", "era"), ("port", "ait"), ("trouv", "e"), ("montr", "era")]
AMBIGUOUS = ("il", "elle", "le", "la")


def _noun_phrase(r, noun, feminine):
    fr, en, _ = noun
    article = ("la" if feminine else "le", "the")
    k = r.random()
    if k < 0.25:
        adj, word = r.choice(ADJ_AFTER)
        return [article, (fr, en), (adj[feminine], word)], ["the", word, en]
    if k < 0.5:
        adj, word = r.choice(ADJ_BEFORE)
        return [article, (adj[feminine], word), (fr, en)], ["the", word, en]
    return [article, (fr, en)], ["the", en]


def _verb(r, tenses, new_form):
    """French verb, then the English words without and with "not"."""
    if not tenses:
        fr, base, third = r.choice(VERBS)
        return (fr, third), [third], ["does", "not", base]
    pairs = [(s, e) for s in STEMS for e in ENDINGS if ((s[0], e) in NEW_FORMS) == new_form]
    (stem, base, third, ing), ending = r.choice(pairs)
    plain, negative = {"e": ([third], ["does", "not", base]),
                       "ait": (["was", ing], ["was", "not", ing]),
                       "era": (["will", base], ["will", "not", base])}[ending]
    return (stem + ending, plain[-1]), plain, negative


def _verb_phrase(r, obj_fr, obj_en, pronoun, tenses, new_form):
    verb, plain, negative = _verb(r, tenses, new_form)
    fr = obj_fr + [verb] if pronoun else [verb]
    not_ = r.random() < 0.3
    if not_:
        fr[-1] = (verb[0], negative[-1])
        fr = [("ne", "does")] + fr + [("pas", "not")]
    return fr + ([] if pronoun else obj_fr), (negative if not_ else plain) + obj_en


def _clause(r, tenses, new_form):
    f = r.random() < 0.5
    subject, obj = (r.choice(FEMININE), r.choice(MASCULINE)) if f else (r.choice(MASCULINE), r.choice(FEMININE))
    s_fr, s_en = _noun_phrase(r, subject, int(f))
    o_fr, o_en = _noun_phrase(r, obj, int(not f))
    v_fr, v_en = _verb_phrase(r, o_fr, o_en, False, tenses, new_form)
    fr, en = s_fr + v_fr, s_en + v_en
    k = r.random()
    if k > 0.85:
        return fr, en
    # A second half that starts with a pronoun for the subject or for the object
    if r.random() < 0.5:
        subject, obj, f = obj, subject, not f
    he = (("she" if f else "he") if subject[2] else "it")
    him = (("him" if f else "her") if obj[2] else "it")  # the object has the other gender
    fr, en = fr + [], en + []
    if k < 0.4:
        adj, word = r.choice(ADJ_BEFORE + ADJ_AFTER)
        return (fr + [("car", "because"), ("elle" if f else "il", he), ("est", "is"), (adj[int(f)], word)],
                en + ["because", he, "is", word])
    p_fr, p_en = _verb_phrase(r, [("le" if f else "la", him)], [him], True, tenses, False)
    return fr + [("et", "and"), ("elle" if f else "il", he)] + p_fr, en + ["and", he] + p_en


def make(n, seed, clauses=1, exclude=(), tenses=False, new_form=False):
    """n different examples (french, gloss, english), each a list of words.

    `gloss` translates word by word in French order, `english` is the correct sentence.
    `exclude` is a list of examples whose French sentence must not appear again.
    """
    r = random.Random(seed)
    seen = {" ".join(e[0]) for e in exclude}
    out = []
    while len(out) < n:
        fr, en = _clause(r, tenses, new_form)
        for _ in range(clauses - 1):
            more_fr, more_en = _clause(r, tenses, new_form)
            fr, en = fr + [(".", ".")] + more_fr, en + ["."] + more_en
        key = " ".join(w for w, _ in fr)
        if key not in seen:
            seen.add(key)
            out.append(([w for w, _ in fr], [g for _, g in fr], en))
    return out


if __name__ == "__main__":
    for kw in ({}, {"tenses": True}, {"tenses": True, "new_form": True}):
        for fr, gloss, en in make(5, 1, **kw):
            print(" ".join(fr), "|", " ".join(gloss), "|", " ".join(en))
