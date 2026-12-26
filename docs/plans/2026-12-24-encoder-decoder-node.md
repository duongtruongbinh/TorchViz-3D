---
title: "Node 1.5.7: Encoder and Decoder, what each one is for"
status: in_progress
created: 2026-12-24T14:00:00+07:00
updated: 2026-12-24T14:00:00+07:00
author: Claude Code
task: "Open the node after Multi-Head (transformer-architecture). Explain the goal of the Encoder and of the Decoder, following the StatQuest Encoder / Decoder figures: Encoder frame around the path we just built, Decoder starting with Word Embedding on the output vocabulary and the <EOS> start token."
supersedes:
  - docs/plans/2026-12-24-multi-head-recap-residual.md
---

# Lineage

Follows [2026-12-24-multi-head-recap-residual.md](2026-12-24-multi-head-recap-residual.md) (node 1.5.6). Same running example
("Je suis étudiant" → "I am a student"), same style (capsule vectors, one idea per slide, anchored figure).

# Figure

`EdArchSvg`: Encoder frame on the left (Token Embedding, Positional Encoding, Self-Attention, Residual Connection → encoded
values), Decoder frame on the right (Word Embedding, Positional Encoding, attention blocks, next-word choice). Props reveal
the decoder, dim one side, show the purpose panels, or zoom the right side into the Decoder's Word Embedding for `<EOS>`
(vocabulary boxes → Linear → vector). Decoder numbers are illustrative (fake weights).

# Slides (ids `ed-*`, 8 pages)

encoder intro · encoder goal (understand the input: X vs encoded values) · decoder intro · decoder goal (write the target
word by word using the encoder output) · decoder embedding · start token <EOS> (or <SOS>) · one-hot 1/0 → vector · summary.

# Files

- `TransformerVisuals.tsx` (`EdArchSvg`, `EdSlideId`), `1.5.7-transformer-architecture.vi.mdx` (new),
  `table-of-contents.ts` (lesson promoted, title "Encoder - Decoder"), `wiki/reference/catalog-stats.md`.

# Follow-up (2026-12-24): one reusable unit per word + Decoder self-attention on `<EOS>`

Approved by the user ("Cuối bài đi": append to the end of 1.5.7, not a new lesson). Source: StatQuest slides on the Encoder
single-unit/parallelism and the Decoder first unit. Summary slide moves to the very end.

New slides (ids `ed-*`), inserted before `ed-summary`:
- Encoder unit: `ed-unit-one` (one unit processes one word), `ed-unit-copies` (more words → copy the unit),
  `ed-par-emb`, `ed-par-pe`, `ed-par-qkv`, `ed-par-sa`, `ed-par-res` (each step computed for all words at once),
  `ed-par-gpu` (so a GPU / many chips is fast).
- Decoder unit: `ed-dec-unit` (same single unit copied per translated word), `ed-dec-pe` (word embedding + positional
  encoding for `<EOS>`), `ed-dec-sa` (add a Self-Attention layer even with one token), `ed-dec-qkv` (Q, K, V of `<EOS>`),
  `ed-dec-attn` (weight 1.0 → Z = V), `ed-dec-diff` (Decoder weights differ from Encoder weights), `ed-dec-res` (residual).

