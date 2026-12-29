---
title: "Làm lại khóa LLM Mechanistic Interpretability cho người chỉ nhớ mang máng Transformer"
status: executing
created: 2026-12-28T02:00:00+07:00
updated: 2026-12-28
author: Claude Code
task: "Làm lại cả khóa để người đã học Transformer cơ bản đọc tuần tự mà không gặp từ mơ hồ hay bước nhảy. Được thêm trang, thêm bài, thêm hình và dùng subagent."
supersedes: [docs/plans/2026-12-26-llm-mechanistic-interpretability-course.md]
---

# Goal

Người đọc từng học Transformer, nhưng không nhớ hết và chưa hiểu sâu, đọc từ bài đầu tới bài cuối mà:

- không gặp từ nào chưa được giải thích,
- không phải tự đoán bước ở giữa,
- cuối mỗi bài tự trả lời được bài nói gì, vì sao cần, và nối với bài trước ra sao.

Khóa tăng từ 42 lên 60 bài. Số trang không giới hạn.

# Lineage

- Thay phần nội dung của [plan khóa Mechanistic Interpretability](2026-12-26-llm-mechanistic-interpretability-course.md). Các quyết định về mô hình, nguồn, lab và phạm vi an toàn của plan đó vẫn giữ.
- Giữ quy tắc màu và in đậm của [plan mỗi trang một điểm nhấn](2026-12-27-learning-slide-focus.md).

# Vì sao khó hiểu

Bốn subagent đóng vai người chỉ nhớ mang máng Transformer, đọc cả 42 bài theo thứ tự và ghi lại từng chỗ vướng. Các nguyên nhân lặp lại:

1. **Dùng kiến thức Transformer mà không nhắc lại.** Không trang nào tính trọn một attention head. Bên trong MLP chưa từng được vẽ, dù 4.7, chương 5 và chương 7 đều dựa vào nó.
2. **Dùng trước, dạy sau.** Bài 1.2 dùng residual stream, head và circuit trước khi bài 1.3 giới thiệu mô hình.
3. **"Hướng" chỉ được nói tên.** Chưa có hình và phép tính cho hướng, bóng, độ dài, vuông góc. Vì vậy không ai trả lời được câu "mọi thứ cộng chung vào 768 số thì đọc riêng một phần ra bằng cách nào".
4. **Hình không ghi vị trí.** Không rõ vector thuộc token nào, ở lớp nào, trước hay sau khối nào.
5. **Có kết quả, thiếu "vì sao".** Có trang đưa số lạ rồi dừng. Bài 4.1 mở đầu bằng một ví dụ ra kết quả ngược.
6. **Một từ nhiều nghĩa.** "Điểm" có bốn nghĩa, "trọng số" có hai, "đẩy" có hai. "Latent" và "feature" lẫn nhau.
7. **Khóa không có mạch chung.** Câu Oliver Window biến mất ở chương 6 đến 8. Tám câu hỏi nêu ở bài 1.1 không được trả lời ở cuối khóa.

# Decisions

## Cách viết một trang

1. Mỗi trang một ý. Cần thêm ý thì thêm trang, không thêm câu.
2. Từ mới chỉ xuất hiện sau khi người đọc đã thấy thứ nó gọi tên. Trang đó có một câu nói nghĩa bằng lời thường.
3. Phép tính nào cũng có một ví dụ số nhỏ làm được bằng tay, đặt trước công thức và trước số đo trên mô hình thật.
4. Hình có vector thì ghi rõ token nào, lớp nào, trước hay sau khối nào, mấy số.
5. Số đo luôn có mốc để biết là lớn hay nhỏ.
6. Kết quả lạ thì trang kế tiếp giải thích, hoặc nói thẳng là chưa ai giải thích được. Ví dụ đầu tiên của một phương pháp phải là trường hợp nó chạy đúng như mong đợi.
7. Dùng lại kiến thức cũ thì nhắc bằng một câu hoặc một hình nhỏ, không chỉ ghi "như bài 2.6".
8. Trang mở bài nói câu hỏi còn treo từ bài trước. Trang áp chót là bảng "Đã biết / Chưa biết".
9. Mỗi dòng tính toán trong code của lab đã có trên một slide trước đó.
10. Không có câu khẩu hiệu, không có trang cổ vũ.
11. Chữ ít, hình nói thay (người dùng yêu cầu 2026-12-28). Hình có tối đa một dòng chú thích. Bảng nào vẽ được thành hình thì vẽ, bảng còn lại giữ ô thật ngắn. Hai ý thì tách hai trang. Câu dẫn vẫn phải là câu đầy đủ, tự nhiên, đọc riêng cũng hiểu, một hoặc hai câu, khoảng 20 tới 35 từ. Lần rút xuống 18 từ bị người dùng nhận xét là "hơi ngắn khó hiểu".
12. Mở bài theo thứ tự của một thí nghiệm (người dùng yêu cầu 2026-12-28). Đặt bài toán, xem hiện tượng, chỉ ra điều lạ, kiểm, rồi mới kết luận. Mỗi bước một trang.
13. Hình nêu hai khả năng hoặc hai cách làm thì theo sau là mỗi khả năng một trang (người dùng yêu cầu 2026-12-28, hai lần). Dùng lại đúng hình đó, làm nổi một bên, làm mờ bên kia, và câu dẫn nói nếu khả năng đó đúng thì ta phải thấy gì.

