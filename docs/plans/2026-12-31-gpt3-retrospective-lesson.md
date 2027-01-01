---
title: "Bài mới 1.5.51 Train lại GPT-3 hôm nay thì đổi gì, và lab 1.5.52"
status: implemented
created: 2026-12-31
updated: 2026-12-31
author: Claude Code
task: "Thêm một bài về những thứ đã cũ trong LLM, lấy GPT-3 (2020) làm hình neo. Người dùng góp ý bản đầu: chia bản làm lại thành một bên chính xác hơn, một bên nhanh hơn, tham khảo kỹ thuật tiên tiến của Qwen, DeepSeek, Kimi. Sau đó yêu cầu có lab, không dùng synthetic data hay MNIST, và tách thành hai lab."
supersedes: [docs/plans/2026-12-24-transformer-chapter-review-expansion.md]
---

# Goal

Một câu hỏi: **nếu hôm nay train lại GPT-3 của năm 2020, ta đổi gì để nó chính xác hơn, và đổi gì để nó nhanh hơn?**

Học xong, người học:

- chỉ ra được phần nào của GPT-3 còn dùng và phần nào đã thay;
- tự tính được với đúng chi phí của GPT-3 thì nên chia cho tham số và dữ liệu thế nào;
- biết mỗi kỹ thuật mới của Qwen, DeepSeek, Kimi giải quyết vấn đề gì, và nó mua độ chính xác hay mua tốc độ.

# Lineage

- Nối tiếp [plan mở rộng chương 1.5](2026-12-24-transformer-chapter-review-expansion.md). Nội dung các bài của plan đó giữ nguyên, trừ việc bài cuối đổi số từ 1.5.51 thành 1.5.53. Lab theo khuôn của [plan code lab](2026-12-25-transformer-code-labs.md).
- Màu và chữ đậm theo [plan 2026-12-27](2026-12-27-learning-slide-focus.md). Khuôn "câu hỏi, hai trường hợp, từng bước, điền lại, trả lời bằng số" theo [plan 2026-12-29](2026-12-29-mech-interp-later-nodes-question-first.md).

## Đổi so với bản đầu của plan này

- Thêm hai nhánh "chính xác hơn" và "nhanh hơn", 9 trang.
- Bỏ khỏi bài: "năng lực đột nhiên xuất hiện", few-shot còn dùng để đo, và BERT vẫn dùng tốt. Ba ý này không trả lời câu hỏi mới. Nguồn đã kiểm được giữ ở mục Để dành.

# Vị trí

Cuối chương 1.5, ngay trước "Nên bắt đầu nghiên cứu từ đâu". Các bài trước đã giảng cách hoạt động của RoPE (1.5.42), DSA (1.5.41), MoE (1.5.44), Muon và multi-token prediction (1.5.45), RLHF và R1 (1.5.46), Kimi Linear (1.5.50). Bài này chỉ dùng kết quả của chúng và chỉ về bài gốc. Hai thứ **chưa có ở bài nào** nên giảng kỹ hơn: Gated Attention của Qwen và Attention Residuals của Kimi.

# Phần một: bản cơ bản

| Phần | GPT-3, 2020 | Hôm nay | Kết luận | Nguồn |
|---|---|---|---|---|
| Khung | Decoder, residual, chuẩn hóa trước mỗi khối, xen kẽ lớp nhìn xa và nhìn gần | gpt-oss (2025) ghi rõ là theo GPT-2 và GPT-3 | Giữ | GPT-3 mục 2.1; gpt-oss mục 2.2 |
| Vị trí | Mỗi vị trí một vector học được, 2048 vị trí | RoPE ở gpt-oss, Llama 3, Qwen3, DeepSeek-V4 | Đổi | GPT-1 mục 4.1; GPT-3 bảng 2.1 |
| MLP | GELU | SwiGLU ở cùng bốn mô hình. 1.679 xuống 1.636, thấp hơn là tốt hơn | Đổi, lợi ích nhỏ | GPT-1 mục 4.1; Shazeer 2020 bảng 1 |
| Tham số và dữ liệu | 175 tỉ tham số, 300 tỉ token | Cùng chi phí: khoảng 51 tỉ tham số, 1000 tỉ token | Từng hiểu sai | GPT-3 bảng D.1; Chinchilla |
| Cách giao việc | 10 đến 100 ví dụ trong prompt | Train thêm để làm theo yêu cầu, được thích hơn 85% số lần, 71% nếu GPT-3 đã có ví dụ | Đổi | GPT-3 mục 2; InstructGPT |

