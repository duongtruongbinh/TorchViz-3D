---
title: "Chapter 1.5 Transformer: full review, consistent numbers, and 17 new nodes"
status: done
created: 2026-12-24T20:00:00+07:00
updated: 2026-12-25T09:00:00+07:00
author: Claude Code
task: "Review and redo every slide of 1.5.1 to 1.5.7, add the missing MLP / second residual to the flow, recompute the made-up numbers, then add new nodes: Training and Inference, Masked Self-Attention, Normalization, the simplified-away topics, and the current research directions from the AIO2026 Module 6 reading."
supersedes:
  - docs/plans/2026-12-22-deep-learning-transformer-chapter.md
  - docs/plans/2026-12-23-self-attention-qkv-redesign.md
  - docs/plans/2026-12-23-self-attention-statquest-split.md
  - docs/plans/2026-12-24-multi-head-recap-residual.md
  - docs/plans/2026-12-24-encoder-decoder-node.md
  - docs/plans/2026-12-24-separate-encoder-decoder-vocab.md
---

# Goal

- Every number shown in 1.5.2 to 1.5.7 follows from the previous one, and a test proves it.
- The Encoder chain reads Self-Attention → Add → MLP → Add everywhere.
- 17 new nodes cover what the chapter skipped, with sources for every date, name and figure.

# Lineage

Continues and replaces the sequencing of the six Transformer plans:
[chapter](2026-12-22-deep-learning-transformer-chapter.md),
[QKV redesign](2026-12-23-self-attention-qkv-redesign.md),
[StatQuest split](2026-12-23-self-attention-statquest-split.md),
[Multi-Head and residual](2026-12-24-multi-head-recap-residual.md),
[Encoder-Decoder](2026-12-24-encoder-decoder-node.md),
[separate vocabularies](2026-12-24-separate-encoder-decoder-vocab.md).
Their visual rules (anchor figure, vertical flow, capsule vectors, one idea per slide) stay in force.

# Review findings

All 190 existing slides were rendered in headless Chromium and viewed; the constants were recomputed with numpy.
Slide numbers are the current UI numbers. The task text mentions 1.5.8, but no such lesson exists yet: the chapter
has seven lessons plus the locked placeholder `modern-transformer-variants`.

## Wrong or contradictory

| # | Where | Finding | Fix |
|---|---|---|---|
| W1 | 1.5.2 slides 10-11, 1.5.3 slide 18 | Token IDs still 4, 6, 2, 7 from the old 8-word vocabulary. Slide 8 of 1.5.2 says 1, 2, 0, 3 | Use 1, 2, 0, 3 |
| W2 | 1.5.3 slides 11-13, 17-19 | "Je" uses weights 1.87 and -0.78, but its row in E is 0.12, -0.45. "étudiant" does match E | Use the row of E |
| W3 | 1.5.4 slide 4 | Formula says base 10000, but the curves use `pos / 3.2`. With 10000 and d = 4, dim 2 at pos 1 would be 0.01, not 0.31 | Toy base 10 (gives every printed value unchanged), say so, and point to the real 10000 |
| W4 | 1.5.4 all network slides | Vocabulary order is Je, suis, étudiant; 1.5.2 and 1.5.3 use étudiant, Je, suis | One order |
| W5 | 1.5.1 slides 2-5 | Input x(t-2) produces output o(t-1), so one RNN step has two time indices | Same index at one step |
| W6 | 1.5.6 slide 13 and 1.5.7 slide 2 | The same digits (0.89 0.90 2.36 0.60) are the single-head residual in 1.5.6 and the post-MLP output in 1.5.7. M was worked out backwards to fit | Recompute, see D2 |
| W7 | 1.5.7 slides 30-33 | Q, K, V of `<EOS>` do not come from the Decoder weights drawn on slide 32. Those weights give Q = 1.93 -0.23, K = -0.54 1.16, V = 1.39 -0.77 | Recompute |
| W8 | 1.5.7 slides 41-42 | Multi-head Z′ (0.52 -0.18 0.64 0.27) is dropped; the MLP continues from the single-head R′ | Continue from multi-head |
| W9 | 1.5.7 slides 42-47 | MLP hidden values, M, logits and the later probability rows are made up | Recompute |
| W10 | 1.5.7 slides 3-8 | The lead says the Encoder includes the MLP; the figure has no MLP | Add MLP + Add bands |
| W11 | 1.5.7 slides 17-24 | Encoder unit stops after the first residual | Add MLP and the second residual, plus the "…rồi MLP cùng lúc" slide |
| W12 | 1.5.6 slide 15 | Blames vanishing gradient mostly on activation functions, and the note says the gradient runs "từ trên xuống" while the figure now flows downward | Reword: product of many Jacobians; the gradient runs back up |