Một ví dụ về cách tách trang, lấy từ chỗ vướng nặng nhất là bài residual stream. Hiện một trang nói "thông tin nằm lại trong kênh". Bản mới tách thành năm trang, dùng cùng một bộ số:

| Trang | Hình |
|---|---|
| Một khối ghi | Vector của "Window" là (0, 0, 0), head cộng thêm (2, 0, 0), nghĩa là "trước tôi là Oliver" |
| Khối khác cũng ghi | Cộng tiếp (0, 3, 1), vector thành (2, 3, 1) |
| Đọc riêng phần đầu | Tích vô hướng của (2, 3, 1) với (1, 0, 0) vẫn ra 2 |
| Khi nào bị lẫn | Phần ghi sau là (1, 3, 1) thì đọc ra 3, vì hai hướng không vuông góc |
| Xóa cũng là cộng | Cộng thêm (−2, 0, 0) thì đọc ra 0 |

## Từ dùng thống nhất

| Từ | Chỉ dùng với nghĩa |
|---|---|
| trọng số | số cố định sau khi train |
| activation | số tính lại cho mỗi câu, đọc xong thì bỏ |
| mức chú ý | số từ 0 đến 1 sau softmax. Không gọi là "trọng số attention" |
| điểm chú ý | số trước softmax |
| logit | điểm của một token trong từ điển, trước softmax cuối |
| latent | số do Sparse Autoencoder hoặc transcoder tính ra |
| feature | khái niệm mà ta tin là mô hình có dùng |
| đẩy | làm tăng logit của một token |
| cộng một hướng | thêm vector vào residual stream, tức là steering |
| tắt | thay output của một phần bằng 0 hoặc bằng trung bình, luôn nói rõ cách nào |
| token | đơn vị mô hình đọc. "Từ" chỉ dùng khi nói về ngôn ngữ |
| input, output, prompt | giữ tiếng Anh. Không viết "câu đưa vào", "đi vào", "đi ra", "đầu vào", "đầu ra" (người dùng yêu cầu 2026-12-28) |

Lớp luôn đếm từ 0, cả với Qwen. Trang nào không dùng GPT-2 small thì ghi tên mô hình ở cùng một góc hình.

## Ba thứ chạy suốt khóa

- **Câu Oliver Window.** Chương nào cũng quay lại câu này ít nhất một lần. Phép đo mới phải chạy thật.
- **Bản đồ GPT-2.** Mở mỗi chương, sáng phần đang xét. Bản đồ mới vẽ ba token, vì bản hiện tại chỉ có một token nên dễ hiểu nhầm.
- **Bảng dụng cụ.** Mỗi phương pháp thêm một hàng gồm kết luận được gì và chưa kết luận được gì. Bảng đủ nằm ở bài cuối.

## Đổi thứ tự chương 5 và 6

Probing và Steering lên trước, Superposition và Sparse Autoencoder xuống sau.

- Tìm một hướng khi đã có nhãn dễ hơn, nên học trước.
- Sparse Autoencoder khi đó đứng liền transcoder ở chương 7.
- Phần steering bằng latent chuyển sang cuối chương 6.

# Khung mới

