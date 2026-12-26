---
title: "Self-Attention node: StatQuest-style split, one idea per slide, cleaner vectors"
status: in_progress
created: 2026-12-23T14:00:00+07:00
updated: 2026-12-23T14:00:00+07:00
author: Claude Code
task: "Slides 8+ of 1.5.5 are too dense and the vector/matrix drawings are cluttered. Split every step into its own slide (StatQuest style, many slides are fine), redraw vectors and matrices in a calmer style, keep the anchor rule and end with Query / Key / Value understood."
supersedes:
  - docs/plans/2026-12-23-self-attention-qkv-redesign.md
---

# Lineage

Replaces the slide sequence of
[2026-12-23-self-attention-qkv-redesign.md](2026-12-23-self-attention-qkv-redesign.md) (16 dense slides).
Running numbers (X, W_Q/W_K/W_V, Q/K/V, scores, softmax, z₁) are unchanged.

# Design rules

- One idea per slide; the lead is one or two short sentences.
- Vector = one soft tinted capsule (word colour), numbers inside, no per-cell borders. The element being
  used is lifted onto a white chip, the rest fade. A matrix is stacked row capsules.
- The projections W_Q/W_K/W_V are drawn as a Linear layer (inputs → outputs, only non-zero weights as
  edges with ×1 / ×(−1)), the same visual idea as the Token Embedding Linear layer.