**Phép tính 51 tỉ** là do ta tính: 3.14 × 10²³ phép tính của GPT-3 gần bằng 6 × 175 tỉ × 300 tỉ. Giữ chi phí đó và theo mức 20 token mỗi tham số thì ra khoảng 51 tỉ và 1000 tỉ. Trang ghi rõ đây là ước lượng.

# Phần hai: hai nhánh

## Chính xác hơn

| Kỹ thuật | Vấn đề | Kết quả công bố | Nguồn |
|---|---|---|---|
| Gated Attention, Qwen 2025 | Trung bình 46.7% chú ý dồn vào token đầu tiên | Thêm một cổng cho mỗi head: còn 7.3%. MMLU 58.79 lên 60.05, chỉ thêm 1.6 triệu tham số ở mô hình 15 tỉ | arXiv 2505.06708, bảng 1 và 4 |
| Attention Residuals, Kimi 2026 | Residual cộng mọi lớp trước với cùng trọng số 1 | Mỗi lớp tự chọn nên lấy từ lớp nào. Tương đương 1.25 lần chi phí train. MMLU 73.5 lên 74.6, GPQA 36.9 lên 44.4 | arXiv 2603.15031, bảng 3 |
| Viết ra cách giải, DeepSeek-R1 2025 | Mô hình trả lời ngay, không có chỗ để tính | AIME 2024: DeepSeek-V3 39.2%, R1 79.8%, cùng một mô hình gốc | arXiv 2501.12948, bảng 8 |

Gated Attention không chỉ nằm trong bài báo: Qwen3-Next và Qwen3.5 dùng nó.

7.3% và 60.05 là của cùng một bản: mỗi head một cổng. Con số 4.8% hay được nhắc là của bản cổng chi tiết hơn, thêm 201 triệu tham số (MMLU 60.82), nên không ghép với hai số kia.

## Nhanh hơn

| Kỹ thuật | Vấn đề | Kết quả công bố | Nguồn |
|---|---|---|---|
| DSA, DeepSeek-V3.2 2025 | Mỗi token nhìn lại mọi token trước nó | Chỉ chọn 2048 token. Ở token thứ 128 000 là 1.6%. Chất lượng không giảm đáng kể | arXiv 2512.02556, mục 2 |
| Kimi Linear, 2025 | Cache dài thêm theo câu | Cứ 3 lớp rẻ có 1 lớp chú ý đầy đủ. Ở 1 triệu token: 11.48 ms xuống 1.84 ms mỗi token, nhanh khoảng 6 lần. Ở 4000 đến 16 000 token thì ngang nhau | arXiv 2510.26692, hình 1 và 7 |
| MoE | Mỗi token đi qua mọi tham số | Qwen3-Next dùng 3 trong 80 tỉ, Kimi K2 32 trong 1040 tỉ, DeepSeek-V4-Pro 49 trong 1600 tỉ | Thẻ mô hình; arXiv 2507.20534; 2606.19348 |
| Multi-token prediction | Mỗi lượt chạy chỉ sinh một token | Nhanh tới 3 lần trong bài gốc. DeepSeek-V4 và Qwen3-Next đều dùng | arXiv 2404.19737 |

## Hai nhánh gặp nhau ở đâu

- **Đánh đổi thật:** viết ra cách giải thì đúng hơn nhưng phải sinh nhiều token hơn, nên chậm hơn. gpt-oss-120b trên AIME 2025, không dùng công cụ: mức suy nghĩ thấp 50.4%, cao 92.5%.
- **Được cả hai:** Kimi Linear nhanh hơn ở câu dài và MMLU-Pro cũng tăng, 47.2 lên 51.0, khi train cùng công thức trên 1400 tỉ token.
- **Nhánh nhanh trả tiền cho nhánh đúng:** nhờ chạy rẻ, mô hình mới có chỗ để viết ra cách giải dài. DeepSeek-V4 nêu đúng lý do này ở phần mở đầu.

# Chỗ chưa chắc, bài phải nói đúng mức