**Mới** là bài chưa có. **Tách** là bài sinh ra từ một bài cũ. Bài còn lại được viết lại theo quy tắc trên.

## Chương 1. Mở hộp đen

| Bài | Nội dung | |
|---|---|---|
| 1.1 Vì sao cần mở mô hình | GPT-2 lấy cái tên từ câu, nhìn ngoài không biết bằng cách nào. Trọng số cố định, activation tính lại | |
| 1.2 GPT-2 đọc một câu như thế nào | 16 token, embedding và vị trí, 12 lớp, 50 257 logit, softmax, ghi kích thước từng chặng | Mới |
| 1.3 Bên trong một attention head | Một ví dụ số từ query, key, điểm, mask, softmax, value tới lúc cộng 12 head | Mới |
| 1.4 Bên trong khối MLP | 768 lên 3 072 rồi về 768, một neuron đọc gì và ghi gì | Mới |
| 1.5 Hướng và tích vô hướng | Vector là một điểm, bóng, độ dài, vuông góc, cộng hai phần rồi đọc riêng từng phần | Mới |
| 1.6 Residual stream | Ghi, đọc lại, lẫn, xóa. Trang "Activation lấy từ đâu" chuyển vào đây | |
| 1.7 Từ vector ra câu trả lời | Unembedding, logit, Layer Norm, chia công cho 25 phần | Tách |
| 1.8 Feature và circuit | Hai đơn vị mô tả mô hình, sau khi đã có đủ nền | |
| 1.9 Lab lấy activation từ GPT-2 | Hook một khối trước, rồi mọi khối | |

## Chương 2. Đọc attention head

| Bài | Nội dung | |
|---|---|---|
| 2.1 In-context learning | Thông tin nằm ở activation của token trước. Hiểu yêu cầu khác với chép lại | |
| 2.2 Mỗi head tìm một thứ | Đọc bảng chú ý, bốn kiểu nhìn, nhìn nhiều mà lấy về ít | |
| 2.3 Lab đo 144 head của GPT-2 | | |
| 2.4 Logit lens | | |
| 2.5 Lab logit lens | | |
| 2.6 QK circuit, head nhìn vào đâu | Đọc từ trọng số, nói rõ giả định | |
| 2.7 OV circuit, head mang gì về | | Tách |
| 2.8 Lab đọc head từ trọng số | | |

## Chương 3. Induction head

| Bài | Nội dung | |
|---|---|---|
| 3.1 Các head ghép với nhau | Query, key, value lấy ở token nào, ba kiểu ghép | |
| 3.2 Induction circuit | Theo bốn token bằng số từ đầu tới cuối | |
| 3.3 Bằng chứng về induction head | | |
| 3.4 Lab tìm induction circuit | Chỉ đọc trọng số | |
| 3.5 Lab induction head hình thành | | |

## Chương 4. Can thiệp nhân quả

| Bài | Nội dung | |
|---|---|---|
| 4.1 Quan sát chưa đủ | Mở bằng ví dụ tắt đúng như mong đợi, rồi mới tới bẫy khi điền số 0 | |
| 4.2 Lab tắt head | Chạy lại các số của 4.1 | Mới |
| 4.3 Activation Patching | Lưới lớp × token làm hình gốc | |
| 4.4 Lab Activation Patching | | |
| 4.5 Lab sửa ghi chú của head | Phần can thiệp của lab 3.4 cũ | Tách |
| 4.6 Circuit IOI, tìm ba nhóm head | Đi ngược từ câu trả lời, điền dần bản đồ | |
| 4.7 Circuit IOI, kiểm lại | Head dự phòng, head trừ điểm, 26 head giữ được bao nhiêu | Tách |
| 4.8 Lab circuit IOI | | |
| 4.9 Tìm circuit tự động | Đường nối và ACDC | |
| 4.10 Ước lượng bằng gradient | Attribution patching | Tách |
| 4.11 Lab attribution patching | Chấm 144 head bằng một lần tính gradient | Mới |
| 4.12 Sự kiện được lưu ở đâu | Cầu nối từ head sang MLP, có trang chốt nên tin gì | |

## Chương 5. Probing và Steering

