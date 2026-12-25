---
title: "Chương 1.5 Transformer: chuỗi Code Lab trên một bài toán chung"
status: executing
created: 2026-12-25T21:00:00+07:00
updated: 2026-12-25T23:30:00+07:00
author: Claude Code
task: "Lên kế hoạch implement Transformer theo flow bài học. Tạo trước các node code lab, trang đầu ghi input, output và điều sẽ thấy. Giữ chung một bài toán, thay dần từng component hoặc hàm kích hoạt để thấy accuracy tăng giảm."
supersedes:
  - docs/plans/2026-12-24-transformer-chapter-review-expansion.md
---

# Mục tiêu

Người học tự viết Transformer từng phần bằng PyTorch, theo đúng thứ tự chương 1.5. Mọi lab dùng chung một bài toán dịch Pháp sang Anh.
Mỗi lab chỉ thay một thứ rồi đo lại, để thấy component đó giải quyết đúng lỗi nào.

# Lineage

Nối tiếp [plan mở rộng chương 1.5](2026-12-24-transformer-chapter-review-expansion.md), plan đó để code lab ngoài phạm vi. Nội dung 24 bài lý thuyết giữ nguyên, trừ một cột ở slide 1.5.24 (xem Quyết định 6).

# Bài toán chung

Một bộ sinh câu Pháp, Anh nhỏ (khoảng 40 từ mỗi bên), cùng họ với ví dụ "Je suis étudiant" của chương. Test luôn là câu chưa có trong tập train.

| Hiện tượng trong câu | Ví dụ | Cần component nào |
|---|---|---|
| Từ có một nghĩa | `chat` → `cat` | Token Embedding |
| `le`, `la` là mạo từ hoặc đại từ | `la fille la voit` → `the girl sees her` | Positional Encoding và Self-Attention |
| `il`, `elle` là người hoặc vật | `la fille aime le livre car il est petit` → `... because it is small` | Self-Attention |
| Tính từ đổi chỗ | `le chien noir` → `the black dog` | Decoder |
| Thêm từ | `je suis étudiant` → `i am a student` | Decoder |

Cùng bộ câu này có hai mức output.

| Mức | Input | Output | Dùng ở |
|---|---|---|---|
| Dịch từng từ | n token Pháp, `[batch, n]` | n nhãn tiếng Anh, `[batch, n, vocab]` | Lab 1 đến 4, 7, 10 |
| Dịch cả câu | n token Pháp và các từ Anh đã sinh | câu tiếng Anh đúng thứ tự | Lab 5, 6, 8, 9 |

Thước đo chính là **tỉ lệ câu đúng hoàn toàn**. Hai số phụ là tỉ lệ từ đúng và tỉ lệ đúng riêng ở `il`, `elle`, `le`, `la`.

# Kết quả chạy thử

Đã chạy ngoài repo bằng PyTorch 2.16 trên CPU. Mục đích là xem mỗi component có tạo khác biệt đo được không. Các số này chỉ để chọn thí nghiệm, số trong bài sẽ chạy lại bằng code chính thức.
Cấu hình mỗi dòng khác nhau nên chỉ so trong cùng một dòng.

| Thí nghiệm | Kết quả (tỉ lệ câu đúng, trừ khi ghi khác) | Seed |
|---|---|---|
| Thêm dần component | Embedding 24.7%, thêm PE 26.7%, Attention không PE 54.6%, Attention có PE 89.5%, thêm MLP 100% | 1 |
| X·Xᵀ so với Q, K, V (đều có PE) | 29.2% so với 89.5% | 1 |
| Số head, cùng 7085 tham số | 1 head 76.8%, 2 head 77.8%, 4 head 92.4%, 8 head 97.3% | 2 |
| Residual, 8 lớp | có 86.4%, không 0% | 2 |
| Hàm kích hoạt, nhớ bảng cặp động từ và danh từ (tỉ lệ cặp đúng) | không có 82%, sigmoid 83%, tanh 98%, ReLU 99.7%, GELU 99.6%, SwiGLU gần 100% | 2 |
| Encoder-Decoder, dịch cả câu | đầy đủ 100%, bỏ PE 33.9% | 1 |
| Bỏ causal mask | token accuracy khi train vẫn 100%, dịch thật còn 23.6% | 1 |
| Normalization, 6 lớp, learning rate 0.03, không warmup | không norm bị nổ (0%), Post-LN 0%, Pre-LN 99.7%, RMSNorm 93.0% | 1 |
| Câu 3 mệnh đề, chỉ train 1 và 2 mệnh đề | learned 20.0%, sin và cos 27.3%, RoPE 75.5% | 1 |
| Decoder-only | 100% trên 200 câu | 1 |
| Số chiều embedding 2, 4, 8, 16, 64 | 0%, 22.8%, 22.8%, 22.8%, 21.0% | 1 |
| Dạng động từ mới, theo từ, BPE, ký tự | 0%, 73.0%, 98.2%. Input dài 12, 28, 64 token | 1 |
| KV cache, sinh 200 và 500 token | output y hệt, nhanh hơn 2.6 và 13.2 lần | 1 |
| 8 head dùng chung 8, 2, 1 cặp Key, Value | đều 100%, 105261, 92973, 90925 tham số | 2 |

