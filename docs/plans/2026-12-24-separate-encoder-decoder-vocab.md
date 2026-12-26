---
title: Separate Encoder (French) and Decoder (English) vocabularies
status: done
created: 2026-12-24T18:00:00+07:00
updated: 2026-12-24T19:00:00+07:00
author: Claude Code
task: "Encoder and Decoder use different vocabularies. Make Word Embedding (1.5.2), Token Embedding (1.5.3) and the Encoder-Decoder node (1.5.7) consistent with that (user: option B, 'chỉnh lại hết đi'). A dedicated node about shared vs separate vocabularies comes later; no such note here."
supersedes:
  - docs/plans/2026-12-24-encoder-decoder-node.md
---

# Lineage

Follows [2026-12-24-encoder-decoder-node.md](2026-12-24-encoder-decoder-node.md). 1.5.2/1.5.3 previously used ONE shared
8-entry vocabulary `a, am, étudiant, I, Je, student, suis, <EOS>` (IDs 0..7), while 1.5.7 drew a separate English one.

# Decision

- **Encoder (input, French) vocabulary, |V| = 8, alphabetical:** `es(0) étudiant(1) Je(2) suis(3) tu(4) un(5)
  universitaire(6) <EOS>(7)`. Size 8 is kept so every "8 hàng / 8 nút / E (8 × d)" in 1.5.2–1.5.3 stays true.
  Old → new IDs: Je 4→2, suis 6→3, étudiant 2→1, `<EOS>` 7→7.
- "Giới hạn của Token ID" slide: adjacent-but-unrelated pair = étudiant(1)/Je(2); far-but-synonym pair =
  étudiant(1)/universitaire(6).
- **Decoder (output, English) vocabulary** stays `a, am, I, student, <EOS>` in 1.5.7 (already separate); lead text says it is the
  target-language vocabulary. No sentence about shared vs separate vocabularies (later node).
- 1.5.2 vocabulary slide: drop the "I am a student" source box (English belongs to the Decoder vocabulary).

# Files

`TransformerVisuals.tsx` (EmbSimpleNn / EmbVocabulary / EmbTokenConcept / EmbTokenIdStep / EmbTokenIdLimit / EmbTokenVector /
EmbMatrixBreakdown / TokEmbNetwork / matrix slides), MDX text only if it quotes IDs.

# Follow-up (2026-12-24): exact token counts, no filler words

User: no filler words — vocabulary sizes must equal the real illustrative tokens. Supersedes the "|V| = 8 with filler words" decision above.

- **Encoder (French) |V| = 4:** `étudiant(0) Je(1) suis(2) <EOS>(3)`; one-hot length 4; E is 4 × d; "4 hàng / 4 nút đầu vào".
- **Decoder (English) |V| = 5:** `a, am, I, student, <EOS>` (already in 1.5.7).
- "Giới hạn của Token ID": no synonym pair exists any more; the slide keeps one red annotation (adjacent IDs Je(1)/suis(2) carry no
  relation) and the arithmetic line `1 (Je) + 1 (Je) ≠ 2 (suis)`.
- Backpropagation slide: the highlighted "similar pair" rows are removed (no synonym pair in a 4-token vocabulary).
- Frames/heights of every vocabulary list, E matrix and the Token Embedding network shrink to 4 rows.