| Bài | Nội dung | |
|---|---|---|
| 5.1 Probing | Từ nhiều token ra một vector, điểm và đường thẳng bằng số | |
| 5.2 Khái niệm là một hướng | Hiệu hai trung bình, cosine, xóa một hướng | |
| 5.3 Lab probe cảm xúc | | |
| 5.4 Steering | So với tắt và chép, độ mạnh so với độ dài residual stream | |
| 5.5 Lab steering cảm xúc | | |
| 5.6 Hướng từ chối | Chỉ lý thuyết, không có cách làm, lớp, vị trí hay code | |

## Chương 6. Superposition và Sparse Autoencoder

| Bài | Nội dung | |
|---|---|---|
| 6.1 Một neuron mang nhiều nghĩa | | |
| 6.2 Superposition | | |
| 6.3 Lab mô hình đồ chơi | | |
| 6.4 Sparse Autoencoder | Hai cách tách cùng một vector, vì sao chọn cách ít phần | |
| 6.5 Lab Sparse Autoencoder tí hon | Train trên mô hình đồ chơi của 6.3, nơi đã biết đáp án | Mới |
| 6.6 Lab đọc latent của GPT-2 | | |
| 6.7 Sparse Autoencoder làm mất gì | | |
| 6.8 Latent có đúng với tên không | Bật vì gì và đẩy gì là hai chuyện khác nhau | Tách |
| 6.9 Lab can thiệp vào latent | | Tách |

## Chương 7. Circuit tracing

| Bài | Nội dung | |
|---|---|---|
| 7.1 Transcoder | Mở bằng câu còn nợ, chương 2 đến 4 đọc attention, còn MLP thì sao | |
| 7.2 Dựng attribution graph | Nút, cạnh, số trên cạnh | |
| 7.3 Đọc và kiểm attribution graph | | Tách |
| 7.4 Hai bước suy luận | | |
| 7.5 Lên kế hoạch khi làm thơ | | |
| 7.6 Cộng 36 với 59 | | Tách |

## Chương 8. Ứng dụng và giới hạn

| Bài | Nội dung | |
|---|---|---|
| 8.1 Kiểm tra mục tiêu ẩn | | |
| 8.2 Khi cách đơn giản thắng | | |
| 8.3 Những câu hỏi còn mở | | |
| 8.4 Tự nghiên cứu một circuit | Quy trình từng bước, tách khỏi 8.3 | Tách |
| 8.5 Nhìn lại câu Oliver Window | Trả lời tám câu hỏi của bài 1.1, mỗi câu kèm mức chắc chắn | Mới |

# Lỗi nghi có, sẽ kiểm trước khi sửa

Do subagent nêu, tôi chưa kiểm. Danh sách đủ nằm trong ghi chú của từng chương.

- 2.6: "câu chỉ quyết định những token nào có mặt" sai từ lớp 1 trở đi.
- 1.3: "Window" lúc đầu chưa biết nó đứng sau "Oliver".
- 4.4: chữ và hình nói hai chiều chép khác nhau.
- 4.5: hình là phép chép, code là phép tắt. Phần bù lớn nhất đến từ head 10.7 thôi trừ điểm.
- 5.3: chữ nói không vuông góc, hình là bốn hướng cách nhau 90 độ.
- 5.5: phần phạt được vẽ như phép trừ lúc chạy.
- 6.1 và 6.3: mốc của mô hình ngẫu nhiên lấy số thấp nhất.
- 6.6: "không giảm thêm" trong khi số tăng từ 0.05 lên 0.22.
- 8.2: "60 bài" không khớp các tỉ lệ phần trăm đi kèm.

# Cách làm một chương

1. **Thiết kế.** Subagent viết mạch từng trang gồm câu dẫn, hình, số và nguồn. Tôi duyệt, đối chiếu với bảng từ và các chương khác.
2. **Đo.** Mọi số mới chạy thật trên máy này. Số từ paper đối chiếu lại với paper.
3. **Viết.** Slide, hình và lab. Chụp và xem từng trang.
4. **Đọc thử.** Một subagent mới, chưa thấy bản thiết kế, đọc tuần tự với vai người học. Sửa rồi đọc lại tới khi không còn chỗ nào khiến người đọc không hiểu hoặc phải dừng lại đoán.
5. **Đối chiếu.** Một subagent khác kiểm số liệu và nguồn.
6. **Kiểm tra và commit.** `tsc`, `biome`, toàn bộ test, `check:catalog-stats`, bản build.