Figures: `EdColsSvg` (3 unit columns, band highlighted per step) and `EdDecFlowSvg` (single `<EOS>` column, top-down).
Numbers are illustrative (own fake numbers, not StatQuest's); residual uses the same illustrative W_O (2→4) as 1.5.6.
Files: `TransformerVisuals.tsx`, `1.5.7-transformer-architecture.vi.mdx` (metadata + pages), `catalog-stats.md` unaffected (same lesson).

# Follow-up (2026-12-24): split "Decoder" intro from "needs Encoder info"

User: slide 3 should say the Decoder translates ("Phần thứ hai của Transformer là Decoder dịch ..."), then a separate slide:
to do this it must receive information from the Encoder. `EdArchSvg` gets `noLink` (hide the Encoder → Decoder arrow); new slide
`ed-dec-link` inserted right after `ed-decoder-intro` shows the arrow. Pages 8 → renumbered, pageCount 23 → 24.

# Follow-up (2026-12-24): Decoder input token slide

User: after "Decoder must receive information from the Encoder", add a slide: the Decoder also takes an input token to start,
usually `<EOS>`; then "Mục tiêu của Decoder" (reworded to rely on both inputs). New slide `ed-dec-input` (`EdArchSvg dec="start"`:
frame + `<EOS>` chip above it, Encoder link kept). Rewording: `ed-decoder-goal`, `ed-dec-embed`, `ed-dec-start` (no longer the first
mention of `<EOS>`). pageCount 24 → 25.

# Follow-up (2026-12-24): translating word by word → auto-regression

User sketch (with gaps, filled by the assistant): after "Mục tiêu của Decoder", a series: first it receives `<EOS>` (+ Encoder info) and
translates the first word; to translate the next word the previous output must be fed back as input to get the next output;
then one closing slide naming this Auto-regression / next-token prediction.

New figure `EdArSvg({step | summary})`: Encoder box (left) → Decoder frame (centre); input row above (tokens fed so far, `<EOS>` first),
output chip below, dashed feedback arrow (previous output → input row). Slides inserted right after `ed-decoder-goal`:
`ed-ar-first` (`<EOS>` → I), `ed-ar-second` (`<EOS> I` → am), `ed-ar-third` (→ a), `ed-ar-fourth` (→ student), `ed-ar-end` (→ `<EOS>`, stop),
`ed-ar-summary` (Auto-regressive / next token prediction). `ed-dec-embed` lead reworded to "go back to the first step".
pageCount 25 → 31.

# Follow-up (2026-12-24): fold `<SOS>` into the input-token slide, drop the duplicate

`ed-dec-input` lead now mentions `<SOS>` as an alternative. `ed-dec-start` (slide 14, "Token bắt đầu giải mã") only repeated that, so it is removed
(id, case, MDX page, heading, conceptId). pageCount 31 → 30.

# Follow-up (2026-12-24): `ed-dec-diff` shows both weight sets

User: the "Decoder's W_Q/W_K/W_V differ from the Encoder's" slide must show both sides with actual weights. New `EdWeightsDiffSvg`
(Encoder frame left with the same W_Q, W_K, W_V as lesson 1.5.5, Decoder frame right with different illustrative weights, "≠" between);
the old `diff` stage of `EdDecFlowSvg` is removed.

# Follow-up (2026-12-24): finish the inference flow (cross-attention, multi-head, MLP, Linear + Softmax)

User: slide 29 (`ed-dec-res`) is fine; the old slide 30 (summary) is not ready. Missing: how the Encoder output is combined with the Decoder,
the Decoder is also Multi-Head, plus MLP and Softmax to choose the first translated word and the following ones. Masking is deferred to a later node
(decision above: it matters for training, not inference).

New slides inserted between `ed-dec-res` and `ed-summary` (12), running example continues (decoder R for `<EOS>` = 1.45 0.58 0.11 1.12; fake numbers):
- Encoder-Decoder (cross) attention: `ed-x-need` (combine the two sources), `ed-x-qkv` (Query from Decoder, Key/Value from Encoder output),
  `ed-x-weights` (Q·K ÷ √2 → softmax: Je 0.57, suis 0.24, étudiant 0.19), `ed-x-out` (weights × V, sum → Z), `ed-x-res` (Z′ = Z·W_O, + residual → R2),
  `ed-x-multihead` (both attention blocks of the Decoder are Multi-Head, like the Encoder).
- MLP: `ed-mlp-what` (Linear 4→8, activation, Linear 8→4; the Encoder has it too), `ed-mlp-res` (+ residual → R3).
- Output: `ed-out-linear` (Linear 4→5 = |V| English), `ed-out-softmax`, `ed-out-pick` ("I"), `ed-out-next` (probability table for the following 4 words, stop at `<EOS>`).
- `ed-summary` rebuilt with a full architecture figure (Encoder incl. MLP, Decoder incl. cross-attention, MLP, Linear, Softmax, auto-regressive loop).

Figures: `EdCrossSvg`, `EdMultiHeadSvg`, `EdMlpSvg`, `EdOutSvg`, `EdStepsSvg`, `EdFullSvg`. pageCount 30 → 42.

# Follow-up (2026-12-24): `ed-x-need` shows the path through the Decoder

User: slide 30 should show Encoder → Decoder, through the first attention block (Self-Attention) and then the second one (Encoder-Decoder Attention).
`EdCrossSvg stage="need"` redrawn: Encoder frame with its output on the left; Decoder frame on the right with Word Embedding + Positional Encoding →
Self-Attention (1st attention, done) → vector R → Encoder-Decoder Attention (2nd attention, highlighted, "?"), with the Encoder output arrow entering the 2nd block.

# Follow-up (2026-12-24): anchor for the cross-attention slides and the rest of the Decoder

User: from slide 31 the illustration jumps around (lost anchor). Fix:
- Slides 31–34 (`ed-x-qkv|weights|out|res`): the top of every slide is exactly the slide-30 figure (Encoder frame, Decoder frame, R, highlighted
  Encoder-Decoder Attention band); the detail (Q/K/V, scores, weights × V, W_O + residual) is a "zoom" panel below it, linked by dashed lines.
- Slides 35–41 (multi-head, MLP, Linear/Softmax, next words): a compact `EdStrip` anchor on top (Encoder → Decoder blocks in one row:
  Embedding+PE, Self-Attention+Add, Encoder-Decoder Attention+Add, MLP+Add, Linear, Softmax) with the current block(s) highlighted;
  the existing detail figure sits below it.

# Follow-up (2026-12-24): `ed-dec-unit` ghost tokens are "?"

User: the extra Decoder columns show "?" instead of "I", "am" (the words are not translated yet). Lead adds what is the same (the copies reuse one set of
weights) and what differs (each copy gets its own input token, at its own position). Wording after "bộ ... / khác là ..." was cut off; filled by the assistant.

# Follow-up (2026-12-24): slide 31 shows X × W per matrix

User: the Q/K/V panel on slide 31 must expand into concrete products (X × W_K = K, X × W_V = V, R × W_Q = Q) instead of showing Q, K, V directly.
- Real weights W_Q/W_K/W_V (4×2) are introduced; Q, K, V, scores (÷√2), softmax weights, weighted values, Z, Z′, R′ and the MLP residual are recomputed
  from them (numpy) so every number downstream is consistent. Slides 31–34 and 35–41 pick up the new constants.
- Anchor kept: slide 31 is split into K, V, Q sub-steps (one product added per slide) under the unchanged slide-30 figure.

Implemented: slide 31 became three slides (`ed-x-key`, `ed-x-value`, `ed-x-query`; lesson = 44 slides). Each adds one X × W = result block further down the zoom panel
(user: let the figure grow downward instead of cramming; pitch 56). Weights W_Q/W_K/W_V and all downstream numbers (scores, weights 0.55/0.34/0.11, Z, R′, R″) recomputed.

# Follow-up (2026-12-24): split "same / different" and add next-turn input example

User: the sentence "same weights, different input token and position" gets its own slide (`ed-dec-same-diff`, columns show "vị trí n"), followed by a new slide
`ed-dec-next-input` showing what the next turn receives (column 2 gets "I", the word just produced; column 1 keeps `<EOS>`). `EdColsSvg` gained `tokens`, `pos`, `fresh` props. Lesson = 46 slides.

Correction: the "same weights / different token and position" sentence is equally true of the Encoder, so slide `ed-dec-same-diff` now says "giống Encoder" and states the real Decoder difference
(the next copy's input token is not known yet; it is the previous copy's output). Heading: "Giống Encoder, khác ở đâu".

Follow-up: slide `ed-dec-same-diff` lead ends with the consequence — at translation time the Decoder works one word at a time, not in parallel like the Encoder
(training-time parallelism via teacher forcing + mask stays deferred to the Masked Self-Attention node).

Follow-up: `ed-dec-attn` side panel now shows the full chain for the single token <EOS>: ① Q·K÷√2 = −0.75 → ② softmax([−0.75]) = [1.0] → ③ Z = 1.0 × V. Lead states the order explicitly.

Follow-up: Q/K/V slides become three vertical columns (Query | Key | Value), each reading top → bottom (input, × W, = result), one column added per slide in the order Query (from Decoder),
Key (from Encoder), Value (from Encoder). Figure grows downward (viewBox 1310). Slide order is now ed-x-query, ed-x-key, ed-x-value.

Follow-up: Q/K/V columns restyled — X × W on one row (smaller numbers), "= result" on its own row below; the figure uses the full content width (`max-w-none`) on these zoom slides.

Follow-up: Q/K/V slides — smaller numbers (pitch 40), X × W centred on one row, "= result" together on the next row, worked examples removed.
`EdCrossSvg` viewBox widened to 1120 (anchor and other zoom slides translated by 80) so the three columns each get 360 px.

Follow-up: slide `ed-x-weights` — Softmax is its own box outside the Encoder-Decoder Attention zoom panel (scores Q·K÷√2 leave the panel → Softmax box → attention weights); Query vector sits inside the panel.

Follow-up: `ed-x-weights` — softmax goes back inside the Encoder-Decoder Attention panel (as a grey box, same style as the Self-Attention block). The Q/K/V products are collapsed to their outputs
(Query, Key rows, Value rows); scores → Softmax → weights continue from them.

Follow-up: slides `ed-x-weights|out|res` are strictly vertical (top → bottom) inside the wide zoom panel. Weights: collapsed Query / Key / Value outputs on top; Query and Key first meet in one
"Query · Key ÷ √2" box (Query enters by an elbow line), then scores → Softmax (inside the attention panel, grey box) → weights. Out: weights × Value → products → sum = Z. Res: Z → × W_O → Z′ → + R → R′.

Follow-up: Qᵀ (2 × 1) shown so Key (3×2) × Qᵀ gives a 3×1 score column. Slides `ed-x-out` and `ed-x-res` now keep the whole slide-36 flow and only append the next steps below it
(out: weights × Value → rows → sum = Z, Value enters by an elbow line from the top; res: Z → × W_O → Z′ → + R → R′).

Follow-up: slide `ed-x-res` collapses the zoom panel (attention done) and continues in the Decoder frame: Z → × W_O → Z′ (violet tone so it does not sink into the blue frame) → + R (Residual Connection elbow) → R′.
Slide `ed-x-multihead` now reuses the Encoder's `MhConcatSvg` (Head 1/2/3 outputs → concat 6 numbers → × W_O (6 → 4)) for <EOS> instead of the old ad-hoc diagram (removed `EdMultiHeadSvg`), so it matches lesson 1.5.6.

Follow-up: the MLP (Feed-Forward) is explained in the Encoder first. Two new opening slides (`ed-enc-mlp-what`, `ed-enc-mlp-res`; lesson = 48 slides) reuse `EdMlpSvg` with an `enc` flag:
R (0.78 1.21 0.93 1.34, "Je" after attention + residual) → MLP → M → + R = the encoded values 0.89 0.90 2.36 0.60 used everywhere above. Encoder intro lead now includes MLP;
the Decoder MLP slide says "giống như ở Encoder" (old "đã lược đi" sentence removed).
