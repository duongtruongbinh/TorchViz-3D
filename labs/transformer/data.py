"""Toy English to Vietnamese sentences shared by every Transformer lab of chapter 1.5.

"the" becomes a different Vietnamese word for almost every noun (cô gái, con chó, quả táo), and
"her" is "cô" for a girl but "bà" for a fairy. The right word can only be found by looking at other words.
The two nouns of a clause never share a pronoun, so there is always exactly one right translation.
"""
import random

# English, Vietnamese classifier (the translation of "the"), Vietnamese noun
HE = [("boy", "cậu", "bé"), ("king", "ông", "vua")]
SHE = [("girl", "cô", "gái"), ("fairy", "bà", "tiên")]
ANIMALS = [("dog", "con", "chó"), ("cat", "con", "mèo"), ("bird", "con", "chim")]
THINGS = [("car", "chiếc", "xe"), ("book", "quyển", "sách"), ("apple", "quả", "táo"),
          ("flower", "bông", "hoa"), ("cake", "cái", "bánh")]
SIZES = [("small", "nhỏ"), ("big", "to")]
COLORS = [("black", "đen"), ("white", "trắng"), ("red", "đỏ")]
# English base form, Vietnamese. The second list needs a person or an animal as its object.
VERBS = [("see", "thấy"), ("like", "thích"), ("want", "muốn")]
VERBS_LIVING = [("follow", "theo"), ("help", "giúp"), ("call", "gọi")]
# Regular verbs in three forms (follows, followed, is following), for the labs with tenses
STEMS = [("pull", "kéo"), ("paint", "vẽ"), ("clean", "rửa")]
STEMS_LIVING = VERBS_LIVING
ENDINGS = ["s", "ed", "ing"]
# Stem and ending are both common, but these combinations are kept out of training
NEW_FORMS = [("follow", "ed"), ("paint", "ing"), ("help", "s"), ("clean", "ed")]
AMBIGUOUS = ("the", "he", "she", "him", "her")


def _pronouns(noun):
    """English subject, English object, Vietnamese."""
    if noun in HE:
        return "he", "him", noun[1]
    if noun in SHE:
        return "she", "her", noun[1]
    return "it", "it", "nó"


def _adjective(r, noun):
    return r.choice(SIZES if noun in HE + SHE else SIZES + COLORS)


def _noun_phrase(r, noun):
    """Pairs (English, Vietnamese) in English order, then the Vietnamese words in the right order."""
    en, classifier, vi = noun
    if r.random() < 0.4:
        adj, adj_vi = _adjective(r, noun)
        return [("the", classifier), (adj, adj_vi), (en, vi)], [classifier, vi, adj_vi]
    return [("the", classifier), (en, vi)], [classifier, vi]


def _verb(r, living, tenses, new_form):
    negative = r.random() < 0.25
    if not tenses:
        en, vi = r.choice(VERBS + VERBS_LIVING * living)
        if negative:
            return [("does", "có"), ("not", "không"), (en, vi)], ["không", vi]
        return [(en + "s", vi)], [vi]
    choices = [(s, e) for s in STEMS + STEMS_LIVING * living for e in ENDINGS if ((s[0], e) in NEW_FORMS) == new_form]
    (en, vi), ending = r.choice(choices)
    if ending == "ing":
        not_, khong = ([("not", "không")], ["không"]) if negative else ([], [])
        return [("is", "đang")] + not_ + [(en + "ing", vi)], ["đang"] + khong + [vi]
    if negative and not new_form:  # "did not follow" has no ending on the verb
        helper = "did" if ending == "ed" else "does"
        return [(helper, "có"), ("not", "không"), (en, vi)], ["đã"] * (ending == "ed") + ["không", vi]
    return [(en + ending, vi)], ["đã"] * (ending == "ed") + [vi]


def _clause(r, tenses, new_form):
    """Returns the pairs (English word, its Vietnamese word) and the correct Vietnamese sentence."""
    groups = [HE, SHE, ANIMALS]
    subject_group = r.choice(groups)
    subject = r.choice(subject_group)
    obj = r.choice(r.choice([g for g in groups + [THINGS] if g is not subject_group and not (subject_group is ANIMALS and g is THINGS)]))
    living = obj not in THINGS
    s_pairs, s_vi = _noun_phrase(r, subject)
    v_pairs, v_vi = _verb(r, living, tenses, new_form)
    o_pairs, o_vi = _noun_phrase(r, obj)
    pairs, vi = s_pairs + v_pairs + o_pairs, s_vi + v_vi + o_vi
    k = r.random()
    if k > 0.85:
        return pairs, vi
    if k < 0.4:  # because it is small
        noun = r.choice([subject, obj])
        he, _, he_vi = _pronouns(noun)
        adj, adj_vi = _adjective(r, noun)
        return (pairs + [("because", "vì"), (he, he_vi), ("is", "là"), (adj, adj_vi)], vi + ["vì", he_vi, adj_vi])
    if living and r.random() < 0.5:  # and it follows her: subject and object change places
        subject, obj = obj, subject
    he, _, he_vi = _pronouns(subject)
    _, him, him_vi = _pronouns(obj)
    v_pairs, v_vi = _verb(r, obj not in THINGS, tenses, False)
    return (pairs + [("and", "và"), (he, he_vi)] + v_pairs + [(him, him_vi)], vi + ["và", he_vi] + v_vi + [him_vi])


def make(n, seed, clauses=1, exclude=(), tenses=False, new_form=False):
    """n different examples (english, gloss, vietnamese), each a list of words.

    `gloss` translates word by word in English order, `vietnamese` is the correct sentence.
    `exclude` is a list of examples whose English sentence must not appear again.
    """
    r = random.Random(seed)
    seen = {" ".join(e[0]) for e in exclude}
    out = []
    while len(out) < n:
        pairs, vi = _clause(r, tenses, new_form)
        for _ in range(clauses - 1):
            more_pairs, more_vi = _clause(r, tenses, new_form)
            pairs, vi = pairs + [(".", ".")] + more_pairs, vi + ["."] + more_vi
        en = [w for w, _ in pairs]
        if " ".join(en) not in seen:
            seen.add(" ".join(en))
            out.append((en, [g for _, g in pairs], vi))
    return out


if __name__ == "__main__":
    for kw in ({}, {"tenses": True}, {"tenses": True, "new_form": True}):
        for en, gloss, vi in make(12, 1, **kw):
            print(" ".join(en), "|", " ".join(gloss), "|", " ".join(vi))