Kết quả đọc thử, gồm số chỗ vướng trước và sau, được ghi vào Execution log.

# Phases

1. **Chương 1, rồi dừng để người dùng xem.** Đây là chương đặt nền và là mẫu cho phần còn lại. Dựng luôn bản đồ GPT-2 mới.
2. **Chương 2 và 3.**
3. **Chương 4.**
4. **Chương 5 và 6**, gồm cả việc đổi thứ tự.
5. **Chương 7 và 8.**
6. **Rà soát cả khóa.** Đọc thử liền mạch 60 bài, đồng bộ mục lục, số bài trong test, wiki, và bỏ code không còn dùng.

Trong lúc làm, mục lục luôn khớp với bài đang có, nên khóa dùng được sau mỗi phase. Commit theo phase trên nhánh `feat/llm-mechanistic-interpretability`. Chỉ push khi người dùng yêu cầu.

# Kỹ thuật

- Giữ `id` của bài cũ để link tới bài (`?lesson=<id>`) không hỏng. Bài mới có `id` mới. File `.vi.mdx` đổi số thứ tự theo khung mới.
- Dùng lại `kit.tsx` và `shared.tsx`. Hình mới cần lặp lại nhiều lần, như lưới lớp × token, thì đưa vào `shared.tsx` của khóa.
- Mỗi file hình giữ một chương, tách file khi quá dài.

# Out of scope

- Các bài của chương Transformer (1.5) ở khóa Deep Learning.
- Bản tiếng Anh của khóa.
- Code hoặc hướng dẫn gỡ khả năng từ chối.
- Lab cho chương 7, vì bộ transcoder quá lớn so với máy này.

# Execution log

- 2026-12-28: Đọc thử 42 bài bằng bốn subagent, viết plan. Chờ duyệt.
- 2026-12-28: Đã được duyệt. Bắt đầu phase 1.
- 2026-12-28: Phase 1 viết xong. Chương 1 từ 4 bài thành 9 bài, 122 trang (13, 13, 19, 12, 13, 13, 14, 13, 12). Hai bài dài hơn khung: 1.3 thêm trang đổi kết quả về 3 số bằng W_O, 1.5 thêm trang "Khi hướng không dài đúng 1".
  - Đọc thử: bản cũ có khoảng 10 chỗ chặn và 26 chỗ chậm. Người đọc thứ nhất của bản mới gặp 0 chặn, 12 chậm, 25 nhỏ. Sau khi sửa, một người đọc khác gặp 0 chặn, 9 chậm, 21 nhỏ, và 9 chỗ đó đã được sửa.
  - Kiểm số: đo lại độc lập trên GPT-2 small. Hai số làm tròn sai (2.76, 0.09), hàng đầu của bản đồ GPT-2 phải đoán "was", ví dụ ngược cho "circuit" thật ra là ví dụ ngược cho giả thuyết các mô hình học ra cùng một circuit. Tất cả đã sửa.
  - Quy ước mới dùng cho các chương sau: head tô xanh lá của attention, kể cả 4.11, phần thông tin được nhắc tới tô xanh dương. Chương 2 và 3 còn tô 4.11 màu cam, đổi ở phase 2.
  - Để ý ở phase 3: tắt riêng head 7.10 thì xác suất "Window" lại tăng lên 53.6%, tắt 4.11 thì 49.8% (đo khi kiểm số, đặt phần ghi ra về 0).
  - Chưa kiểm được: video "Neural Breakdown with AVB" ở trang nguồn 1.1 chỉ dựa vào link người dùng đưa.
  - Lần kiểm lại sau cùng: cả 9 chỗ chậm đã hết, không có chỗ chặn hay chậm mới, 5 chỗ nhỏ cuối đã sửa.
- 2026-12-28: Phase 2 được duyệt. Trong lúc làm, người dùng thêm bốn yêu cầu, đã ghi thành quy tắc 11 đến 13 và áp dụng cả cho bài 1.1.
  - Giữ input, output, prompt bằng tiếng Anh. Chữ trên trang ít hơn nhưng câu dẫn vẫn đủ ý.
  - Đi theo thứ tự bài toán, hiện tượng, điều lạ, phép kiểm, rồi mới kết luận.
  - Sau trang có hai khả năng là một trang riêng cho mỗi khả năng. Áp dụng ở 1.1 (hai nguồn của cái tên, hai cách ra cùng output) và 3.3 (hai cách hiểu).
