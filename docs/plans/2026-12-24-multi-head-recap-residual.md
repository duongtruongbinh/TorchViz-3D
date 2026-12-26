---
title: "Node 1.5.6: recap the Transformer encoder path, then Residual Connection"
status: in_progress
created: 2026-12-24T09:00:00+07:00
updated: 2026-12-24T09:00:00+07:00
author: Claude Code
task: "Open the 'Multi Head' node (multi-head-attention-positional-encoding). Following the StatQuest encoder figure, walk through the steps once more (Token Embedding, Positional Encoding, Self-Attention) on one anchored figure, then explain Residual Connections. One small idea per slide; many slides are fine."
supersedes:
  - docs/plans/2026-12-22-deep-learning-transformer-chapter.md
---

# Lineage

Continues the Transformer chapter plan ([2026-12-22](2026-12-22-deep-learning-transformer-chapter.md)) after the
Self-Attention node ([2026-12-23-self-attention-statquest-split.md](2026-12-23-self-attention-statquest-split.md)).
Reuses the "Je suis étudiant" running example and the capsule-vector style.

# Decisions (confirmed by the user)

- Self-Attention output Z has 2 numbers per word while X has 4, so a residual sum needs equal sizes. We add a
  small illustrative Linear layer **W_O (2 → 4)** with 0/1 weights (z₁→slot 1, z₂→slot 3): Z′ = [z₁, 0, z₂, 0].
  Residual: R = X + Z′ (Je = [0.89, 0.90, 2.36, 0.60], suis = [3.07, 1.14, −0.54, 1.85], étudiant = [1.98, −1.32, 1.83, 1.01]).
- Scope: recap + residual only. Encoder box and stacked heads are out of scope for now.

# Figure

`MhEncoderFlow` (StatQuest layout: one column per word, flow bottom → top): word → Token Embedding + Positional
Encoding → X → Self-Attention box (Q K V) → Z → Linear W_O → Z′ → "+" with a bypass from X → R.
Fixed coordinates; each slide only reveals one more element (`stage`) or a hand computation panel on the right.

# Slides (ids `mh-*`, 16 pages)

recap sentence · token embedding · positional encoding · X · Self-Attention · Z · size mismatch · W_O idea ·
W_O compute · Z′ for all · bypass (Residual Connection) · add (Je) · add (all) · why 1: keep the original ·
why 2: gradient shortcut · summary with band labels.

# Files

- `src/components/learning/domains/deep-learning/TransformerVisuals.tsx` (new `MhEncoderFlow`, `MhSlideId`)
- `src/content/learning/deep-learning/1.5.6-multi-head-attention-positional-encoding.vi.mdx` (new)
- `src/content/learning/deep-learning/table-of-contents.ts` (lesson promoted from placeholder)
- `wiki/reference/catalog-stats.md` (counts)

## Follow-up: Multi-Head slides (no new numbers)

Pages 17-20 reuse `MhEncoderFlow` with a `heads` flag: faded copies of the Self-Attention box (and of Z) stacked behind
the real one (StatQuest "stack of cells"), then explain the idea qualitatively. New slides: `mh-heads-stack`,
`mh-heads-idea` (`MhHeadsIdeaSvg`: one sentence, three heads, three different relations, no numbers),
`mh-heads-concat` (concat + W_O keeps the size of X, so the residual still works), `mh-heads-summary`.
Page count 16 -> 20. No extra weights are invented; the numbers stay those of head 1.

## Follow-up: why heads differ, evidence, and how many heads

Three slides (`mh-heads-init` sits right after `mh-heads-out`, the others after `mh-heads-idea`) (before concat / W_O / summary), page count 22 -> 25:
`mh-heads-init` (random, different initial W_Q/W_K/W_V per head; backprop optimises them, so heads drift to different
relations; identical init would give identical gradients), `mh-heads-expect` (this is the expected behaviour; later papers
confirmed it: Vaswani 2017 attention maps, Clark 2019 on BERT, Voita 2019 on translation heads), `mh-heads-count`
(more heads -> more diverse relations, trade-offs: smaller head size d_model/h, one n×n attention map per head, redundant
heads can be pruned (Michel 2019); Transformer base 8 heads, GPT-2 small/medium/large/XL = 12/16/20/25 heads of 64).