## Layout and consistency

- 1.5.7 slide 32 draws W_Q, W_K, W_V as 2 × 4; everywhere else they are 4 × 2.
- 1.5.7 slides 35-41 print raw `W_Q`, `W_K`, `W_O` instead of subscripts. The Encoder output is called X, the same name as the Encoder input.
- 1.5.7 slide 41 says "cùng cỡ với X"; for the Decoder it must be R. The Z′ label sits below its row (also 1.5.6 slide 24).
- `EdStrip` (1.5.7 slides 41-47) is a horizontal flow. Replace it with a vertical mini-map on the left.
- 1.5.6 slide 9: the calculation overlaps the W_O box. Slides 11-15: the "Residual Connection" label sits on the W_O row. Slides 18 and 25: stacked Z values overlap.
- 1.5.6 and 1.5.5 grids: numbers render too small and leave large empty areas (1.5.5 slides 22-25, 40).
- 1.5.3 slide 10: the "Je" chip is crossed by its own arrow. 1.5.3 slides 13, 16, 17, 19 put the text beside the figure while the others put it above.
- 1.5.7 slide 26 has a five-line lead. Split or cut it.
- 1.5.2 and 1.5.3 use bordered boxes; 1.5.5 onward uses capsules. Move vectors and matrices to `SaVec`.
- Em dashes and filler in leads (rules R07, R14).

# Decisions (locked on approval)

- **D1. MLP moves to 1.5.6.** The two opening slides of 1.5.7 go to the end of 1.5.6, so that lesson covers the whole Encoder block
  (Self-Attention → Add → MLP → Add) and 1.5.7 opens with "Encoder".
- **D2. Recompute instead of labelling numbers illustrative.** Simple fixed weights for heads 2-3, W_O, both MLPs, the Decoder and the final
  Linear. The final Linear is fitted so the five real Decoder steps choose I, am, a, student, `<EOS>`. X, Q, K, V, A and Z of 1.5.5 do not change.
- **D3. Numbers get a test.** Constants move to a React-free `transformerNumbers.ts`; `transformerNumbers.test.ts` recomputes each
  step from the weights and compares it with the displayed value to two decimals.
- **D4. Split the 8,032-line visuals file.** Shared primitives (`SaVec`, `EdMlpSvg`, `MhConcatSvg`, the new vertical strip) go to one module, and each new
  node group gets its own file. The move is checked against the baseline screenshots before any redesign.
- **D5. One head at a time in the Decoder.** Slides 29-40 keep one head for readability and say so once; slide 41 then adds the other heads. The order works.
- **D6. Figures are redrawn, never copied from the PDF.** Each research slide names its paper; each node ends with its sources.
- **D7. Claims found only in the PDF** (for example DeepSeek-V4 and Mamba-3) are checked against the original paper. If that fails, the slide says "theo AIO2026".

## Pending items from earlier rounds

- 1.5.5 slide 29: drop "ta ra được ma trận K". Slide 37: drop the small "A". Merge slide 42 (highlight K) into slide 43 (database).
- Wording filled in when messages were cut off. Kept or tightened as follows unless the user corrects it:
  - `ed-decoder-intro` (slide 5): "Phần thứ hai của Transformer là **Decoder**, có nhiệm vụ **dịch** ra câu đích." Keep.
  - `ed-dec-unit` (slide 25): "Decoder cũng dùng **một đơn vị duy nhất**, sao chép cho mỗi từ dịch ra."
  - `ed-dec-same-diff` (slide 26): "Các bản sao **dùng chung trọng số**, giống Encoder. Khác ở chỗ token đầu vào của bản sao sau **chưa biết**, phải chờ bản sao trước dịch ra."
  - `ed-x-need` (slide 34): "Decoder đã có R của `<EOS>` nhưng chưa nhìn thấy câu gốc. **Encoder-Decoder Attention** đưa output của Encoder vào."