- 2026-12-28: Phase 2 viết xong. Bài 1.1 làm lại thành 26 trang. Chương 2 có 8 bài, chương 3 có 5 bài. Bài mới: 2.7 "OV" tách từ 2.6, và lab 4.8 "Lab sửa ghi chú của head" (tách khỏi lab 3.4 vì cần kiến thức chương 4).
  - Mọi output trong sáu lab là output thật, chạy lại sau lần sửa code cuối.
  - Đọc thử lần một: ba người đọc, khoảng 16 chỗ vướng ở 1.1 và chương 2, 20 chỗ ở chương 3, thêm các chỗ ở lab. Đã sửa.
  - Đọc thử lần hai: hai người đọc mới, không có chỗ chặn. Có 27 chỗ vướng hoặc nhỏ, đã sửa 26. Giữ tiêu đề "Cái tên được lấy từ câu prompt input" vì người dùng chọn. Chưa đọc lại lần ba sau các chỗ sửa này.
  - Đối chiếu bài báo: sửa 7 chỗ nói quá hoặc gán sai nguồn (Olsson 2022, Marks 2025, Elhage 2021, Xiao 2023, Belrose 2023).
  - Đo lại bác bỏ một câu cũ: không phải cả năm head ghi chú đều nhìn từ đứng trước. Mức chú ý là 0.20, 0.48, 0.30, 0.53 và 0.99, chỉ 4.11 gần như chỉ nhìn chỗ đó.
  - Chưa giải thích được: vì sao với prompt tên Emma GPT-2 đoán "Bridge" dù 7.10 vẫn nhìn "Window" 0.90, và vì sao đổi riêng ghi chú của 4.11 lại làm "Window" tăng lên 56.3%.
  - Chưa kiểm được: các đồ thị riêng từng mô hình của Olsson 2022, và ai dùng cụm "induction circuit" đầu tiên.
- 2026-12-28: Phase 3 được duyệt ("Đồng ý, viết lại chương 4"). Viết lại chương 4 thành 12 bài, commit trên nhánh này, không push.
- 2026-12-28: Phase 3 viết xong. Chương 4 từ 8 bài thành 12 bài. Số trang lần lượt là 19, 10, 25, 13, 10, 23, 14, 12, 16, 15, 9, 27.
  - Bài mới: lab tắt head (4.2), kiểm lại circuit IOI (4.7), ước lượng bằng gradient (4.10) và lab của nó (4.11). Lab sửa ghi chú chuyển từ 4.8 thành 4.5. Bài 4.12 bắt đầu từ sự kiện đo trên GPT-2 small rồi mới tới GPT-2 XL và ROME.
  - Mọi output trong năm lab là output thật. `CausalVisuals.tsx` và `CircuitVisuals.tsx` đã xóa, thay bằng các file hình riêng cho từng cặp bài.
  - Đọc thử lần một: ba người đọc, khoảng 45 chỗ vướng. Ba chỗ sai ý và đã sửa: ví dụ cửa nhiều chìa không khớp số đo của induction head (đưa lại 0.20, lấy đi mất 0.24), tín hiệu ở IOI phải nói tên nào bị lặp chứ không chỉ là có tên lặp, và nhóm tìm tên lặp không tác động qua query.
  - Đọc thử lần hai: hai người đọc mới. 4.1, 4.7, 4.10 rõ, 4.3, 4.5, 4.6, 4.12 gần rõ. Đã sửa các chỗ còn lại, trừ hai chỗ nhỏ (chữ "Gates" sát mép ô ở 4.12, bản đồ GPT-2 ở 4.12 vẫn dùng câu Oliver). Chưa đọc lại lần ba sau các chỗ sửa này. Bốn lab 4.2, 4.4, 4.8, 4.11 và bài 4.9 không có trong lần đọc thứ hai.
  - Đo thêm: chép 3.0, 5.5, 6.9 vào riêng value của 8.6 làm hiệu logit từ 2.66 còn 1.40, vào query hay key thì gần như không đổi. Tắt năm induction head cho xác suất 2.5% nhưng mức khôi phục vẫn 0.83, vì xác suất chuyển sang "is" và "was" chứ không sang "Bridge". Khi chưa có gì để chép, head 5.5 ghi gần như cùng một vector (cosine từ 0.91).
  - Đối chiếu lại bài báo: Hase 2023 (chín lớp được thử, chỉ lớp 28 dưới 96%), Syed 2023 (AUC 0.904, 0.896, 0.976 so với ACDC 0.868, 0.849, 0.982), Meng 2022 (bảng 4). Câu "ACDC bỏ sót head kéo xuống" bị bỏ vì chưa hiện ở trang nào.
  - Chưa giải thích được: vì sao điền số 0 đẩy "Window" lên 97.5%, vì sao tắt riêng 0.9 lại hỏng nặng, vì sao "Window" thứ nhất có tác dụng lâu hơn chữ thứ hai, vì sao riêng MLP lớp 0 đã được 0.63.
