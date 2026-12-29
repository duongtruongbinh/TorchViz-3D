---
title: "Bài Multi-Head Attention: đi từng head riêng trước, gộp ma trận sau"
status: completed
created: 2026-12-29
updated: 2026-12-29
author: Claude Code
task: "Làm lại bài 1.5.21 Multi-Head từ trang 'Đường đi với một Self-Attention': mỗi head có W_Q, W_K, W_V riêng, ghi kích thước, gộp rồi cắt để cuối bài"
supersedes:
  - 2026-12-24-transformer-chapter-review-expansion
---

# Goal

Người đọc trả lời được ba câu mà hiện bài chưa làm rõ:

1. Head 2 khác head 1 ở đâu? Ma trận riêng, cùng cỡ, khác số, cùng đọc nguyên X.
2. Mỗi phép nhân ra cỡ bao nhiêu? `X (1×4) · W_Q (4×2) = Q (1×2)`, với GPT-2 là `(1×768)·(768×64) = (1×64)`.
3. "Một W_Q lớn rồi cắt" liên hệ thế nào với "mỗi head một W_Q"? Các ma trận nhỏ đặt cạnh nhau theo cột.

# Lineage

Tiếp [2026-12-24-transformer-chapter-review-expansion](./2026-12-24-transformer-chapter-review-expansion.md),
chỉ thay phần Multi-Head. Nguyên nhân: khi học bài Mechanistic Interpretability 1.1, người dùng nhiều lần
không hình dung được vector đi vào từng head thế nào, và thấy phải làm lại từ slide "Đường đi với một Self-Attention".

# Decisions (locked)

- Đi từng head riêng trước, gộp rồi cắt để cuối bài (người dùng chọn).
- Giữ nguyên ví dụ số: X 4 số, 3 head, mỗi head 2 số, `ENC_HEADS_W`. Chương Encoder và Decoder dùng chung số này.
- Trang nào có phép nhân ma trận thì ghi cỡ của cả ba vế.
- Chỉ có một bộ head dùng chung cho mọi từ. Hình không được gợi ý mỗi từ có bộ head riêng.
- Không sửa bài Mechanistic Interpretability trong plan này (trang 28 của bài 1.1 để quyết định sau).

# Phases

## Phase 0 — Lưu plan

## Phase 1 — Các trang mới, từ "Đường đi với một Self-Attention"

| # | Trang | Nội dung |
|---|---|---|
| 1 | Đường đi với một Self-Attention | Giữ hình. Câu dẫn nói Self-Attention này là một head, có ba ma trận của riêng nó |
| 2 | Head 1 tính query | X của "Je" (1×4) · W_Q¹ (4×2) = Q¹ (1×2), số thật |
| 3 | Head 1 ra Z | W_K¹, W_V¹ cùng cỡ, ra Z¹ (1×2) |
| 4 | Head 2 có ma trận mới | Cùng X, W_Q² cùng cỡ khác số, ra Q². Đặt cạnh Q¹ |
| 5 | Ba head, ba bộ ma trận | Ba cột song song, ra ba Z của "Je" |
| 6 | Từ nào cũng qua ba head đó | Một bộ head, ba từ; trọng số khác giữa các head, không khác giữa các từ |
| 7–9 | Trọng số khởi tạo, kiểu quan hệ, bằng chứng | Giữ |
| 10–12 | Ghép Z, qua W_O, Multi-Head Attention | Giữ, thêm cỡ: (1×6) · (6×4) = (1×4) |
| 13 | Cỡ thật | GPT-2 small: W_Q mỗi head 768×64, Q 1×64; prompt 16 token thì 16×64 |
| 14 | Hai phép nhân riêng | Head 1 và head 2 đặt trên dưới, d = 4 |
| 15 | Đặt hai W_Q cạnh nhau | Cột 1–2 là của head 1, cột 3–4 của head 2, ra Q 4 số rồi cắt |
| 16–18 | Chia đều số chiều, số tham số, bao nhiêu head | Giữ; trang cắt cũ gộp vào trang 15 |

Cập nhật `lessonMetadata` (headings, conceptIds, pageCount) và TOC nếu cần.

## Phase 2 — Kiểm và ghi lại

`npx tsc --noEmit`, biome, `npm test`, `check:catalog-stats`, build, chụp mọi trang của bài và xem.
Ghi Execution log, `wiki/log.md`. Commit trên `feat/llm-mechanistic-interpretability`, không push.

# Out of scope

Các trang trước "Đường đi với một Self-Attention", code lab của bài, bài Encoder và Decoder.

# Execution log
- 2026-12-29 — Tạo plan. Người dùng duyệt ("ok").
- 2026-12-29 — Bảng trang ở Phase 1 được thay qua các lượt góp ý trực tiếp của người dùng. Bản cuối có 16 trang:
  hình "nhiều Self-Attention" cũ được giữ, trang 4 xếp W_Q, W_K, W_V của ba head cạnh nhau, ba trang làm nổi từng head
  sau backprop, một trang ba head ra ba Z, rồi ghép, W_O và R vẽ cho cả ba từ. Các trang tính tay từng ma trận, cỡ GPT-2,
  chia đều số chiều và cắt W_Q bị bỏ theo yêu cầu.
- 2026-12-29 — Kiểm: tsc, biome, 198 test, catalog-stats và build qua. Đã xem ảnh chụp trang 3 đến 16, nới các số ghép.
