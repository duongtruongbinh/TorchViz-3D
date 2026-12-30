---
title: "Màu và chữ đậm: mỗi trang chỉ một điểm nhấn"
status: done
created: 2026-12-27T23:50:00+07:00
updated: 2026-12-27T23:50:00+07:00
author: Claude Code
task: "Rà soát màu sắc và in đậm trong các trang để người học tập trung đúng ý chính. Chữ đậm màu xanh trong câu dẫn đang bị bảng và tiêu đề cùng màu làm phân tán."
supersedes:
  - docs/plans/2026-12-26-llm-mechanistic-interpretability-course.md
---

# Mục tiêu

Nhìn vào một trang, mắt đi thẳng tới cụm chữ xanh trong câu dẫn, rồi tới đúng chỗ trong hình hoặc bảng cho thấy điều đó. Mọi thứ khác lùi lại phía sau.

# Lineage

Nối tiếp [plan khóa LLM Mechanistic Interpretability](2026-12-26-llm-mechanistic-interpretability-course.md), đã xong 42 bài. Plan này chỉ sửa cách trình bày, không đổi nội dung, số liệu hay thứ tự trang.

# Vì sao bị phân tán

Đã xem lại các trang lý thuyết của khóa.

| Nguyên nhân | Có ở đâu |
|---|---|
| Đầu bảng in đậm, màu xanh `#205089`, có nền xanh và gạch chân xanh, trùng hệt cụm nhấn trong câu dẫn | mọi bảng, 77 slide |
| Cột đầu của bảng in đậm toàn bộ, thường là cột nhiều chữ nhất | mọi bảng |
| Bảng không có ô nào được làm nổi, nên người học không biết nhìn vào đâu | khoảng 25 slide |
| Ô được làm nổi không phải ô mà câu dẫn nói tới, ví dụ "Sửa shrinkage chưa đủ" tô 53.0% của GPT-2 gốc trong khi câu dẫn nói các cách sửa không đưa về như cũ | vài slide, sẽ lọc hết ở phase 2 |
| Tiêu đề trang màu xanh lục đậm, gần với màu xanh của cụm nhấn | mọi trang |
| Nhãn thường trong hình cũng in đậm (700), nên không nhãn nào nổi hơn | hầu hết hình |
| Câu dẫn có hai cụm in đậm | 23 slide |
| Tên tác giả ở trang Nguồn đậm và xanh | 30 trang Nguồn |

# Quy tắc mới

1. Màu xanh đậm và chữ đậm chỉ dành cho một ý của trang, ở câu dẫn và ở chỗ tương ứng trong hình hoặc bảng.
2. Câu dẫn chỉ có một cụm in đậm. Giữ hai cụm khi trang so sánh đúng hai thứ, ví dụ "đủ" và "cần".
3. Đầu bảng màu xám, chữ thường, không nền, gạch chân mảnh màu xám. Cột đầu chữ thường.
4. Bảng có một ô, một hàng hoặc một cột được làm nổi nếu câu dẫn nói tới nó. Bảng chỉ liệt kê, như "Tám câu hỏi của khóa học", thì không làm nổi gì.
5. Màu cam vẫn chỉ dành cho chỗ sai hoặc kém. Màu riêng của từng khối và từng head giữ nguyên, vì các bài trước đã dùng chúng để phân biệt.

# Phases

## Phase 1. Sửa ở chỗ dùng chung
- `Table` trong `transformer/kit.tsx` theo quy tắc 3. Chương Transformer cũng dùng bảng này (30 bảng) nên đổi theo.
- `Sources` trong cùng file, tên tác giả thành màu chữ thường.
- Nhãn thường trong hình nhẹ đi (700 xuống 500), chỉ trong khóa này. Hình của chương Transformer giữ nguyên.
- `lessonTitleText` trong `theme.ts` đổi từ xanh lục `#1F5F5B` sang màu chữ đậm `#172A43` đã có sẵn. Đây là màu tiêu đề chung nên mọi khóa đều đổi.

## Phase 2. Rà từng trang của 42 bài
- Thêm điểm nhấn cho các bảng còn thiếu, dời những điểm nhấn đang đặt sai chỗ.
- Rút câu dẫn về một cụm in đậm và chọn đúng cụm nói lên ý của trang.
- Chuyển sang xám những phần xanh trong hình không liên quan tới cụm đó.
- Lab: xem lại chữ đậm trong phần lời.

## Phase 3. Kiểm tra
- Chụp và xem lại mọi trang của khóa, cùng các trang có bảng của chương Transformer. Chụp thử một bài ở vài khóa khác để xem màu tiêu đề.
- `tsc`, `biome`, toàn bộ test, `check:catalog-stats` và bản build đều qua.
- Ghi quy tắc vào `wiki/concepts/learning-lab.md`, cập nhật `wiki/log.md` và plan này. Commit trên nhánh `feat/llm-mechanistic-interpretability`, không push.

# Out of scope

- Nội dung, số liệu, thứ tự và số trang.
- Hình của chương Transformer và bảng viết bằng Markdown ở các khóa khác.

# Execution log

- 2026-12-27: Tạo plan. Đã dựng thử trên 5 trang bằng cách chèn style lúc chụp, chưa sửa code. Chờ duyệt.
- 2026-12-27: Đã được duyệt. Bắt đầu phase 1.
- 2026-12-27: Phase 1 xong. Nhãn trong hình nhẹ đi nhờ biến `--fig-label`, chỉ `MechInterpVisual` đặt biến này nên hình của chương Transformer không đổi. Đầu bảng ngắn không còn bị xuống dòng.
- 2026-12-27: Phase 2 xong. 47 câu dẫn được chọn lại cụm in đậm, chữ trong câu không đổi. Còn 6 câu giữ hai cụm vì trang nói về đúng hai thứ (`hd-map`, `ov-two-tables`, `ap-both-ways`, `fr-two-sites`, `fc-levels`, `tc-read-write`). Các bảng chỉ liệt kê không làm nổi ô nào. Khoảng 15 hình được đổi chỗ tô màu cho khớp câu dẫn.
- 2026-12-27: Phase 3 xong. Đã chụp và xem lại 42 bài, 26 trang có bảng của chương Transformer và ba bài ở khóa khác. `tsc` sạch, `biome` không lỗi, 198 test qua, catalog khớp, build qua.
- 2026-12-27: Người dùng xem trang đầu bài 1.1 và thấy vẫn nhiều màu xanh trùng nhau. Rà lại phần xanh trong hình của cả khóa: token đang đọc, vector, đường residual stream và các ô ngữ cảnh chuyển sang xám, xanh chỉ còn ở chỗ câu dẫn nói tới. Ở chương 6, nhóm "khen" đổi sang xanh lá để không trùng màu nhấn. Số trang có từ 3 nhãn hoặc 4 nét xanh trở lên giảm từ 86 xuống 31 trên 290 trang lý thuyết, phần còn lại là đường số liệu hoặc đúng ý của trang. Đã chụp và xem lại 42 bài, `tsc`, `biome`, 198 test, catalog và build đều qua.