- 2026-12-29: Phase 4 được duyệt ("Đồng ý, viết lại chương 5 và 6").
- 2026-12-29: Sửa bài 1.1 theo góp ý của người dùng, sau trang "144 attention head" phải thấy cụ thể ô xanh là gì. Thêm bốn trang (26 thành 30): bốn ma trận trọng số bên trong một head, vector "Oliver" qua ba ma trận thành query, key, value, việc chọn chữ bằng query và key, việc mang thông tin về. Trang "Một head nhìn vào Window" nằm giữa hai việc.
  - Số đo mới ở head 7.10, tại "Oliver" cuối: điểm chú ý của hai chữ "Window" là 4.14 và 5.74, các chữ khác từ 2.55 trở xuống. Phần head ghi ra, tính qua Layer Norm cuối, làm tăng điểm " Window" nhiều nhất (+1.02), rồi " windows" và " window" (+0.95), so với trung bình của mọi từ.
  - Người dùng không hình dung được "Oliver cuối" nằm ở đâu. Ba trang về head giờ vẽ cả prompt ở đầu hình và nối chữ đang đọc xuống vector của nó. Áp dụng cho các chương sau, hình có vector của một token thì phải thấy token đó trong prompt.
  - Người dùng nhầm hai từ "window" và "Window" của từ điển với hai chữ "Window" trong prompt. Tách thành trang riêng (31 trang). Bản đầu xếp sai thứ tự vì bỏ qua Layer Norm cuối, đã đo lại.
  - Người dùng hỏi trang này chỉ kiểm lại điều hiển nhiên phải không. Thêm ví dụ ngược (32 trang): head 11.10 cũng nhìn "Window" nhiều nhất (0.39) nhưng làm điểm " Window" giảm 1.32, hạng 50 256 trên 50 257.
  - Người dùng hỏi có lấy cả head kéo xuống không. Thêm trang cộng cả hai phía (33 trang): 90 head đẩy lên 17.90, 54 head kéo xuống 4.06, phần còn lại 2.14 (MLP 1.77), tổng 15.98, khớp điểm GPT-2 tính ra.
- 2026-12-29: Làm lại bài 1.3 theo góp ý "không có điểm neo nên khó follow". Mỗi trang cũ có một bố cục riêng, người đọc không biết đang ở bước nào. Bản mới dùng một bảng tính suốt bài (19 thành 21 trang). Hàng là token, cột là query, key, điểm, mức chú ý, value, mang về, chia theo hai việc của head ở bài 1.1. Mỗi trang điền thêm một cột, ô đang tính được khoanh và cách tính nằm ngay dưới bảng.
  - Trang mask và trang số thật của head 7.10 dùng lại đúng bảng đó. Bỏ ba bảng chữ và một bảng softmax, vì bảng tính đã nói thay.
  - Hình của bài 1.3 tách sang `HeadVisuals.tsx`, `BlockVisuals.tsx` chỉ còn bài 1.4.
  - Quy ước cho các bài tính tay sau này: một hình gốc giữ nguyên vị trí qua mọi trang, chỉ thay phần đang xét. Chưa có người đọc mới đọc thử bản này.
- 2026-12-29: Thêm hai trang vào bài 1.3 theo yêu cầu của người dùng (21 thành 23 trang), bỏ việc 1 thì sao và bỏ việc 2 thì sao, trên cùng bảng tính. Bỏ việc 1, mức chú ý chia đều 0.25 và vector mới thành (1.50, 0.50, 0). Bỏ việc 2, vector y như lúc đầu.
  - Đo trên GPT-2 small, câu prompt chung, cả 144 head. Chia đều mức chú ý cho các token được phép nhìn thì xác suất " Window" từ 48.5% còn 0.01%. Cho phần ghi của mọi head bằng 0 thì còn dưới 0.01%. Riêng head 7.10, chia đều còn 34.9%, cho bằng 0 lại lên 53.6%, chưa giải thích được nên không đưa vào bài.