- Anchor: each figure keeps fixed coordinates across its group of slides and a page only adds or
  highlights one thing. (The `SaFlowAnchor` top strip was removed at the user's request.)
- Raw `x · x` only goes as far as the scores and their two problems (big diagonal, symmetric); softmax and
  the weighted sum are taught once, with Query/Key/Value.

# Slide sequence (UI numbering, 8–41)

Input 8–9 · dot product step by step 10–17 · problems 18–20 · Query/Key 21–26 · new scores 27–30 ·
scale + softmax 31–32 · Value 33–37 · all words 38 · Q·Kᵀ matrix 39 · formula 40 · recap 41.
Additional numbers: z₂ ≈ [1.12, 0.46], z₃ ≈ [1.27, 0.34] (exact softmax weights; only the results are shown).

# Files

- `src/components/learning/domains/deep-learning/TransformerVisuals.tsx` (Node 5 part-2 block, ids, dispatcher)
- `src/content/learning/deep-learning/1.5.5-scaled-dot-product-self-attention.vi.mdx` (pages 7–40, `pageCount: 41`)

# Verification

`tsc --noEmit`, `npm test` (KaTeX raw-glyph check on MDX headings), static render of every slide.

# Modifications

- `TransformerVisuals.tsx`: new primitives `SaVec` (capsule vector with focus chips), `SaPct`, `SaName`;
  figures `SaVecTable`, `SaDotFigure`, `SaScoreBars`, `SaMatrixClean`, `SaOneWaySvg`, `SaSearchClean`,
  `SaLinearNet`, `SaWeightedClean`, `SaShapes`; one `SaStepSlide` switch over the 34 `SaSlideId`s,
  referenced from `TransformerSlide` and the dispatcher. The per-cell-border figures from the previous
  plan were removed.
- `1.5.5-scaled-dot-product-self-attention.vi.mdx`: pages 7–40 (34 slides), `pageCount: 41`.
- Verified: `tsc --noEmit` clean; `npm test` 174/176 (the 2 failures are the existing catalog
  lesson-count drift); all 34 slides rendered via Vite SSR + headless Chromium and checked.
- Follow-up: removed the `SaFlowAnchor` step strip from every slide, and the bottom caption of slide 6
  ("Hai ngữ cảnh khác nhau, nhưng vector của 'it' hoàn toàn giống nhau").
- Follow-up: slide 9 puts the X table to the right of the slide-8 NN figure (two-column grid). Slides
  10–16 use `SaDotTableFigure`: the X table stays in place, the row in use is lit, the other rows fade
  to 30%, and the column x₁ sits to the right (the Q·K slides keep `SaDotFigure`).
- Follow-up: slides 10–19 now share one anchor, `SaScoreGrid` (matrix-multiplication layout: X rows on
  the left, Xᵀ columns on top, S in the middle). Each Dot Product fills its own cell (i, j) of S: slides
  10–16 build the "Je" row, slide 17 shows that row, slides 18–19 fill the whole matrix and mark the
  diagonal / the symmetric pair, so the scores are never re-laid out. `SaDotTableFigure` was removed;
  `SaMatrixClean` is kept for the Q·Kᵀ matrix (slide 39). Leads of slides 10, 14–17 reworded ("keep the
  Je row, switch the column").
- Follow-up: new buffer slide `sa-matrix-full` (UI 18) before the two problems. It shows the full S
  with no highlight, and the lead says the matrix "có 2 vấn đề" (red, `SA_PROBLEM`). The leads of the
  next two slides now start "Vấn đề 1" / "Vấn đề 2". MDX gains a page (pages 17+ shifted), `pageCount: 42`.
- Follow-up: new question slide `sa-matrix-wish` after the one-way slide: "Vậy ta cần một ma trận điểm
  như thế nào?". Same `SaScoreGrid` anchor with every cell "?", X/Xᵀ faded, "S = ?", and the two
  requirements on the right (① diagonal not forced to be largest, ② the two directions can differ).
  MDX `pageCount: 43`.
- Follow-up (user: "từ slide 24 trở đi thì mất cái neo"): every later step reuses the `SaScoreGrid`
  layout, generalized to `SaGrid` + per-step specs. The layout is always "left rows × top columns = middle":
  Q = X · W_Q, K = X · W_K, V = X · W_V (W columns in the weight colour), S = Q · Kᵀ (then ÷√2 and
  softmax rewrite the same cells), Z = A · V. New bridge slides: `sa-queries-all`, `sa-qk-setup`
  ("Q on the left, Kᵀ on top — like X and Xᵀ"), `sa-av-setup`. `sa-qk-matrix` moves right after the
  "Je" row of Q·Kᵀ so it answers wish ② directly. Removed figures: `SaLinearNet`, `SaDotFigure`,
  `SaScoreBars`, `SaWeightedClean`, `SaMatrixClean`. Numbers recomputed from the rounded values shown:
  QKᵀ[3][1] = −4.66, A = [[.28,.10,.62],[.15,.40,.45],[.02,.46,.52]], Z = [[.69,1.16],[1.13,.45],[1.27,.34]].
- Follow-up (user: splitting Query and Key into their own X·W grids still loses the anchor): new slide
  `sa-qk-roles` reuses the "S = ?" grid and borders the left rows as **Query** (đi tìm) and the top
  columns as **Key** (được tìm). From there `SaQKFlow` unfolds the same grid: X → (× W_Q) → Q next to S,
  Xᵀ → (× W_K) → Kᵀ above S, then Q·Kᵀ is computed by hand cell by cell (+ scale, softmax) in that
  figure. Removed: `sa-query-1`, `sa-query-2`, `sa-queries-all`, `sa-keys-all` and the q/k `SaGrid`
  specs. The Value part keeps its own grids (X · W_V, A · V) for now.
- Follow-up (user: show W_Q, W_K and compute Q, K by hand — there is room): `SaQKFlow` now lays the weights
  out by the same "left rows × top columns" rule. W_Q columns sit above Q (X is already on its left);
  W_Kᵀ rows sit left of Kᵀ (Xᵀ is already above it). Products are written in the free space next to the
  matrix in use. Slides re-added: `sa-query-1`, `sa-query-2`, `sa-queries-all`, plus new `sa-key-1`,
  `sa-key-2`, `sa-keys-all`.
- Follow-up: on the Query slides W_Q sits right above Q (not in the top band); on the Key slides it moves
  back to the top band and fades so W_Kᵀ has room. The X title moved under the X rows, level with "Query: Q".
- Follow-up (supersedes the two notes above about where W_Q / W_Kᵀ sit; user: "đặt cạnh X → W_Q → Q"):
  `SaQKFlow` now writes both projections in formula order. Query, in the rows band: X · W_Q = Q, with Q
  right next to S. Key, in the band above: W_Kᵀ · Xᵀ = Kᵀ, with Kᵀ right above S. Hand computations sit
  in the free space (above X for Q, right of Kᵀ for K and for S).
- Follow-up (user: slide 42 loses the anchor — "sao không nhân trực tiếp X vào output QK?"): the Value
  projection reuses `SaQKFlow` with a new `stage="v"`. Same row as the Query chain: X · W_V = V (W_V columns
  in the weight colour, V in a dashed teal "Value: V" box), while the softmax output A stays in S's place
  (faded). The Key chain and Xᵀ are hidden. `sa-value-net` / `sa-values-all` use it; the standalone
  `SA_GRID.v` spec is removed. Z = A · V keeps `SA_GRID.av` for now.
- Follow-up (user: add a closing slide after slide 40): new slide 41 `sa-attn-done` ("Ma trận trọng số
  Attention") after softmax — same `SaQKFlow` figure with A = softmax(Q·Kᵀ÷√dₖ), the "Je" row boxed and
  the note "mỗi hàng = 100%". The lesson now has 50 pages; later slides shift by one (Value idea = 42).
- Follow-up (user: slides 45–48 lose the anchor): `SaQKFlow` gets `stage="z"`. The Q/K chains and the V chain
  stay (faded); A stays at S's place; Z sits right of A with V's columns right above it (like Kᵀ above S).
  The hand computation of one Z cell is written in the free space of the V band. `sa-av-setup`,
  `sa-value-scale`, `sa-value-sum`, `sa-z-all` use it; `SaGrid`'s `av` spec now only supplies the products.
- Follow-up (supersedes the `stage="v"/"z"` note above; user: "chỉ giữ Kᵀ, Q, A — Value đẩy lên trên, nhân xuống trọng số"):
  Value slides (43–48) use a new `SaVZFlow` and `SaQKFlow` is back to q/k/qk only. Top band: X · W_V = V with V
  right above Z (same x). Lower block (faded): Kᵀ, Q, A; Z sits right of A. A's row × V's column is
  highlighted and the hand computation of the Z cell sits in the free space left of Q. No V-as-columns
  detour, no bottom V band.
- Follow-up (user: closing slide on what the per-word values now are vs after Token Embedding): new slide 51
  `sa-compare` ("Trước và sau Self-Attention", `SaCompareSvg`): X (after Token Embedding, each word alone)
  → Self-Attention → Z (each word mixes the whole sentence), with z₁ written as 0.28·V(Je) + 0.10·V(suis)
  + 0.62·V(étudiant). Lesson has 51 pages. Colour-per-column for W_V/V (`SA_VCOL`) added on the Value slides.
- Follow-up (user: merge slides 11–14): `sa-dot-pair1`, `sa-dot-pair2`, `sa-dot-pair34` removed; `sa-dot-sum`
  now carries the whole "Je · Je" dot product (all four products + the sum 2.65) as slide 11
  ("Nhân từng cặp rồi cộng lại"). The lesson has 48 pages; later slides shift down by three.
- Follow-up (user: after slide 17 add a slide on a word not needing to attend to itself): new slide 18
  `sa-self-skip` ("Không cần tự chú ý vào chính mình") after "Vấn đề 2". Same S = X·Xᵀ grid: the diagonal
  fades, the six off-diagonal cells are boxed with the note "thông tin mới". The lesson has 49 pages;
  slides after it shift up by one.
- Follow-up (user: after slide 20, "để thực hiện điều đó, mỗi ma trận X nhân với một lớp Linear"): new
  slide 21 `sa-linear-step` ("Đưa X qua một lớp Linear", `SaLinearStepSvg`): the three rows of X → one
  Linear box (trọng số học được) → three "?" vectors. It sits between `sa-matrix-wish` and `sa-qk-idea`.
  The lesson has 50 pages; slides after it shift up by one (Query/Key idea = 22).
- Follow-up (supersedes the `SaLinearStepSvg` note above; user: "slide 21 dùng lại slide 20, thêm lớp linear giữa
  X và ô ?, Xᵀ dời qua phải thêm W_K bên trái"; then "linear là W_Q dạng cột, thay mũi tên bằng dấu dot"):
  slide 21 `sa-linear-step` is the "S = ?" grid (`SaGrid ... wish linear`) with the weight matrices drawn
  as on the later slides: X · W_Q = ? on the left and W_Kᵀ · Xᵀ on top (Xᵀ shifted right). No Linear boxes
  or arrows; the operators are · and =. The requirement texts of slide 20 are not repeated.
- Follow-up (user: "canh center với nhau"; chose: align the top chain with the bottom chain): slide 21 now
  uses `SaQKFlow stage="lin"` — X · W_Q = ? (Q) and W_Kᵀ · Xᵀ = ? (Kᵀ) with every output pre-placed as "?"
  above/next to the "S = ?" grid (no role borders yet). Xᵀ columns use the same 70-px grid and left edge as W_Q,
  and both "·" signs share one x, so the two chains line up. This changes the x of Xᵀ on every Key slide.

## Follow-up: Query/Key naming after the hand calculation

- Slide 21 (`sa-linear-step`) only shows the two Linear layers (W_Q, W_K) with `?` outputs.
- Slides 22-37 compute Q, Kᵀ, S, scale and softmax with plain letters, no Query/Key borders or labels (`SaQKFlow` gets a `named` prop, default off).
- `sa-qk-idea` (search analogy) and `sa-qk-roles` (now `SaQKFlow named`) move to right after `sa-attn-done`, where Query and Key are defined as names.
- MDX page order, `headings` and `conceptIds` updated to match; `pageCount` stays 50.

## Follow-up: K is computed un-transposed

- The Key chain no longer uses W_Kᵀ · Xᵀ. It is `X · W_K = K` in the band above the Query chain (same shape, W_K drawn as two columns like W_Q).
- Kᵀ appears only on the `S = Q · Kᵀ` slides, with a curved "xoay" arrow from K to Kᵀ. `SaQKFlow` now takes `uid` for the arrow marker.

## Follow-up: Query / Key naming as a guided sequence (slides 39-44)

After `sa-attn-done` (slide 38) the two naming slides become six, each one idea:
39 `sa-qk-focus-q` highlight the Q chain ("mỗi từ chú ý đến từ nào?"); 40 `sa-qk-idea` search bar only;
41 `sa-qk-roles` name it Query; 42 `sa-qk-focus-k` highlight K / Kᵀ; 43 `sa-qk-db` database illustration
(titles + match %); 44 `sa-qk-named-k` name it Key. `SaQKFlow` gains `focus: 'q' | 'k'` and `named: boolean | 'q' | 'k'`;
`SaSearchClean` gains `labels` and `cards`. `pageCount` 50 -> 54.
