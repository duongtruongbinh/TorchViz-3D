---
title: "Giảm mã trùng của khóa Mechanistic Interpretability, giữ nguyên output"
status: done
created: 2026-12-30
updated: 2026-12-30
author: Claude Code
task: "Người dùng muốn rà một vòng xem có thể giảm code mà vẫn giữ output, mã dễ mở rộng, không over-engineering, dùng lại được nhiều nơi."
supersedes: [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md]
---

# Goal

- Ít dòng hơn, một thứ chỉ khai ở một nơi, thêm bài mới phải sửa ít chỗ hơn.
- Mọi slide in ra đúng markup cũ, mọi lab in ra đúng output cũ. Ngoại lệ duy nhất là hai lỗi ghi ở mục Sửa lỗi.

# Lineage

- Tiếp nối [plan sửa các bài từ 1.4](2026-12-29-mech-interp-later-nodes-question-first.md), là đợt đã thêm phần lớn các file được rà ở đây. Nội dung bài học của plan đó giữ nguyên.

# Luật

- Phần chung chỉ được tạo khi có từ ba nơi dùng, cần ít prop, và tổng số dòng giảm.
- Không thêm theme, context, factory, file cấu hình. Không đổi tên hàng loạt. Không đổi câu chữ trong bài.
- So bằng máy: render tĩnh 1269 slide của hai khóa trước và sau. Lab thì chạy lại trên GPT-2 thật và so từng dòng.

# Phần giao diện

| Việc | Vì sao |
|---|---|
| `NotedTable` trong `shared.tsx`, thay khối bảng kèm ghi chú ở 32 chỗ | Một khối lặp y hệt ở 15 file |
| Bỏ danh sách `PUBLISHED` trong `table-of-contents.ts` | 59 id trùng hết với các lời gọi `lesson()`. Thêm bài bớt một chỗ sửa |
| `percent` đưa vào `kit.tsx` | Đang được viết lại ở hơn mười chỗ của hai khóa |
| `WINDOW_ATT` lấy từ `ABLATION`, `INDUCTION_HEADS` về `causalData.ts` | 144 số bị gõ hai lần, một danh sách bị gõ ba lần |
| Màu viết tay của khóa Transformer thành `TONES` | Trùng từng mã màu |
| `num`, `tokenWidth`, `numCell`, `READ_VEC`, `WRITE_VEC` dùng lại thay vì chép | Sửa một nơi là đủ |
| Bỏ prop, nhánh, hàm không ai dùng | Mã chết |

# Phần code lab

Chỉ nhận một thay đổi khi lab chạy lại in ra đúng khối output đang có trong bài. Mã của lab phải dễ đọc hơn hoặc bằng bản cũ, và phần chữ quanh nó vẫn đúng.

# Sửa lỗi (có đổi output)

- Lab `1.5.22`, trang "Chia thành nhiều head", gọi slide `mh-heads-split` đã bị xóa nên hình trống. Trỏ sang `mh-heads-params`.
- Slide `fr-tools` của bài 4.14 ghi lệch một số bài ở bốn dòng.
- Thêm test: mọi slide được gọi trong MDX phải tồn tại.

# Đã xem và để nguyên

Thanh ngang tự vẽ, trục đồ thị, ô `??`, hình neo của từng bài: mỗi nơi khác nhau về bo góc, tọa độ, cỡ chữ. Gộp lại cần từ chín prop trở lên hoặc làm đổi hình. Số đo nằm trong câu chữ không tách thành hằng.

# Kiểm tra trước khi commit

So markup, typecheck, Biome, toàn bộ test, thống kê catalog, build, và mở các trang có thay đổi hình trên trình duyệt.

# Kết quả

- Giao diện: 1269 slide giống hệt, trừ hai chỗ sửa lỗi. Phần mã nguồn giảm khoảng 190 dòng, đã tính cả test mới.
- Lab: rút gọn 10 trong 16 lab, giảm 42 dòng. Cả 10 lab chạy lại trọn vẹn trên GPT-2 thật và in đúng khối output trong bài. `4.2`, `4.5`, `4.6`, `4.9` dùng cùng một kiểu hàm `run(ids, heads, source)`.
- Để nguyên `1.10`, `3.4`, `5.3`, `5.6`, `6.3`, `6.6`. Riêng `5.6` không chạy lại được trong đợt này vì thiếu file SAE trên máy, và mã của nó không đổi.