- 2026-12-29: Làm lại bài 1.4 quanh một bảng cố định như bài 1.3 (12 thành 23 trang). Hàng là bốn neuron, cột có sẵn số là trọng số, ba cột tính ra, độ bật, phần ghi ra được điền dần. Neuron 2 và 3 đổi số để mỗi neuron có một thứ dễ gọi tên để tìm.
  - Trang mới: chữ "went" đến từ đâu, cùng bảng với token khác, bỏ việc 1, bỏ việc 2, bảng số thật ở lớp 10, MLP góp bao nhiêu cho "went".
  - Số đo mới tại chữ "Window" thứ hai (token 10). Neuron 10.345 nâng điểm " went" 0.69, 10.1186 nâng 0.21, 10.2478 hạ 0.61. Mọi khối Attention góp 7.92, mọi khối MLP góp 6.19, tổng 14.04 so với trung bình của mọi từ. Bỏ phần ghi của 12 khối MLP thì xác suất " went" từ 27.1% còn 0.0003%. Ở lớp 10 có 443 trên 3 072 neuron nhận số dương.
  - Chưa có người đọc mới đọc thử hai bài này.
- 2026-12-29: Bỏ dòng dịch prompt sang tiếng Việt ở trang mở đầu bài 1.1 theo yêu cầu của người dùng.
- 2026-12-29: Sửa đầu bài 1.1 theo người dùng (33 thành 34 trang). Bỏ vài câu ở trang 1 và 2, đổi câu về từ "Window", cho câu hỏi xuống dòng riêng, bỏ hình trang 3, tách ý "chỉ cần thấy Oliver" thành một trang riêng.
- 2026-12-29: Trang 5 bài 1.1 thêm lại prompt đầy đủ trên một hàng, làm mờ, và dấu "…" sau "Today Oliver".
- 2026-12-29: Tách trang "Khả năng thứ hai" (34 thành 35 trang). Trang thử mới gạch ngang hai câu đầu của prompt. Trang thử của trọng số bỏ câu dẫn theo người dùng.
- 2026-12-29: Thêm theo người dùng ở bài 1.1. Bỏ ghi chú ở trang "Trọng số không lưu cái tên này" và trang lặp lại hai lần, làm mờ chữ "Oliver" ở trang Cách B.
- 2026-12-29: Bỏ lưới ô prompt ở trang "Vì sao cần mở" của bài 1.1, giữ cái hũ mở.
- 2026-12-29: Tách trang "Hỏi thẳng mô hình" thành hai (35 thành 36 trang). Bỏ chữ "mở ra xem" dưới hũ và cho "mở nó ra xem" xuống dòng riêng.
- 2026-12-29: Người dùng chưa hiểu câu "giấu một mục tiêu riêng". Đọc lại Marks và cộng sự 2025 (arXiv 2503.10965), tách thành trang mục tiêu là gì (ví dụ sô-cô-la trong công thức nấu ăn, mô hình chối khi được hỏi) và trang ai tìm ra, ghi rõ "nhóm nghiên cứu" (36 thành 37 trang).
- 2026-12-29: Thêm trang chỉ có câu "Vậy mở bằng cách nào?" trước trang "Bên trong toàn là số" (37 thành 38 trang).
- 2026-12-29: Trang "Trọng số và activation" vẽ lại theo flow residual stream, bốn vector cột 768 số sau Embedding, lớp 0, lớp 7 và lớp 11, cùng chỉ lên chữ activation. Hình hai prompt vẫn dùng ở chương 2.
- 2026-12-29: Trang activation đặt các vector nằm giữa đường residual stream, các nhánh chỉ lên "activation" chuyển xuống dưới.
- 2026-12-29: Người dùng hỏi vector 768 số có bị chia cho các head không. Thêm trang sau trang query, key, value: nhân nguyên vector rồi mới cắt kết quả thành 12 phần 64 số (38 thành 39 trang).