Ba kết quả không như lý thuyết hay kể, lab sẽ nói thẳng:

- Với learning rate 0.01, bỏ hẳn normalization vẫn đạt 100%. Lợi ích chỉ lộ khi learning rate cao.
- Với bài dịch gốc, đổi hàm kích hoạt gần như không đổi kết quả. Vì vậy Lab 4 đổi nhẹ bài toán sang động từ có nghĩa theo danh từ đi kèm (`prend le train` → `takes`, `prend un café` → `has`).
- Chia cho √d_k chưa thấy lợi ích ở mô hình nhỏ này. Lab 2 chỉ đo độ lệch của softmax khi d_k tăng, không hứa accuracy tăng.

Lab 8, KV cache và GQA đã chạy thử sau khi viết plan, kết quả nằm trong bảng trên. Hai thí nghiệm đã đổi vì bản đầu không cho thấy khác biệt:

- Lab 1 so số chiều của vector. So embedding ngẫu nhiên với embedding được học cho kết quả bằng nhau khi có từ 8 chiều.
- Lab 5 bỏ phần greedy so với beam, vì greedy đã đúng 100%.

# Các node

Mười lab, đặt ngay sau bài lý thuyết tương ứng. ID kết thúc bằng `-code-lab` để thanh bài học tự tô màu lab.

| Lab | Đặt sau | ID | Thay đổi gì | Điều sẽ thấy |
|---|---|---|---|---|
| 1. Dịch từng từ | Token Embedding | `transformer-embedding-code-lab` | Số chiều của vector, từ 2 đến 64 | 2 chiều quá nhỏ; sau đó tăng thêm không giúp, lỗi còn lại ở từ đổi nghĩa theo câu |
| 2. Self-Attention | Self-Attention | `transformer-self-attention-code-lab` | Bật tắt PE và Attention, X·Xᵀ so với Q, K, V | PE đứng một mình ít tác dụng, phải đi cùng Attention |
| 3. Multi-Head và Residual | Multi-Head Attention | `transformer-multi-head-code-lab` | 1, 2, 4, 8 head cùng số tham số; bỏ Residual | Nhiều head tốt hơn, mạng sâu bỏ Residual thì không học |
| 4. MLP và hàm kích hoạt | ngay sau Lab 3 | `transformer-activation-code-lab` | Không có, sigmoid, tanh, ReLU, GELU, SwiGLU | Không có phần phi tuyến thì không nhớ hết bảng cặp từ |
| 5. Encoder-Decoder | Training và Inference | `transformer-seq2seq-code-lab` | Ghép đủ hai nửa, rồi bỏ PE | Dịch đúng cả thứ tự từ |
| 6. Causal Mask | Masked Self-Attention | `transformer-mask-code-lab` | Bật tắt mask | Điểm lúc train đẹp nhưng dịch thật hỏng |
| 7. Normalization | Normalization | `transformer-normalization-code-lab` | Không norm, Post-LN, Pre-LN, RMSNorm ở nhiều learning rate | Pre-LN chịu được learning rate cao |
| 8. Tokenization | Tokenization | `transformer-tokenization-code-lab` | Tách theo từ, ký tự, BPE | Từ mới ghép từ mảnh quen: theo từ thành `<UNK>`, BPE vẫn dịch được |
| 9. Decoder-only và KV Cache | Decoder-only và hai bottleneck | `transformer-decoder-only-code-lab` | Bỏ Encoder, bật tắt KV cache | Vẫn dịch được; cache cho output y hệt, chạy nhanh hơn |
| 10. Vị trí và câu dài | Thiết kế bên trong block | `transformer-position-code-lab` | Learned, sin và cos, RoPE; MHA so với GQA | RoPE giữ được nhiều nhất khi câu dài hơn lúc train |

# Trang đầu của mỗi lab

Cùng một khung ngắn, theo `learning-lab-authoring.md`, có một câu ví dụ thật:

