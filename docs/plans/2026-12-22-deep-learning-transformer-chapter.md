---
title: Deep Learning Chapter 1.5 Transformer Curriculum
date: 2026-12-22
status: in_progress
domain: deep-learning
track: self-attention-and-transformer
---

# Deep Learning Chapter 1.5 Transformer Curriculum

## Goal

Author Chapter `1.5 Transformer` (`self-attention-and-transformer`) in the
`deep-learning` domain aligned with COMP3020 Machine Learning Lecture 18
(`ML-COMP3020-Lecture 18-Transformers&LLMs-FINAL (1).pptx`, slides 4–37) and
Recitation 10 (`COMP3020-Recitation 10-WSL & Transformers.pdf`, Section 2),
following the Ultra-Clean Visual Slide Standard (Section 7 of
`.agents/skills/learning-lab-authoring/SKILL.md`).

## Planned Lesson Sequence

1. `attention-soft-alignment` — **Từ RNN đến Attention** (6 slides: pure-prose LLM/Agent intro, RNN vanishing gradient on long-range dependency, GPU sequential bottleneck, Attention intuition on `"The animal was tired, so it rested."`, hard vs soft lookup table, Q/K/V roles).
2. `scaled-dot-product-self-attention` — **Self-Attention & Masked Attention** (Q/K/V projection from same X, 3-step algorithm, causal masking $-\infty$ before softmax vs post-softmax leak, worked hand calculation `Cats / chase / mice`).
3. `multi-head-attention-positional-encoding` — **Positional Encoding, Multi-Head & FFN** (permutation equivariance, sinusoidal PE, multi-head parallel projections, shape & parameter count $4d_{\text{model}}^2$, FFN nonlinearity).
4. `transformer-architecture` — **Kiến trúc Transformer** (Residual + LayerNorm, Pre-Norm vs Post-Norm, Encoder / Decoder / Cross-Attention, RNN → LSTM → Transformer summary).
5. `transformer-quiz` — **Quiz** (balanced positions & lengths, strictly covering Nodes 1–4).
6. `modern-transformer-variants` — kept as locked placeholder.

## Execution Order

- Phase 1: Implement Node 1 (`1.5.1-attention-soft-alignment.vi.mdx` + `TransformerVisuals.tsx`), register `TransformerVisual`, update `deep-learning/table-of-contents.ts`, sync tests & catalog stats, verify with `npm run check:catalog-stats && npm run verify`.
- Phase 2+: Iterate on Node 1 per user feedback, then proceed node-by-node.