- Gần như mọi con số ở hai nhánh do **chính nhóm làm ra kỹ thuật công bố**. Trang bảng tổng kết ghi rõ điều này.
- Attention Residuals chưa thống nhất: Zhao và cộng sự (Tencent, 2026) thử bản dùng pseudo-query ở 1.2 tỉ và 3 tỉ tham số thì điểm trung bình **giảm** 6.1 và 6.7 điểm phần trăm. Nhóm đó ghi rằng phương pháp được báo cáo tốt ở quy mô lớn hơn không tái lập được ở quy mô của họ. Cổng của Qwen (thử chung với QK-Norm) ở 1.2 tỉ thì tăng 0.3 điểm, nằm trong mức nhiễu. Bài có một trang riêng cho chuyện này.
- Cũng bài đó: trong 20 sửa đổi, chỉ 2 vượt kiểm định chặt ở 1.2 tỉ, và 1 trong 2 train hỏng ở 3 tỉ. Đây là preprint, mô hình gốc của họ đã có sẵn RoPE và SwiGLU.
- Các mức tăng đo trên những mô hình khác nhau. **Không cộng dồn** chúng thành "GPT-3 mới nhanh hơn bao nhiêu lần".
- GPT-3 không nhắc lại vector vị trí học được và GELU. Nó ghi cùng kiến trúc với GPT-2, GPT-2 ghi theo GPT-1, và GPT-1 mới ghi hai chi tiết này. Trang nguồn nêu chuỗi suy ra đó.
- "Hôm nay" chỉ dựa trên mô hình có công bố thiết kế, tính tới cuối 2026.

# Hình neo

Tấm "công thức GPT-3" năm dòng: Khung, Vị trí, MLP, Tham số và dữ liệu, Cách giao việc. Cột trái là 2020, cột phải lúc đầu toàn `??`.

Khi năm dòng đã điền, tấm này thu lại thành "bản cơ bản" ở giữa. Từ nó mọc ra hai cột đứng yên cho tới hết bài: bên trái **Chính xác hơn** ba ô, bên phải **Nhanh hơn** ba ô, đều là `??`. Mỗi kỹ thuật học xong thì đúng một ô được điền. Multi-token prediction chỉ có mặt ở bảng tổng kết vì 1.5.45 đã giảng.

# Từng trang

| # | Tiêu đề | Một ý |
|---|---|---|
| 1 | Công thức của GPT-3 | Năm dòng, cột phải toàn `??` |
| 2 | Hai trường hợp | Tốt nhất: gần như giữ nguyên. Xấu nhất: làm lại hết |
| 3 | Khung vẫn còn dùng | gpt-oss, cũng của OpenAI, năm năm sau vẫn là khung đó |
| 4 | Token thứ 2049 | Bảng vị trí có 2048 dòng, token sau đó không có vector. RoPE tính ra vị trí nên không cần bảng. Khi làm đã tách thành ba trang, xem Bản sửa 1 |
| 5 | Thêm một cổng trong MLP | GELU sang SwiGLU, lợi ích nhỏ |
| 6 | Dự đoán: chia cùng một chi phí | Thêm tham số hay thêm dữ liệu |
| 7 | Nhỏ hơn, học nhiều hơn | 175 tỉ và 300 tỉ token thành khoảng 51 tỉ và 1000 tỉ token |
| 8 | Từ ví dụ sang yêu cầu | Hai prompt cho cùng một việc, 85% và 71% |
| 9 | Hai hướng đi tiếp | Bản cơ bản đủ năm dòng, hai cột mới với sáu `??` |
| 10 | Chú ý dồn vào token đầu | Prompt cụ thể, 46.7% dồn vào token đầu tiên |
| 11 | Mỗi head một cổng | Cổng của Qwen, 46.7% còn 7.3%. Điền ô 1 bên trái |
| 12 | Residual cộng đều mọi lớp | Lớp 20 nhận tổng của mọi lớp trước, lớp nào cũng trọng số 1 |
| 13 | Mỗi lớp tự chọn lớp trước | Attention Residuals của Kimi, 1.25 lần. Điền ô 2 |
| 14 | Kết quả chưa thống nhất | Kimi thấy tăng, nhóm khác thử ở mô hình 1.2 tỉ và 3 tỉ thấy giảm |
| 15 | Viết ra cách giải | Cùng mô hình gốc, 39.2% lên 79.8%, nhưng câu trả lời dài hơn nhiều. Điền ô 3 và mở nhánh nhanh |
| 16 | Dự đoán: token thứ 128 000 | Có cần nhìn lại đủ 128 000 token không |
| 17 | Chỉ nhìn 2048 token | DSA của DeepSeek, 1.6%. Điền ô 1 bên phải |
| 18 | Ba lớp rẻ, một lớp đầy đủ | Kimi Linear, 11.48 ms xuống 1.84 ms, câu ngắn thì không nhanh hơn. Điền ô 2 |
| 19 | Mỗi token dùng vài phần trăm | MoE ở Qwen3-Next, Kimi K2, DeepSeek-V4-Pro. Điền ô 3 |
| 20 | Đánh đổi và không đánh đổi | Suy nghĩ lâu hơn thì chậm hơn. Kimi Linear được cả hai |
| 21 | GPT-3 làm lại | Hình neo điền đủ hai cột, trả lời câu hỏi đầu bài, ghi ai công bố số. Câu hỏi dẫn sang lab: tự đo hai hướng này trên mô hình thật thì thấy gì |
| 22 | Nguồn | Bài báo và chuỗi suy ra GPT-1, GPT-2, GPT-3 |