1. **Input** và **Output**: câu mẫu, kiểu dữ liệu, shape.
2. **Giữ nguyên** và **Thay đổi**: phần lấy từ lab trước, đúng một thứ được thay.
3. **Đo bằng gì**.
4. **Điều sẽ thấy**: 2 đến 4 ý, ở Phase 1 chỉ ghi chiều tăng giảm, chưa ghi số.

# Quyết định

1. Dữ liệu tự sinh thay vì dữ liệu dịch thật. Biết chắc mỗi loại lỗi do đâu, chạy được trên CPU, không cần tải về. Dữ liệu thật để cho một lab tổng kết sau.
2. Code gốc nằm ở `labs/transformer/` (`data.py`, `model.py`, `run.py`, `results.json`). Đoạn code trong bài lấy từ đây.
3. Mỗi số trong bài là trung bình 5 seed, kèm khoảng thấp nhất và cao nhất. Một test Node kiểm tra số trong MDX khớp `results.json`.
4. Khi so sánh, giữ gần bằng số tham số, số bước train và dữ liệu. Chỗ nào không giữ được thì ghi rõ.
5. Trang đầu của cả mười lab dùng chung một hình và một bảng trong `transformer/LabVisuals.tsx`, vẽ bằng `kit.tsx`. Biểu đồ kết quả dùng lại `Bars` và `Plot` của `kit.tsx`.
6. Thêm lab làm lệch số thứ tự trên thanh bài học. Cột "Node" ở slide "Tám nhánh nghiên cứu" đổi từ số 1.5.x sang tên bài. Tên file MDX cũ giữ nguyên.
7. Làm trên nhánh `feat/transformer-code-labs`, tách từ `feat/transformer-content-refinement` vì nhánh đó chưa merge. Commit cục bộ theo phase, không push.

# Phases

1. **Tạo 10 node với trang đầu.** MDX một trang, TOC, số đếm catalog, sửa cột ở 1.5.24, wiki. Dừng để bạn xem khung và nội dung.
2. **Code chung và số liệu.** Viết `labs/transformer/`, rồi chạy mọi thí nghiệm 5 seed. Báo kết quả nào khác bản chạy thử.
3. **Lab 1 đến 4**, dịch từng từ.
4. **Lab 5 đến 7**, dịch cả câu.
5. **Lab 8 đến 10**, phần nâng cao.
6. **Kiểm tra cuối**, wiki và log.

Mỗi lab hoàn chỉnh gồm trang đầu, trang viết component, trang chạy thí nghiệm, trang phân tích câu sai và kết luận.

# Verification

- `npm run verify`, `npx biome check .`, `npm run check:catalog-stats`.
- Mỗi lab được chép nguyên văn từ MDX ra một file, chạy từ môi trường trống trên CPU, trong vài phút.
- Số trong MDX khớp `results.json`.
- Ảnh chụp mọi trang lab trong ứng dụng thật.

# Out of scope

- Lab tổng kết trên dữ liệu dịch thật với GPU; lab cho MoE, LoRA, quantization, induction head. Có thể làm đợt sau trên cùng bài toán này.
- Chạy PyTorch trong trình duyệt. Lab chạy ở notebook như các Code Lab hiện có.
- Bản tiếng Anh, push, mở PR.

# Execution log

- 2026-12-25: Đọc hai Code Lab hiện có và chạy thử bài toán ngoài repo. Plan lưu ở trạng thái draft, chưa sửa file nào khác.
- 2026-12-25: Plan được duyệt. Tạo nhánh `feat/transformer-code-labs`, chạy thử nốt Lab 1, 8, 9, 10.
- 2026-12-25: Phase 1. Thêm 10 node, mỗi node một trang đầu, hình nằm ở `LabVisuals.tsx`. Cả mười lab dùng chung câu "la fille voit le chien et il la cherche" hoặc biến thể ngắn. Bản vẽ đầu đưa từ đã dịch vào Encoder ở Lab 5, 6 và tách KV Cache thành khối riêng ở Lab 9, đã sửa.
- 2026-12-25: Vì lab chen vào giữa các bài, cột cuối của slide "Tám nhánh nghiên cứu" đổi sang tên bài, và hai câu "node trước", "node sau" ở bài Masked Self-Attention và Thiết kế bên trong block được sửa.
- 2026-12-25: Kiểm tra Phase 1: `tsc`, `biome`, 195 test, build, `check:catalog-stats` đều đạt. Đã xem ảnh chụp trong ứng dụng thật của 10 trang lab và hai slide được sửa. Dừng để người dùng xem trước Phase 2.