# New nodes

Slide counts are estimates. New lessons follow the same MDX contract (`headings`, `keywords`, `conceptIds`, `pageCount`).

| No. | Lesson | Content | Slides |
|---|---|---|---|
| 1.5.8 | Training và Inference | Teacher forcing, whole target sentence in parallel, cross-entropy per position on the real 1.5.7 probabilities, token-by-token inference (links to auto-regression), greedy, beam search, temperature, top-k, top-p | 16 |
| 1.5.9 | Masked Self-Attention | What leaks without a mask in training, causal mask, −∞ before softmax with numbers, why nothing is hidden at inference, link to `ed-dec-sa` and decoder-only | 12 |
| 1.5.10 | Normalization | LayerNorm step by step, Add & Norm, BatchNorm vs LayerNorm, Post-LN vs Pre-LN, RMSNorm, warmup; dropout, label smoothing and initialization in one short group | 16 |
| 1.5.11 | Vocabulary | Separate or shared, real sizes, shared embedding, weight tying | 8 |
| 1.5.12 | Tokenization | Word, character, subword; BPE by hand, WordPiece, SentencePiece; `<SOS>` `<EOS>` `<PAD>` `<UNK>` and the padding mask | 14 |
| 1.5.13 | Tiền xử lý văn bản truyền thống | Stemming, lemmatization, stopwords, why modern Transformers mostly skip them | 8 |
| 1.5.14 | Từ ví dụ nhỏ đến mô hình thật | Real d_model, heads, FFN 4×, N layers, parameter count, sinusoidal base 10000 and learned positions; table of every simplification and where it is resolved | 10 |
| 1.5.15 | Decoder-only và hai bottleneck | Decoder-only, prefill and decode, KV cache, O(n²) (PDF 1.3) | 10 |
| 1.5.16 | Thiết kế bên trong block | MQA, GQA, MLA; RoPE, ALiBi, context extension; sliding window and sparse attention; hyper-connections (PDF 3.1). Reuses the placeholder id `modern-transformer-variants` | 16 |
| 1.5.17 | Mixture of Experts | Router, experts, load balancing, DeepSeekMoE (PDF 3.2) | 8 |
| 1.5.18 | Scaling và pre-training | Kaplan, Chinchilla, objectives, optimizer, precision, parallelism (PDF 3.3) | 9 |
| 1.5.19 | Post-training và reasoning | LoRA, QLoRA, RLHF, DPO, chain-of-thought, GRPO, DeepSeek-R1 (PDF 3.4) | 12 |
| 1.5.20 | Inference và serving | FlashAttention, KV cache management, quantization, speculative decoding, Medusa, EAGLE (PDF 3.5) | 12 |
| 1.5.21 | Vision và multimodal | ViT, MAE, CLIP, LLaVA, DiT, Transfusion, Whisper (PDF 3.6) | 11 |
| 1.5.22 | Hiểu Transformer | Induction head, sparse autoencoder, attention sink, lost in the middle (PDF 3.7) | 8 |
| 1.5.23 | Kiến trúc thay thế và lai | Linear attention, delta rule, Mamba, modern RNN, Jamba, Qwen3-Next, Kimi Linear (PDF 4) | 12 |
| 1.5.24 | Nên bắt đầu nghiên cứu từ đâu | Timeline 2017-2026, eight branches, open problems with compute level, three trends (PDF 2, 5, 6) | 8 |

Tokenization and KV cache also exist or are planned in `llm-ai-engineering`. These nodes stay conceptual, without code. The 1.4 placeholder
`batch-and-layer-normalization` is left alone.

# Facts to verify before writing

Vaswani 2017 (shared BPE vocabulary, three-way shared embeddings, label smoothing 0.1, warmup 4000, base 10000, post-LN); GPT-2 heads 12/16/20/25;
Clark 2019, Voita 2019 and Michel 2019 claims in 1.5.6; vocabulary sizes of GPT-2 and Llama 3; every number and model name taken from the PDF.
Each checked claim is logged here with its source.

Checked 2026-12-25 by reading the papers, code and configs (arXiv number or file in brackets):