21 trang nội dung và 1 trang nguồn. Trang 9 là chỗ nghỉ tự nhiên. Không tách hai bài vì nhánh hai cần đúng bản cơ bản vừa điền.

# Lab 1.5.52: Chính xác hơn và nhanh hơn (đã thay bằng Bản sửa 2)

Id `transformer-accuracy-speed-code-lab`, đặt ngay sau bài 1.5.51.

**Yêu cầu của người dùng:** không dùng synthetic data hay MNIST, vì tăng từ 99.5% lên 99.8% không cho thấy gì. Vì vậy lab dùng mô hình thật và bộ đo thật, và mỗi hướng phải cho khác biệt lớn.

- **Mô hình:** Qwen2.5-0.5B-Instruct, đã train sẵn. Trọng số GPT-3 không được công bố nên không chạy thử được.
- **Dữ liệu:** 100 bài đầu của tập test GSM8K (toán có lời văn), và văn bản thật cho phần chỉ nhìn k token.
- **Không train lại gì.** Cả lab chạy được trên CPU, phần GSM8K nên chạy trên Colab có GPU.

Kết quả chạy code trên trang bằng CPU, 2 luồng:

| Phép đo | Kết quả |
|---|---|
| GSM8K, bắt trả lời ngay | đúng 2/100, trung bình 4 token |
| GSM8K, cho viết từng bước | đúng 41/100, trung bình 287 token |
| WikiText-2, giữ 1024 / 64 / 32 / 16 / 8 / 4 token | đoán đúng 47.8 / 47.7 / 47.3 / 46.9 / 45.5 / 41.6% |
| Riêng phép attention, 2048 so với 128 000 token | 0.3 ms so với 31 đến 42 ms qua ba lần đo |

| # | Tiêu đề | Một ý |
|---|---|---|
| 1 | Input, output và điều sẽ thấy | Hai câu hỏi, hai phép đo |
| 2 | Một mô hình và một bộ đo thật | Tải Qwen và GSM8K, đọc một bài toán |
| 3 | Bắt trả lời ngay | Chỉ cho viết số cuối cùng, chấm 100 bài |
| 4 | Cho viết từng bước | Cùng mô hình, cùng bài, chỉ đổi yêu cầu. Đặt cạnh số token phải sinh |
| 5 | Chỉ giữ k token | Bỏ mọi token ngoài k điểm cao nhất, xem đoán từ kế tiếp kém đi từ đâu |
| 6 | Đo thời gian khi câu dài | Một query nhìn n token hoặc 2048 token, n tới 128 000 |
| 7 | Nhận xét | Mỗi hướng được gì, mất gì, và lab chưa chứng minh điều gì |

Hình neo: hình hai nhánh của bài 1.5.51 ở trang 1 và 7, hình "Viết ra cách giải" ở trang 4, hình "Chỉ nhìn 2048 token" ở trang 5.

Lab phải nói rõ:

- Phần viết từng bước chỉ đổi prompt. Nó cho thấy vì sao viết ra thì đúng hơn, không phải cách DeepSeek train R1.
- Phần chỉ giữ k token vẫn tính đủ mọi điểm rồi mới bỏ, nên nó đo **chất lượng**, không nhanh hơn. DSA dùng một bộ chọn rẻ được train cùng mô hình.
- Phép đo thời gian chưa tính công chọn 2048 token, nên không phải tốc độ của cả mô hình.
- Cổng của Qwen và Attention Residuals không có trong lab. Muốn thấy chúng phải train từ đầu, và ở mô hình nhỏ thì mức tăng của cổng nằm trong nhiễu.

