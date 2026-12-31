---
title: "Dời chương Transformer sang phần LLMs và dọn các bài cũ"
status: completed
created: 2026-12-31
updated: 2026-12-31
author: Claude Code
task: "Người dùng: phần Transformer nên dời qua LLMs. Các bài cũ ở đó đã out-dated, cái nào hay thì giữ, không hay thì bỏ, phần lớn dùng nội dung Transformer mới. Những cái chưa duyệt vẫn để placeholder. Có thể nhờ subagent."
supersedes: [docs/plans/2026-07-14-approved-llm-lessons-mdx-migration.md]
---

# Goal

Phần LLMs mở đầu bằng chương Transformer mới thay cho các bài viết từ tháng 7 và tháng 8. Không còn hai bài dạy cùng một thứ ở hai nơi. Deep Learning không còn chương Transformer.

# Lineage

- Thay [plan tháng 7](2026-07-14-approved-llm-lessons-mdx-migration.md), plan đã đưa các bài LLM cũ vào hệ thống.
- Nội dung các bài Transformer giữ nguyên theo [plan mở rộng chương](2026-12-24-transformer-chapter-review-expansion.md) và [plan bài GPT-3](2026-12-31-gpt3-retrospective-lesson.md). Plan này chỉ đổi chỗ.

# Cách đánh giá

Hai subagent đọc hết 49 bài cũ và so với bài mới, chỉ đọc. Các nhận định nặng nhất được kiểm lại trực tiếp trên file.

# Kết quả với 158 mục của phần LLMs

| | Đã viết | Placeholder có sẵn |
|---|---|---|
| Giữ nguyên | 2 | 85 |
| Về placeholder, viết lại sau | 16 | |
| Bỏ khỏi mục lục | 31 | 24 |

## Giữ, 2 bài

| Bài | Lý do | Sửa |
|---|---|---|
| `loss-perplexity-hand-calculation` | Chương Transformer dùng perplexity mà chưa giảng. Phép tính 2.449, 0.612, 1.84 đúng | Viết lại theo kiểu trang mới, mở bằng "xác suất của cả một câu" lấy từ bài cũ `language-modeling-next-token`. Bỏ trang "PPL bao nhiêu là tốt" vì các khoảng số không có nguồn |
| `benchmark-likelihood-quiz` | Quiz của bài trên | Sửa công thức hiện hỏng |

## Về placeholder, 16 bài của chương 2.2

Chủ đề còn cần và không bài Transformer nào thay được. Nhưng cả 16 bài chỉ có 184 đến 304 chữ, không hình, không ví dụ tính, gần như không có nguồn. `evaluation-harness-code` mang tên Code mà không có dòng code nào.

`llm-evaluation-foundations`, `evaluation-dataset-design`, `deterministic-and-reference-metrics`, `human-evaluation-rubrics`, `inter-rater-agreement`, `llm-as-a-judge`, `llm-judge-biases`, `benchmark-selection-and-contamination`, `hallucination-and-factuality-evaluation`, `rag-evaluation`, `refusal-calibration`, `jailbreak-and-prompt-injection`, `guardrails-for-llm-applications`, `llm-red-teaming`, `production-regression-evals`, `evaluation-harness-code`.

## Bỏ, 31 bài đã viết

| Nhóm | Bài | Lý do |
|---|---|---|
| 1.1, 15 bài | Cả chương | Bài mới giảng lại bằng số thật. Bản cũ có chỗ sai: vocabulary là "các token khác nhau trong corpus", GPT-2 có 117M tham số trong khi bài mới tính ra 124M |
| 1.2, 9 bài | Cả chương | Bài mới có thêm 5 lab đo thật. Bản cũ có chỗ sai: cùng một token ID mang hai nghĩa trong một bài, ví dụ BPE gộp sai cặp |
| 1.5, 3 bài | `llm-data-pipeline-overview`, quiz của nó, `evaluation-beyond-perplexity` | Bài đầu nói về cách tạo LLM nhưng chỉ có mô hình dịch 2017. Bài cuối giới thiệu một bảng xếp hạng đã ngừng |
| 2.2, 4 bài | `pointwise-and-pairwise-evaluation`, `llm-safety-foundations`, `toxicity-bias-and-privacy`, `evaluation-ab-testing` | Trùng với bài bên cạnh, hoặc thuộc phần đạo đức và an toàn |

Ý hay của bài bị bỏ được ghi ở mục Để dành.

## Bỏ, 24 placeholder

Chương 1.3, 1.4 và phần lớn 2.1 đã được chương Transformer giảng: causal attention, multi-head, GPT block, KV cache, RoPE, FlashAttention, GQA, sliding window, RLHF, DPO, scaling laws. Bốn placeholder của 1.2, hai của 1.5, một của 1.6 cũng vậy.

# Phần LLMs sau khi dời

Thứ tự bài Transformer **giữ nguyên**. 53 bài trong một chương thì khó tìm, nên chia thành tám chương.