- **Transformer 2017** (1706.03762): N=6, d_model 512, h=8, d_k=64, d_ff 2048; about 37,000 shared tokens; three-way shared embeddings times √d_model; ReLU MLP;
  Post-LN `LayerNorm(x + Sublayer(x))`; dropout 0.1; label smoothing 0.1; warmup 4000; beam 4; base 10000; learned positions "nearly identical". Base model 65M by the paper, 62,984,192 by our count.
- **GPT-2**: layers 12/24/36/48, d_model 768/1024/1280/1600 (paper), heads 12/16/20/25 (HF configs), vocabulary 50,257, 1024 learned positions, Pre-LN, GELU and tied embeddings (`model.py`), 124,439,808 parameters for the small model.
- **Llama 3 8B** (2407.21783, `llama/model.py`; full config read from two ungated mirrors): 32 layers, 4096, 32 heads, 8 KV heads, MLP 14336, vocabulary 128,256, RoPE base 500,000, RMSNorm.
- **Heads**: Clark 2019 (1906.04341), Voita 2019 (1905.09418, 38 of 48 heads removed for 0.15 BLEU), Michel 2019 (1905.10650). The claims in 1.5.6 hold.
- **Tokenization**: BPE from Gage 1994, adapted by Sennrich (1508.07909); WordPiece from Schuster and Nakajima 2012; the freq-ratio score comes from the Hugging Face course; SentencePiece (1808.06226) writes a space as U+2581; `bert-base-uncased` has 30,522 entries.
- **Normalization**: LayerNorm (1607.06450), BatchNorm (1502.03167), RMSNorm (1910.07467), Xiong 2020 (2002.04745) on gradients at initialization and warmup.
- **Decoding**: top-p (1904.09751), top-k (1805.04833), teacher forcing named by Williams and Zipser 1989. **Stemming**: Porter 1980, studies → studi.
- **Citations**: first author and year of all 99 cited papers read from the arXiv API. Lost in the middle, GPT-3.5-Turbo with 20 documents: 75.8, 57.2, 53.8, 55.4, 63.2% (2307.03172, appendix table).
- **AIO2026 sections 3.5 to 6**: seven statements of the PDF are looser than the papers, the slides follow the papers. The attention sink starts at the third layer, not the second (2309.17453);
  EAGLE predicts the second-to-top-layer feature (2401.15077); DeepSeek-V4 uses FP4 through quantization-aware training after pre-training, V3 uses FP8 mixed precision (2606.19348, 2412.19437);
  H2O keeps recent tokens plus heavy hitters (2306.14048); only Mooncake is built around the KV cache (2407.00079); an induction head is a circuit of two heads (2209.11895);
  the first linear attention paper reports similar, not worse, quality (2006.16236). Not checked: BEiT details, Mamba-3 at ICLR 2026, the "gated" label of Qwen3-Next's attention.
- **AIO2026 sections 1.3 to 3.4**: no wrong number, year or name found. Slides use the tighter wording of the papers where the PDF simplifies.

# Phases

Each phase ends with typecheck, tests, screenshots of the changed slides, a follow-up entry in this file, and a stop for user review.

- **Phase 0.** Store this plan, get approval.
- **Phase 1. Baseline.** Commit the current uncommitted chapter work on `feat/transformer-content-refinement` (local, no push), so later changes can be compared and undone.
- **Phase 2. Foundation.** D3 and D4: numbers module, test, shared primitives. No visible change except corrected numbers.
- **Phase 3. Redo 1.5.1 to 1.5.4.** W1-W5 and layout fixes.
- **Phase 4. Redo 1.5.5 to 1.5.7.** W6-W12, D1, D5, pending items, vertical strip.
- **Phase 5. Nodes 1.5.8 to 1.5.10** (training, mask, normalization).
- **Phase 6. Nodes 1.5.11 to 1.5.14** (simplified-away topics).
- **Phase 7. Nodes 1.5.15 to 1.5.24** (research directions), in two batches: 15-19, then 20-24.
- **Phase 8. Close.** `npm run verify`, catalog counts in `learningCatalog.test.ts` (+16 lessons, since one placeholder is reused), `npm run sync:catalog-stats`,
  `wiki/concepts/learning-lab.md`, final report: slides changed, numbers recomputed, open items.

# Verification

- `npx tsc --noEmit`, `npm test` in parallel shards, `npm run verify` at the end. Baseline today: typecheck clean; the catalog count test fails (expects 995, actual 996).
- `learningUnrenderedMath.test.ts` passes: headings contain no raw math glyphs.
- Before and after screenshots of every changed slide, checked for alignment and overlapping text.