Trước khi viết trang, chạy lại đúng code trên trang và lấy số từ lần chạy đó. Bảng trên đã là số của lần chạy đó.

# Luật viết

- Giữ input, output, prompt, token, attention, head, train, query, key, value bằng tiếng Anh.
- Câu dẫn tự nhiên, đủ ý, 20 đến 35 từ, tối đa hai dòng. Một trang một ý, một cụm in đậm.
- Hai nhánh phân biệt bằng vị trí và nhãn trước, màu nhạt sau. Xanh #205089 chỉ dùng cho cụm in đậm.
- Không `?` hay `!` trong tiêu đề, không gạch ngang dài, không khẩu hiệu ở trang cuối.
- Trọng số trong hình cổng và hình chọn lớp là số tự đặt, ghi "Số chỉ để minh họa".

# File sẽ đổi

- Mới: `src/content/learning/deep-learning/1.5.51-gpt3-retrospective.vi.mdx`.
- Mới: `src/content/learning/deep-learning/1.5.52-transformer-accuracy-speed-code-lab.vi.mdx`. Code nằm trên trang, không tạo thư mục riêng.
- Đổi tên: `1.5.51-where-to-start-research.vi.mdx` thành `1.5.53-…`. Id bài không đổi nên đường dẫn cũ vẫn chạy.
- Mới: `src/components/learning/domains/deep-learning/transformer/RetrospectiveVisuals.tsx`, dùng lại `kit.tsx`. Một dòng gộp trong `TransformerVisuals.tsx`.
- `researchNumbers.ts` và test: 51 tỉ, 1000 tỉ, 1.6%, khoảng 6 lần, phần trăm tham số được dùng. Trang lấy số từ đây.
- `table-of-contents.ts`, số lượng trong `learningCatalog.test.ts` (1098 thành 1100) và `labCode.test.ts` (18 thành 19 lab), `wiki/concepts/learning-lab.md`, `wiki/log.md`, và `npm run sync:catalog-stats`.

Không đụng: `0.1-why-deep-learning.vi.mdx`, hai PDF chưa commit trong `docs/reference/`, các bài khác của chương 1.5.

# Kiểm trước khi báo xong

1. `npm run verify` và biome.
2. Render tĩnh các slide cũ, so từng slide với trước khi sửa: phải giống hệt.
3. Chạy trọn code của lab từ trên xuống, số trên trang khớp số chạy ra.
4. Chụp đủ 22 trang bài và 7 trang lab ở hai kích thước màn hình và tự xem từng ảnh: chữ không tràn, hình neo không xê dịch.
5. Dò lại từng con số trên trang với bảng ở plan này.
6. sha256 của `0.1-why-deep-learning.vi.mdx` vẫn bắt đầu bằng `4f429ba2`.

# Bản sửa 1: tách trang vị trí, 22 thành 24 trang

Người dùng xem trang 1 và trang 4 rồi báo khó hình dung, sau đó báo không hiểu. Trang 4 cũ nhồi ba ý và dùng chữ "xoay" trước khi nói xoay cái gì. Nay là ba trang, cùng câu "chó cắn người":

1. **Ghi thứ tự của token.** Hai câu cùng ba từ mà khác nghĩa, nên mỗi token được cộng thêm vector của số thứ tự.
2. **Token thứ 2049.** Bảng hết dòng.
3. **Xoay thay cho tra bảng.** RoPE như kim đồng hồ, mỗi token xoay thêm một nấc.

Trang 1 cũng vẽ token kèm số thay cho chữ "mỗi vị trí một vector".

# Bản sửa 2: hai lab, tự viết từng kỹ thuật

Người dùng góp ý lab quá ngắn, chỉ đổi prompt và số token, không thấy các kỹ thuật của bài. Yêu cầu: một Transformer nhỏ đủ để thấy hiện tượng, không cần LLM, dùng dataset ảnh cũng được, và tách thành hai lab. Phần này thay cho mục "Lab 1.5.52" ở trên.

Sau khi chương Transformer chuyển sang LLMs, hai lab nằm ở 1.8.2 và 1.8.3, "Nên bắt đầu nghiên cứu từ đâu" thành 1.8.4. Tổng 1046 bài, 20 lab. Đường dẫn cũ của lab gộp chuyển sang lab chính xác hơn.