| Chương | Bài |
|---|---|
| 1.1 Từ văn bản đến token | Từ RNN đến Attention … Lab làm sạch văn bản (10) |
| 1.2 Embedding và vị trí | Word Embedding … Lab Positional Encoding (4) |
| 1.3 Bên trong một block | Self-Attention … Lab hàm kích hoạt (10) |
| 1.4 Encoder và decoder | Encoder - Decoder … Lab Causal Mask (5) |
| 1.5 Train và sinh chữ | Training và Inference … Weight Tying (8), thêm Perplexity và quiz (2) |
| 1.6 Decoder-only và block hiện đại | Từ ví dụ nhỏ đến mô hình thật … Mixture of Experts (7) |
| 1.7 LLM ngày nay | Scaling … Kiến trúc thay thế và lai (6) |
| 1.8 Nhìn lại và đi tiếp | Bài GPT-3, các lab của nó, Nên bắt đầu nghiên cứu từ đâu (3, thành 4 khi có đủ hai lab) |
| 2.1 Fine-tuning và alignment | Placeholder: dữ liệu pretrain, instruction tuning, chất lượng instruction data, Constitutional AI, lab fine-tune (5) |
| 2.2 Đánh giá và an toàn | Placeholder (16) |
| 2.3 đến 2.6 | Placeholder, giữ nguyên (80) |

Phần LLMs còn 156 mục, 55 bài đã viết. Tổng danh mục 1045.

# Cách làm

1. **Lưu phần đang làm dở trước.** Commit bài GPT-3 trên nhánh `feat/gpt3-retrospective-lesson`, chỉ commit, không push. Không có bước này thì việc dời file lẫn với bài đang viết. Không đưa `0.1-why-deep-learning.vi.mdx` và hai file PDF vào commit.
2. Tạo nhánh `refactor/transformer-into-llms` từ đó.
3. Dời bằng `git mv` để giữ lịch sử: 53 file MDX sang `llm-ai-engineering/` với số mới, thư mục hình `domains/deep-learning/transformer/` và `TransformerVisuals.tsx` sang `domains/llm-ai-engineering/`. Sửa đường dẫn import, kể cả ở Mechanistic Interpretability.
4. Link cũ không được hỏng. Thêm `toDomainId` cho bảng chuyển hướng: link tới chương Transformer cũ ở Deep Learning tự sang đúng bài ở LLMs. Link tới bài LLM bị bỏ chuyển sang bài mới dạy cùng nội dung.
5. Xóa bài bỏ và bài về placeholder cùng các component không còn ai dùng: `conceptRenderers`, `tokenizerRenderers`, `rendererPrimitives`, `rendererTheme`. Sửa test đang đọc các file đó.
6. Viết lại bài Perplexity, khoảng 8 trang, rồi sửa quiz.
7. Cập nhật mô tả hai phần, wiki, nhật ký, số đếm.
8. Hai lab CIFAR-10 viết sau, thẳng vào chương 1.8. Nhánh Jev sửa đường dẫn import khi merge.

Bài bị xóa vẫn lấy lại được từ git.

# Subagent

Hai subagent đã đọc và chấm bài. Việc dời do một mình tôi làm bằng script, vì mọi bước sửa cùng các file. Sau khi xong, một subagent chưa biết kết luận của tôi soát lại: link hỏng, import sót, bài thiếu.

# Kiểm tra

- `npm run verify`, biome.
- So markup từng slide trước và sau khi dời: phải giống hệt.
- Mở thử mọi link cũ của 53 bài và các bài LLM đã bỏ.
- Chụp Learning Home, mục lục LLMs và Deep Learning, bài Perplexity ở hai chiều cao.
- 0.1 vẫn giữ sha256 bắt đầu bằng `4f429ba2`.

# Để dành

- Ranh giới token không phải ranh giới nghĩa: 327 có thể thành 327, 32 và 7, hay 3, 2 và 7. Hợp làm một trang của `tokenizers-in-practice`.
- Trắc nghiệm như MMLU được chấm bằng xác suất của từng đáp án. Dùng khi viết `benchmark-selection-and-contamination`, và chương 2 của Jev.
- Lỗi nghiêm trọng không được tính trung bình với điểm khác, từ `human-evaluation-rubrics`.
- Chương 2.4 xếp theo hãng nên mỗi tính năng lặp lại nhiều lần, và có mục gắn với sản phẩm đã ngừng (Assistants API). Nên xếp lại theo tính năng khi viết.
- Phần NLP có các placeholder 1.4 đến 1.6 trùng với chương Transformer. Plan này không đụng tới.

# Đã làm

- Dời đủ 53 bài, giữ nguyên mã và thứ tự. Trong 1297 slide có sẵn, 8 slide đổi chữ vì "chương này" không còn đúng khi chia tám chương. Các slide còn lại giống hệt.
- Bài Perplexity có 12 trang thay vì 8. Mọi số đo lại bằng GPT-2 và Qwen2.5-0.5B-Instruct, không dùng số cũ. Quiz viết lại theo bài mới.
- Sau khi viết lại Perplexity, không bài nào dùng các file renderer cũ của LLMs, nên xóa cả tám file thay vì bốn. Hàm vẽ đường nối trong `diagramPrimitives.tsx` và `ExtraFrame` cũng không còn ai dùng.
- `instruction-data-quality-quiz` đổi mã thành `instruction-data-quality`, vì mã có đuôi `-quiz` bị hiện như một bài quiz.
- Deep Learning chương 1.6 đến 1.9 đổi số thành 1.5 đến 1.8.
- Link chỉ có mã bài, không có chương, tới bài Transformer cũ ở Deep Learning thì chưa chuyển hướng. Link do ứng dụng tạo luôn có chương.