# Out of scope

- English versions of these lessons, quizzes and code labs, pushing or opening a PR, other chapters.

# Execution log

- 2026-12-24 — Full PDF read, all 190 slides rendered and reviewed, constants recomputed. Plan stored as draft. No other repo file changed.
- 2026-12-24: User approved the plan, including the baseline commit without pushing, and asked for all 8 phases to run without the per-phase stop. The follow-up entry per phase stays.
- 2026-12-25: Phase 1 done (`d6572890`). The user's own edit of `0.1-why-deep-learning.vi.mdx` was left out of every commit.
- 2026-12-25: Phase 2 done (`c2dc4a03`). `transformerNumbers.ts` computes every number of the chapter step by step from two-decimal values,
  7 tests cover it. The 8,032-line visuals file is split into six modules plus `shared.tsx`; the rendered markup of all 189 slides was identical before and after.
- 2026-12-25: Phase 3 done. W1 to W5 fixed. Extra findings, also fixed: the matrix E of 1.5.2 and 1.5.3 used other numbers than the Token Embedding of 1.5.4;
  the position-20 value of dimension 2 had the wrong sign; two arrowheads of 1.5.1 slide 9 were missing (marker ids contained spaces);
  question marks removed from slide titles. Network and waves in 1.5.4 are stacked instead of side by side, so the numbers are readable.
- 2026-12-25: Phase 4 done. W6 to W12, D1 and D5 applied; every number of 1.5.5 to 1.5.7 now comes from `transformerNumbers.ts`.
  1.5.5 has 53 slides (the K highlight is merged into the database slide), 1.5.6 has 27 (MLP and its residual moved in), 1.5.7 has 47
  (two slides moved out, `ed-par-mlp` added). The horizontal strip became a vertical map on the left. "Word Embedding" in the Decoder is now
  "Token Embedding" like everywhere else. One wording was wrong and is fixed: the diagonal of X·Xᵀ is not "always" the largest, it only is in this example.
- 2026-12-25: Phase 5 done. Lessons 1.5.8 (18 slides), 1.5.9 (13) and 1.5.10 (18) added, drawn with the new `transformer/kit.tsx`.
  Temperature, beam search, cross-entropy, the unmasked attention, LayerNorm and RMSNorm are computed from the same toy model, 3 more tests cover them.
- 2026-12-25: Phase 6 done. Lessons 1.5.11 (8 slides), 1.5.12 (14), 1.5.13 (9) and 1.5.14 (12) added. BPE, WordPiece scores and the parameter count run in `transformer/tokenization.ts` with 4 tests.
  1.5.13 and 1.5.14 have 1 and 2 slides more than planned (when cleaning still helps; growth of model size; sinusoidal base next to activation).
- 2026-12-25: Phase 7, first batch done. Lessons 1.5.15 (10 slides), 1.5.16 (17), 1.5.17 (9), 1.5.18 (10) and 1.5.19 (13) added, each ends with its sources.
  `transformer/researchNumbers.ts` computes the cache sizes, LoRA counts, quantized sizes, ALiBi penalties and GRPO advantages, with 3 tests. Pre-LN and RMSNorm are not repeated in 1.5.16, they are in 1.5.10.
- 2026-12-25: Phase 7, second batch done. Lessons 1.5.20 (15 slides), 1.5.21 (14), 1.5.22 (9), 1.5.23 (13) and 1.5.24 (10) added.
  The 4-bit rounding, patch counts and the multiplication count of both orders are computed in `researchNumbers.ts` with 2 more tests. Janus (2410.13848, first author Wu) was added to the sources.
  Similarities in the CLIP slides, the attention-sink map and the Mamba write amounts are made up for illustration and say so on the slide. The lint warning on `rnn-long-range` is a false positive.
- 2026-12-25: Phase 8 done. All 24 lessons (402 slides) were opened and captured in the running app, no runtime errors, and every capture was looked at.
  Fixed on the way: thousands in 1.5.3 were written with a point. Two catalog count tests updated (995 to 1012 lessons, 456 to 452 placeholders; the first was already off by one before this work).
  Typecheck, all 195 tests, the production build and `check:catalog-stats` pass. Wiki page, log and stats updated.