- **Chung:** một Transformer khoảng 0.45 triệu tham số, 4 lớp, 96 chiều, tự viết trên trang. Train từ đầu trên CIFAR-10 (ảnh màu thật, 64 mảnh mỗi ảnh), 2000 bước. Mô hình nhỏ còn xa 100% nên chênh lệch nhìn thấy được.
- **1.8.2 Lab chính xác hơn** (`transformer-accuracy-code-lab`, 13 trang): bản 2020, rồi mỗi trang thêm một thứ: SwiGLU, RoPE, cổng cho mỗi head, tự chọn lớp trước. Tách SwiGLU và RoPE vì lợi ích chỉ đến từ SwiGLU. Cuối lab là phần viết ra cách giải với Qwen trên GSM8K, vì mô hình ảnh không thử được ý này.
- **1.8.3 Lab nhanh hơn** (`transformer-speed-code-lab`, 9 trang): đo thời gian khi ảnh to dần trước, rồi chỉ giữ 8 mảnh điểm cao, 3 lớp rẻ xen 1 lớp đầy đủ, và MoE.
- Lớp rẻ trong lab là linear attention đơn giản, không phải Kimi Delta Attention. Trang ghi rõ.
- Kỹ thuật nào không giúp ở mô hình nhỏ thì ghi đúng như đo được, kèm kết quả của hai lần train.

| Tỉ lệ đúng trên 10 000 ảnh test | seed 0 | seed 1 |
|---|---|---|
| Bản 2020 | 64.40 | 62.56 |
| thêm SwiGLU | 69.39 | 68.46 |
| thêm RoPE | 68.41 | 67.73 |
| thêm cổng | 70.06 | 69.80 |
| thêm tự chọn lớp trước | 70.55 | 69.22 |
| chỉ giữ 8 mảnh (từ bản có RoPE) | 66.97 | 67.79 |
| 3 lớp rẻ, 1 lớp đầy đủ | 67.65 | 66.63 |
| MoE 4 expert, 1.35 triệu tham số | 65.62 | 66.36 |

Thời gian một ảnh 4096 mảnh, laptop 4 nhân không GPU, ba lần đo: đầy đủ 242 tới 264 ms, giữ 8 mảnh 1355 tới 1490 ms, 3 rẻ 1 đủ 101 tới 119 ms, MoE 257 tới 315 ms. Trang in lần đo thứ ba.

Thử riêng từng thứ trên bản 2020: chỉ RoPE 63.89 và 63.65, chỉ cổng 65.68 và 65.53, chỉ tự chọn lớp trước 67.12 và 66.56. Vậy tự chọn lớp trước có ích khi đứng một mình, và hết tác dụng khi đã có SwiGLU và cổng.

# Nguồn

- GPT-1 (Radford 2018), GPT-2 (Radford 2019), GPT-3 (Brown 2020, arXiv 2005.14165), GLU (Shazeer 2020, 2002.05202), RoPE (Su 2021, 2104.09864), Chinchilla (Hoffmann 2022, 2203.15556), InstructGPT (Ouyang 2022, 2203.02155), Llama 3 (2024, 2407.21783), gpt-oss (2025, 2508.10925).
- Qwen: Qwen3 (2505.09388), Gated Attention (2505.06708), thẻ mô hình Qwen3-Next và Qwen3.5 trên Hugging Face.
- DeepSeek: R1 (2501.12948), V3.2 (2512.02556), V4 (2606.19348).
- Kimi: K2 (2507.20534), Kimi Linear (2510.26692), Attention Residuals (2603.15031).
- Lab: GSM8K (Cobbe 2021, 2110.14168), Qwen2.5 (2412.15115), WikiText-2 (Merity 2016, 1609.07843).
- Multi-token prediction (Gloeckle 2024, 2404.19737). Zhao và cộng sự (2026, 2605.20798, preprint).

# Để dành

Đã kiểm nguồn nhưng không dùng trong bài này:

- Cộng 3 chữ số của GPT-3: 0.9% (6.7 tỉ), 8.4% (13 tỉ), 80.4% (175 tỉ). Schaeffer 2023 (2304.15004) cho rằng cú nhảy phần lớn do cách chấm, và không khẳng định năng lực đột nhiên xuất hiện là không thể có.
- DeepSeek-R1 ghi ví dụ trong prompt làm kết quả kém đi, còn DeepSeek-V4 vẫn đo mô hình chưa post-train bằng 5 ví dụ trên MMLU.
- ModernBERT (2412.13663): tới 12/2024, hơn một nửa trong 100 mô hình được tải nhiều nhất trên Hugging Face là encoder dùng để tìm kiếm.
