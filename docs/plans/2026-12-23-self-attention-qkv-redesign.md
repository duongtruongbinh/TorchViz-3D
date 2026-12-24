---
title: "Self-Attention node: redesign slides 8+ from Dot Product to Query / Key / Value"
status: superseded
created: 2026-12-23T10:00:00+07:00
updated: 2026-12-23T10:00:00+07:00
author: Claude Code
task: "Redesign every slide from slide 8 of 1.5.5 Self-Attention so the node ends with the learner understanding Query, Key and Value; new illustrations, extra slides and new wording allowed; keep the anchor rule (one persistent figure flowing across pages)."
supersedes:
  - docs/plans/2026-12-22-deep-learning-transformer-chapter.md
---

# Lineage

Iterates Node 2 (`scaled-dot-product-self-attention`) of
[2026-12-22-deep-learning-transformer-chapter.md](2026-12-22-deep-learning-transformer-chapter.md)
("Phase 2+: iterate per user feedback"). Slides 1–7 are kept; slides 8+ are replaced.

# Goal

After the last slide the learner can say what Query, Key and Value are, why they exist
(raw `x · x` attention is symmetric and self-dominated, and one vector plays three roles),
and compute `softmax(QKᵀ/√dₖ)·V` by hand on the running example "Je suis étudiant".

# Anchor rule

- `SaFlowAnchor`: a top strip on every slide ≥ 8:
  `X › Q·K·V › Điểm › Softmax › Tổng có trọng số › Z`. Phase A (raw X) shows the Q·K·V
  slot dashed ("dùng thẳng X"); the problem slides mark it as missing; phase B fills it.
- Shared figures with fixed coordinates; pages only reveal or highlight parts:
  `SaScoreCanvas` (rows · column → scores → softmax weights, phase `x` and `qk`),
  `SaSumCanvas` (α × vectors → z₁, phase `x` and `qk`), `SaScoreMatrixSvg` (`X·Xᵀ` and `Q·Kᵀ`),
  `SaRolesSvg` (x₁ → three jobs, then x₁ → W_Q/W_K/W_V → q₁/k₁/v₁).
- Word colours stay fixed: Je green, suis blue, étudiant purple. Role chips: Q amber, K rose, V teal.
  Weights are beige.

# Running numbers (verified in Python, rounded at every displayed step)

- X rows: Je `[0.20, 0.90, 1.20, 0.60]`, suis `[1.94, 1.14, −0.99, 1.85]`, étudiant `[0.71, −1.32, 1.49, 1.01]`.
- Phase A: `X·Xᵀ = [[2.65,1.34,1.35],[1.34,9.47,0.27],[1.35,0.27,5.49]]`; Je α = 0.65/0.17/0.18;
  z₁ = `[0.59, 0.54, 0.88, 0.89]`.
- Phase B (dₖ = 2, √2 ≈ 1.41): W_Q `[[0,0],[1,−1],[1,0],[0,1]]`, W_K `[[1,0],[0,−1],[1,−1],[0,0]]`,
  W_V `[[1,0],[0,0],[0,1],[0,0]]`. Q `[[2.10,−0.30],[0.15,0.71],[0.17,2.33]]`,
  K `[[1.40,−2.10],[0.95,−0.15],[2.20,−0.17]]`, V `[[0.20,1.20],[1.94,−0.99],[0.71,1.49]]`.
  `Q·Kᵀ = [[3.57,2.04,4.67],[−1.28,0.04,0.21],[−4.65,−0.19,−0.02]]`; Je scaled 2.53/1.45/3.31,
  α = 0.28/0.10/0.62; z₁ = `[0.69, 1.16]`.

# Slide sequence (UI numbering; MDX `page` = number − 1)

| # | Slide id | Content |
|---|---|---|
| 8 | `sa-input-x` | Node 4 Input Vector figure → matrix X |
| 9–11 | `sa-dot-je-self/suis/etudiant` | rows xᵢᵀ · column x₁, one row added per page |
| 12 | `sa-softmax-weights` | same canvas + softmax column |
| 13 | `sa-weighted-sum` | α × x → z₁ |
| 14 | `sa-problem-matrix` | X·Xᵀ: large diagonal + symmetric |
| 15 | `sa-problem-roles` | one vector, three jobs |
| 16 | `sa-qkv-idea` | search analogy: Query / Key / Value |
| 17 | `sa-qkv-one-word` | x₁ · W_Q/W_K/W_V → q₁, k₁, v₁ |
| 18 | `sa-qkv-all` | Q = XW_Q, K = XW_K, V = XW_V |
| 19 | `sa-qk-scores` | rows kⱼᵀ · column q₁ → scores |
| 20 | `sa-scale-softmax` | same canvas + ÷√dₖ + softmax |
| 21 | `sa-value-sum` | α × v → z₁ |
| 22 | `sa-qk-matrix` | Q·Kᵀ: no longer symmetric |
| 23 | `sa-attention-summary` | formula, shapes, Q/K/V role cards |

# Files

- `src/components/learning/domains/deep-learning/TransformerVisuals.tsx`: replace the Node 5 part-2 block
  (slides 8+) and the slide-id union / dispatcher entries.
- `src/content/learning/deep-learning/1.5.5-scaled-dot-product-self-attention.vi.mdx`: pages 7–22,
  headings, conceptIds, `pageCount: 23`.

# Verification

`npx tsc --noEmit`, `npm test` (2 pre-existing catalog-count failures are unrelated to this
lesson's page count), and a static render of every new SVG to check for overlaps.

# Modifications

- `TransformerVisuals.tsx`: replaced the Node 5 part-2 block with `SaFlowAnchor`, `SaSlide`,
  `SaInputXSvg`, `SaScoreCanvas`, `SaSumCanvas`, `SaScoreMatrixSvg`, `SaRolesSvg`, `SaSearchAnalogySvg`,
  `SaProjectionSvg`, `SaSummaryShapesSvg` and 16 slide components; removed `SaDotStepSvg`,
  `SaSoftmaxSvg`, `SaWeightedSumSvg`, `SaAnchoredSlide` and ids `sa-extract-je`, `sa-score-matrix`.
  `PosEncSumNetworksSvg` keeps its optional `wordColors` prop (Node 4 call sites unchanged).
- `1.5.5-scaled-dot-product-self-attention.vi.mdx`: pages 7–22 rewritten, `pageCount: 23`. Headings
  avoid raw math glyphs (ᵀ, ₖ, √, ·) because `learningUnrenderedMath.test.ts` rejects them in MDX text.
- Verified: `tsc --noEmit` clean; `npm test` 174/176, and the 2 failures are the existing catalog
  lesson-count drift (995 vs 996, 456 vs 455), not this lesson. Every new slide was rendered through
  Vite SSR + headless Chromium and checked for overlaps.
