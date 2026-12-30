---
title: "Khóa mới: LLM Mechanistic Interpretability"
status: done
created: 2026-12-26T14:00:00+07:00
updated: 2026-12-27T23:30:00+07:00
author: Claude Code
task: "Tạo một khóa riêng về LLM Mechanistic Interpretability, phủ cả lĩnh vực, lấy video Circuit Tracing của Neural Breakdown with AVB làm khung."
supersedes: []
---

# Goal

Người học mở được một mô hình ngôn ngữ thật, chỉ ra phần nào làm việc gì, và kiểm chứng điều đó bằng can thiệp.
Khóa có 8 chương, 42 bài, trong đó 12 bài là lab.

# Lineage

Genesis plan, chưa có plan nào về chủ đề này.

Khóa dùng lại nhiều thứ từ [chuỗi lab của chương Transformer](2026-12-25-transformer-code-labs.md): bộ vẽ `transformer/kit.tsx`, hình neo kiến trúc, hình residual stream và định dạng trang lab.

# Decisions (locked)

Người dùng đã chọn:

1. **Khóa riêng**, ngang hàng với Continual Learning cho LLMs và LLM Unlearning.
2. **Khung sườn** là video [You need to learn LLM Mechanistic Interpretability right now (Circuit Tracing)](https://www.youtube.com/watch?v=l2oFyzqTtrI).
3. **Phạm vi** là cả lĩnh vực, không dừng ở nội dung video.

Đề xuất trong plan này, được chốt khi plan được duyệt:

4. **Lab chạy trên GPT-2 small** (12 lớp, mỗi lớp 12 head). Đây là mô hình của video và của các paper về circuit, và chạy được trên CPU. Mô hình thứ hai là Qwen2.5-0.5B-Instruct, dùng để xem kết quả có lặp lại ở mô hình mới hơn không.
5. **Câu ví dụ trong lab giữ tiếng Anh**, vì GPT-2 học chủ yếu từ văn bản tiếng Anh. Lời giảng và chú thích code là tiếng Việt, câu khó có nghĩa tiếng Việt đi kèm.
6. **Lab nằm xen trong chương**, theo định dạng của chương Transformer: hình neo, code ngắn, output nguyên văn, trang cuối là "Nhận xét". Không có bài quiz.
7. **Circuit tracing (chương 7) không có lab.** Bộ transcoder công khai cho Qwen3-0.6B nặng khoảng 52 GB, máy này có khoảng 7.8 GB RAM. Chương này dùng hình và số liệu của paper, có ghi nguồn.
8. **Bài về hướng từ chối (6.5) chỉ có lý thuyết.** Không đưa code gỡ khả năng từ chối của mô hình. Lab steering dùng cảm xúc tích cực và tiêu cực.
9. Bài `understanding-transformers` (1.5.49) và các bài residual của chương Transformer giữ nguyên. Khóa mới đi sâu hơn, không thay thế.

# Nguồn

| Nguồn | Dùng để |
|---|---|
| Video, 52 phút | Thứ tự các ý ở chương 1 đến 3 |
| [Repo learn-mech-interp](https://github.com/avbiswas/learn-mech-interp) (giấy phép MIT) | Đối chiếu cách đo và kết quả. Code trong bài tự viết |
| [Sách Inside the Black Box](https://mechinterp.neuralavb.com/) | Đối chiếu phạm vi chương 4 đến 8 |
| Paper gốc | Mọi năm, tên và số liệu trong bài |

Phụ đề video chưa tải được vì YouTube trả lỗi 429. Phần theo video hiện dựa vào mục lục thời gian, mô tả, code và số liệu trong repo của tác giả. Bài nào cần lời giảng thì ghi rõ là chưa đối chiếu.

46 paper dưới đây đã đối chiếu mã, tác giả đầu và năm với arXiv ngày 2026-12-26. Sáu bài trên transformer-circuits.pub mở được. Nội dung từng paper sẽ đọc khi viết bài tương ứng.

# Khung khóa học

Cột "Video" ghi mốc thời gian mà bài bám theo.

## Chương 1. Mở hộp đen

| Bài | Nội dung | Video | Nguồn chính |
|---|---|---|---|
| 1.1 Vì sao cần mở mô hình | Biết mô hình trả lời gì, chưa biết vì sao | 0:00 | 2404.14082, 2407.02646 |
| 1.2 Feature và circuit | Hai đơn vị để mô tả bên trong mô hình | 0:00 | 2407.02646 |
| 1.3 Residual stream là kênh chung | Mỗi khối đọc từ kênh và cộng thêm vào kênh | 7:41 | A Mathematical Framework (2021) |
| 1.4 Lab: lấy activation từ GPT-2 | Dùng hook lấy residual, attention và MLP của một câu | | GPT-2 small |

## Chương 2. Đọc attention head

| Bài | Nội dung | Video | Nguồn chính |
|---|---|---|---|
| 2.1 In-context learning | Mô hình học một tên bịa ngay trong câu, lần sau gặp nửa đầu thì đoán được nửa sau | 3:50 | In-context Learning and Induction Heads (2022) |
| 2.2 Mỗi head tìm một thứ | Head nhìn từ trước, head tìm từ trùng, head đỗ ở token đầu | 11:24, 18:50 | 2309.17453 |
| 2.3 Lab: đo 144 head của GPT-2 | Chấm điểm từng head theo ba kiểu trên | 18:50 | GPT-2 small |
| 2.4 Logit lens | Đọc dự đoán sau từng lớp | 24:03 | nostalgebraist (2020), 2303.08112 |
| 2.5 Lab: logit lens | Xem đáp án xuất hiện ở lớp nào | 24:03 | GPT-2 small, Qwen2.5 |
| 2.6 QK circuit và OV circuit | QK quyết định nhìn đâu, OV quyết định chép gì | 30:44 | A Mathematical Framework (2021) |
| 2.7 Lab: đọc head từ trọng số | Đoán việc của head từ trọng số, rồi chạy mô hình để kiểm | 30:44 | GPT-2 small, 2310.04625 |

## Chương 3. Induction head

| Bài | Nội dung | Video | Nguồn chính |
|---|---|---|---|
| 3.1 Các head ghép với nhau | Q-, K- và V-composition | 35:34 | A Mathematical Framework (2021) |
| 3.2 Induction circuit | Head nhớ từ đứng trước và head chép | 35:34 | In-context Learning and Induction Heads (2022) |
| 3.3 Bằng chứng về induction head | Induction head hình thành cùng lúc với in-context learning | 38:58 | In-context Learning and Induction Heads (2022) |
| 3.4 Lab: tìm induction circuit | Tìm, làm hỏng và nối lại circuit trong GPT-2 | 44:20 | GPT-2 small |
| 3.5 Lab: induction head hình thành | Train mô hình 1 lớp và 2 lớp, so quá trình học | 38:58 | Mô hình tự train |

## Chương 4. Can thiệp nhân quả

| Bài | Nội dung | Nguồn chính |
|---|---|---|
| 4.1 Quan sát chưa đủ | Ablation, tắt một phần rồi xem hỏng gì | 2309.16042 |
| 4.2 Activation Patching | Thay một activation bằng activation của câu khác | 2404.15255, 2309.16042 |
| 4.3 Lab: Activation Patching | Tìm lớp và vị trí mang câu trả lời | GPT-2 small |
| 4.4 Circuit IOI | Circuit chọn đúng tên người nhận | 2211.00593 |
| 4.5 Lab: circuit IOI | Tìm lại các head chính, tắt một head và xem head khác bù | GPT-2 small, 2307.15771 |
| 4.6 Tìm circuit tự động | ACDC và attribution patching | 2304.14997, 2310.10348 |
| 4.7 Sự kiện được lưu ở đâu | Causal tracing, MLP là bộ nhớ, và nơi lưu chưa chắc là nơi nên sửa | 2202.05262, 2012.14913, 2301.04213 |

## Chương 5. Superposition và Sparse Autoencoder

| Bài | Nội dung | Nguồn chính |
|---|---|---|
| 5.1 Một neuron mang nhiều nghĩa | Vì sao đọc từng neuron không đủ | 2305.01610 |
| 5.2 Superposition | Nhiều feature chung một không gian ít chiều | Toy Models of Superposition, 2209.10652 |
| 5.3 Lab: mô hình đồ chơi | Nén 5 feature vào 2 chiều, đổi độ thưa và quan sát | Mô hình tự train |
| 5.4 Sparse Autoencoder | Tách activation thành các feature thưa | 2309.08600, Towards Monosemanticity (2023) |
| 5.5 Đánh giá Sparse Autoencoder | TopK, JumpReLU và các thước đo | 2406.04093, 2407.14435, 2503.09532 |
| 5.6 Lab: đọc feature của GPT-2 | Dùng SAE có sẵn, đọc và tắt một feature | GPT-2 small |

## Chương 6. Probing và Steering

| Bài | Nội dung | Nguồn chính |
|---|---|---|
| 6.1 Probing | Đọc một khái niệm bằng một đường thẳng, có mẫu đối chứng | 1610.01644, 1909.03368 |
| 6.2 Khái niệm là một hướng | Cảm xúc, không gian, đúng sai, và trường hợp không phải một hướng | 2310.15154, 2310.02207, 2310.06824, 2405.14860 |
| 6.3 Lab: probe cảm xúc | So mô hình đã train với mô hình ngẫu nhiên | GPT-2 small |
| 6.4 Steering | Cộng một hướng vào residual stream để đổi câu trả lời | 2308.10248, 2312.06681, 2507.21509 |
| 6.5 Hướng từ chối | Kết quả của paper, và ý nghĩa với an toàn | 2406.11717, 2502.17420 |
| 6.6 Lab: steering cảm xúc | Đổi giọng câu sinh ra, xem khi nào câu bị hỏng | Qwen2.5-0.5B-Instruct |

## Chương 7. Circuit tracing

| Bài | Nội dung | Nguồn chính |
|---|---|---|
| 7.1 Transcoder | Thay MLP bằng phần đọc được | 2406.11944 |
| 7.2 Attribution graph | Vẽ đường đi từ input tới output | Circuit Tracing, phần phương pháp (2025) |
| 7.3 Hai bước suy luận | Dallas, Texas, Austin | On the Biology of a Large Language Model (2025) |
| 7.4 Lên kế hoạch và làm toán | Chọn vần trước khi viết câu, cộng hai số | On the Biology of a Large Language Model (2025) |

## Chương 8. Ứng dụng và giới hạn

| Bài | Nội dung | Nguồn chính |
|---|---|---|
| 8.1 Kiểm tra mục tiêu ẩn | Dùng interpretability để kiểm tra một mô hình | 2503.10965 |
| 8.2 Khi cách đơn giản thắng | Sparse Autoencoder so với các mốc đơn giản | 2501.17148, 2502.16681 |
| 8.3 Những câu hỏi còn mở | Vấn đề chưa giải và quy trình tự nghiên cứu một circuit | 2501.16496, 2404.14082 |

Các paper còn lại trong danh sách đã kiểm (2305.00586, 2301.05217, 2210.13382, 2309.00941, 2310.15213, 2410.21272, 2403.19647, 2408.05147, 2310.01405, 2301.04709) chỉ được trích khi bài cần thêm bằng chứng.

# Kết quả chạy thử

Chạy ngoài repo trên CPU của máy này, bằng GPT-2 small đã kiểm sha256. Các số này chỉ để chọn thí nghiệm, số trong bài sẽ chạy lại bằng code chính thức.

**Điểm của từng head**, đo trên 16 chuỗi, mỗi chuỗi là 50 token ngẫu nhiên lặp lại hai lần. Cả phép đo mất dưới 5 giây.

| Kiểu head | Head cao nhất (lớp.head) và điểm |
|---|---|
| Induction | 5.5 (0.92), 7.10 (0.91), 6.9 (0.91), 5.1 (0.90), 7.2 (0.85) |
| Nhìn từ đứng trước | 4.11 (0.99), kế tiếp là 3.7 (0.51) |
| Tìm từ trùng | 3.0 (0.68), 0.5 (0.65) |

Ở lần lặp thứ hai, mô hình đoán đúng 99.5% token. Ở lần đầu là 0%. Năm induction head và head 4.11 trùng với kết quả trong repo của tác giả video.

**Ví dụ "Harry Potter" cần đổi.** GPT-2 có thể đã nhớ cặp từ này từ lúc train, nên câu đó không tách được in-context learning. Bài 2.1 và 3.2 dùng tên bịa, giữ "Harry Potter" làm mẫu so sánh.

| Tên | Chưa nhắc tới | Nhắc một lần | Nhắc hai lần |
|---|---|---|---|
| Harry Potter | hạng 3 (4.2%) | hạng 2 (10.5%) | hạng 1 (53.3%) |
| Emma Lake | hạng 1 440 | hạng 5 (3.6%) | hạng 1 (44.0%) |
| Oliver Window | hạng 35 155 | hạng 2 261 | hạng 1 (30.0%) |

Hạng là thứ tự của từ thứ hai trong toàn bộ dự đoán của mô hình, sau câu "The next day," và tên gọi.

**Câu của circuit IOI** cho kết quả đúng. Với "When Mary and John went to the store, John gave a drink to", GPT-2 đoán "Mary" với xác suất 44.6%, "John" 6.0%.

**Chưa chạy thử** các lab về trọng số, patching, Sparse Autoencoder, probe, steering và mô hình tự train. Nếu lab nào không ra kết quả như dự kiến, bài sẽ ghi đúng kết quả đo được.

# Kỹ thuật

- Id khóa là `llm-mechanistic-interpretability`, tên hiển thị "LLM Mechanistic Interpretability".
- Nội dung ở `src/content/learning/llm-mechanistic-interpretability/`, mỗi bài một file `.vi.mdx`.
- Hình ở `src/components/learning/domains/llm-mechanistic-interpretability/`, mỗi chương một file, dùng lại `kit.tsx`. Không sao chép kit.
- Nối khóa vào `types.ts`, `index.ts`, `mdxComponents.ts`, `domainPresentation.ts` và `learningMdxRegistry.tsx`.
- Sau phase 1, danh mục có 19 khóa, 128 chương và 1081 bài. Các con số này trong `learningCatalog.test.ts` và `componentWiring.test.ts` được cập nhật theo.
- Script chạy lab để ở scratch, không đưa vào repo. Bài hiển thị code và output nguyên văn.

# Phases

## Phase 0. Lưu plan này

## Phase 1. Dựng khung khóa
Tạo mục lục đủ 42 bài ở trạng thái chưa có nội dung, nối vào ứng dụng, cập nhật test và wiki.

## Phase 2. Chương 1, rồi dừng để người dùng xem
Viết 4 bài đầu. Người dùng góp ý về độ dài, cách vẽ và cách trình bày lab trước khi làm tiếp.

## Phase 3. Chương 2 và 3
Phần bám sát video, 12 bài.

## Phase 4. Chương 4
7 bài.

## Phase 5. Chương 5 và 6
12 bài.

## Phase 6. Chương 7 và 8
7 bài.

## Phase 7. Rà soát
Đọc lại toàn khóa, bỏ code thừa, đồng bộ wiki.

Mỗi phase nội dung xong khi:

- Số trong bài khớp output đã chạy hoặc khớp paper, có ghi nguồn. Số minh họa ghi "chỉ để minh họa".
- Mỗi lab chạy lại từ đầu cho cùng kết quả.
- `tsc`, `biome`, toàn bộ test, `check:catalog-stats` và bản build đều qua.
- Đã chụp và xem từng trang mới.

Commit theo phase trên nhánh `feat/llm-mechanistic-interpretability`. Chỉ push khi người dùng yêu cầu.

# Out of scope

- Mô hình ngoài ngôn ngữ (ảnh, protein).
- Tự train Sparse Autoencoder hoặc transcoder cỡ lớn.
- Code gỡ khả năng từ chối.
- Widget tương tác chạy mô hình ngay trên web.
- Bản tiếng Anh của bài học.

# Execution log

- 2026-12-26: Tạo plan. Người dùng đã chọn khóa riêng, video làm khung và phạm vi cả lĩnh vực. Đã chạy thử GPT-2 small. Chờ duyệt.
- 2026-12-26: Người dùng duyệt plan ("Đồng ý"). Bắt đầu phase 1.
- 2026-12-26: Xong phase 1 và phase 2, chờ người dùng góp ý chương 1. Hai phase này gộp vào một commit vì các con số trong test chỉ khớp khi đã có bài.
  - Câu ví dụ đổi thành "My friend Oliver Window went to school. Then Oliver Window went home. Today Oliver". Ở câu cũ, "Oliver" đầu câu bị tách thành hai token. Câu mới đoán "Window" với xác suất 48.5%, còn khi chưa nhắc tới thì từ này đứng thứ 24 297.
  - Bảng so sánh với Qwen2.5-0.5B dùng ngưỡng 50% chú ý. GPT-2 có 3 head nhìn từ đứng trước và 5 induction head, Qwen2.5 có 8 và 12. Số chuỗi đo là 16 với GPT-2 và 4 với Qwen2.5.
  - Trong hình của bài 1.2, việc head 4.11 nối với head 7.10 chưa được chứng minh. Trang đó ghi rõ là để tới chương 3.
  - Lab 1.4 chạy hai lần cho output giống hệt nhau.
- 2026-12-26: Theo góp ý, trang "Bốn hướng giải thích một mô hình" (1.1) ghi rõ nguồn là Bereska và Gavves (2024), thêm ví dụ "Oliver Window" cho cả bốn hướng và nói hướng nào gặp lại ở chương sau.
- 2026-12-26: Người dùng gửi tài liệu tự viết về Sparse Autoencoder và circuit IOI, cho phép chọn lọc để bổ sung bài, và yêu cầu dùng subagent để thiết kế bài. Bốn subagent soạn bản thiết kế ngoài repo: rà soát chương 1, chương 2 và 3, chương 4, chương 5 và 6.
  - Đã chạy lại các thí nghiệm chính của tài liệu về IOI và Sparse Autoencoder lớp 7, các số đều khớp.
  - Không lấy ba kết luận. Shrinkage không phải nguyên nhân chính làm xác suất giảm từ 52.99% xuống 39.84%, vì bù lại độ co chỉ lên 43 đến 44%. Steering bằng latent #17676 có tác dụng ở câu gốc, nhưng ở 6 câu khác chỉ 2 câu nhắc tới khí hậu hoặc "warming". J++ Lens chưa được chứng minh là hơn Logit Lens ở các lớp đầu.
  - Chương 1 sửa theo bản rà soát. Bài 1.2 không còn nói câu trả lời "cần" head 4.11 và 7.10. Bài 1.3 mở bằng vấn đề, thêm trang mỗi token một kênh và trang điểm của một từ, sửa trang Layer Norm vì hình cũ vẽ nhầm chỗ. Hai trang về kích thước head và độ chật của residual stream chuyển sang chương 2 và chương 5. Lab 1.4 cộng 25 phần ra đúng điểm thật 15.98.
  - Đo trên câu "Oliver Window": thay cả 5 induction head bằng giá trị lấy từ câu không có tên lặp thì xác suất từ 48.5% còn khoảng 3%, 5 head ngẫu nhiên ở lớp 4 đến 8 vẫn giữ 44 đến 50%. Thay riêng một head thì gần như không đổi. Thay bằng 0 lại cho 98%, nên bài 4.1 phải nói rõ cách tắt.
- 2026-12-26: Người dùng yêu cầu làm tiếp chương 2 và 3. Xong phase 3 với 12 bài, 107 trang, trong đó có 5 lab.
  - Số bài và thứ tự giữ như plan. Direct logit attribution là một trang trong bài 2.4 và một trang trong lab 2.5, không tách bài riêng.
  - Có 5 head viết được ghi chú về từ đứng trước (1.0, 2.2, 3.3, 3.7, 4.11). Đổi riêng ghi chú của 4.11 thì GPT-2 vẫn đoán đúng 95%, đổi cả 5 head thì còn 34%. Dán ghi chú trễ một token thì mô hình chép trễ một token (84%). Vì vậy bài 3.2 và lab 3.4 nói rõ circuit do nhiều head cùng làm.
  - Lab 3.5 có thêm hai thí nghiệm so với plan là cắt từng đường query, key, value, và mô hình 1 lớp có sẵn key của token trước.
  - Bài 3.3 chỉ dùng số của Olsson và cộng sự (2022), đã đối chiếu với bài gốc. Trang mức độ chắc chắn giữ nguyên tự đánh giá của tác giả, bằng chứng cho mô hình lớn chỉ là quan sát.
  - Cả 5 lab đã chạy lại từ file trong repo, output khớp từng dòng.
- 2026-12-26: Người dùng gửi bài "Neural Networks Are Already Clean" của Cammarata (Goodfire, 15/10/2026) để đưa vào thảo luận. Bài cho rằng phần lớn neuron trông nhiều nghĩa là do công cụ, lời giải thích hoặc cách train, không phải do superposition theo nghĩa nhồi các thứ không liên quan vào một neuron. Người dùng đồng ý đưa vào như một ý kiến ngược lại, không thêm bài mới: 5.1 nêu các lý do khiến một neuron trông nhiều nghĩa, 5.2 có trang "Một ý kiến ngược lại" tách hai nghĩa của superposition, 5.5 nêu kết quả Sparse Autoencoder chủ yếu chép lại neuron có sẵn, chương 8 nêu lại như câu hỏi còn mở. Khi viết phải ghi rõ đây là giả thuyết làm việc, tác giả chắc khoảng 85%, và con số 90% neuron của Qwen3-32B là ước lượng sơ bộ phụ thuộc ngưỡng. Ví dụ ô tô ở bài 1.2 không bị ảnh hưởng.
- 2026-12-27: Xong phase 4 với 7 bài, 69 trang, trong đó có 2 lab.
  - Không thêm bài riêng về path patching, ý này là một trang trong bài 4.6. Bài 4.1 chuyển trọng tâm sang việc cách tắt quyết định kết luận.
  - Tắt cả 5 induction head bằng số 0 thì "Window" lên 97.5%, bằng output trung bình thì còn 2.5%. Chưa tìm ra vì sao số 0 lại đẩy lên, trang nguồn của bài 4.1 nói rõ điều này.
  - Lấy 30 lần chọn head ngẫu nhiên thay cho 6 lần, khoảng rộng ra thành 22 đến 63%. Kết luận về 5 induction head không đổi.
  - Lab 4.5 giữ 26 head được 78% hiệu logit, Wang và cộng sự (2022) báo 87%. Hai cách tắt khác nhau nên bài ghi là không so trực tiếp được. Lab chỉ có 4 khung câu và một seed.
  - Mọi số lấy từ paper đã được một subagent đối chiếu độc lập với bản arXiv. Hình hai vùng của bài 4.7 phác theo ảnh trong paper, ranh giới lớp đọc bằng mắt và có ghi trên trang.
  - Cả 2 lab đã chạy lại từ file trong repo, output khớp từng dòng.
- 2026-12-27: Người dùng yêu cầu làm tiếp chương 5 và 6. Xong phase 5 với 12 bài, 109 trang, trong đó có 4 lab.
  - Bài của Cammarata (2026) nằm ở một trang mỗi bài 5.1, 5.2 và 5.5. Kết quả 88% ở bài 5.5 đo trên mô hình ảnh ConvNeXt, trang đó ghi rõ là chưa phải mô hình ngôn ngữ.
  - Lab 5.3 có thêm trang vẽ ba cách xếp hướng đo được. Với dữ liệu bật 20%, 4 trong 5 lần chạy giữ 4 feature, một lần giữ 5, nên lab in cả danh sách.
  - Lab 5.6 thay residual bằng bản SAE dựng lại thì "Window" từ 48.5% còn 0.4%. Đối chứng cùng độ lệch theo hướng ngẫu nhiên cho 6 đến 56%.
  - Lab 6.3 chọn lớp 7 vì cao nhất trên chính tập test, nên bài chỉ nói "cao nhất", không gọi là lớp tốt nhất. Tập test có 400 câu, sai số khoảng 2 đến 3 điểm phần trăm.
  - Lab 6.6 chọn lớp 12 và hệ số −2 sau khi thử vài lớp, với bộ chủ đề trùng một phần với bộ dùng trong bài.
  - Bài 6.5 chỉ có lý thuyết, không có vị trí, công thức hay code để bỏ hướng từ chối.
  - Số lấy từ paper đã được một subagent đối chiếu độc lập. Các lỗi về phạm vi tìm được (cỡ mô hình, chiều can thiệp, đơn vị đo) đã sửa trước khi viết.
  - Cả 4 lab đã chạy lại từ file trong repo, output khớp từng dòng.
- 2026-12-27: Người dùng yêu cầu làm tiếp chương 7 và 8. Xong phase 6 với 7 bài lý thuyết, 70 trang.
  - Bài 8.2 thêm hai paper so với plan, Peng và cộng sự (2025) và Movva và cộng sự (2025), vì AxBench và Kantamneni không có bằng chứng cho việc SAE giúp tìm điều chưa biết.
  - Trang "Đúng trung bình, lệch từng câu" (8.3) dùng một phép đo mới bằng code của lab 4.5. Circuit 26 head giữ 78% hiệu logit khi tính gộp 32 câu, nhưng từng câu trải từ −129% đến 293%. Đã chạy lại và khớp.
  - Bài của Cammarata (2026) nằm ở trang nguồn của 7.2 và một trang của 8.3, ghi là quan điểm chưa có chứng minh.
  - Vài số không in trong paper mà đọc từ hình (28% ở 7.1, 0.98 ở 7.4, AUC 0.72 và 0.83 cùng độ mạnh theo ngôn ngữ ở 8.2). Các trang đó đều ghi rõ.
  - Một subagent đối chiếu độc lập 70 trang với paper, tìm ra 8 lỗi. Nặng nhất là mũi tên sai chỗ ở hình bài thơ, chữ "trung bình" dùng cho số tính gộp, và một thuật ngữ gán nhầm tác giả. Đã kiểm lại ở nguồn rồi sửa hết.
- 2026-12-27: Xong phase 7. Đọc lại chữ của cả 42 bài, 394 trang.
  - Rút gọn hai câu dẫn bị dài (4.5 và 4.6). Bỏ 6 `export` không ai dùng. Không có slide thừa, trùng hay thiếu, và tiêu đề trong mục lục khớp với từng bài.
  - Khóa đã đủ 42 bài nên Learning Home tự xếp vào nhóm hoàn thành. Danh sách mong đợi trong test đã cập nhật.
  - Các lab không đổi từ lần chạy lại ở phase 3 đến 5 nên không chạy lại. Nhánh chưa push.
- 2026-12-28: Người dùng hỏi activation lấy từ đâu và yêu cầu thêm một trang giải thích, có hình residual stream và con số 768. Thêm trang "Activation lấy từ đâu" vào bài 1.2, ngay trước "Feature là một hướng". Khóa giờ có 395 trang.
  - Các số trong hình đo trên GPT-2 small, ở chữ "Oliver" cuối câu ví dụ, tại ba điểm của lớp 0 (sau Embedding, sau Attention, sau MLP).
  - Câu dẫn của trang "Feature là một hướng" bỏ phần định nghĩa activation vì trang mới đã nói.
