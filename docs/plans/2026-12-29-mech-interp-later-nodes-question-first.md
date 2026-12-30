---
title: "Sửa các bài từ 1.4 trở đi theo cách trình bày của bài 1.2 và 1.3"
status: executing
created: 2026-12-29
updated: 2026-12-30
author: Claude Code
task: "Người dùng thấy bài 1.2 và 1.3 bản mới rất dễ hiểu và muốn sửa các node sau theo đúng cách đó."
supersedes: [docs/plans/2026-12-29-mech-interp-nodes-1-to-3-reflow.md]
---

# Goal

- Mỗi bài từ 1.4 trở đi mở bằng một câu hỏi do bài trước để lại, và trả lời được câu đó trong bài, bằng số thật khi đo được.
- Người học thấy đường đi trước khi tính, và biết mỗi kết quả có thể có nghĩa gì trước khi thấy kết quả.
- Bài sau không tính lại thứ bài trước đã tính.

# Lineage

- Tiếp nối [plan viết lại flow bài 1.1 đến 1.3](2026-12-29-mech-interp-nodes-1-to-3-reflow.md). Bài 1.1 đến 1.3 giữ nguyên, trừ trang cuối của 1.3 nếu câu nối sang 1.4 cần khớp lại.
- [Plan viết lại khóa](2026-12-28-mech-interp-clarity-rewrite.md) vẫn còn hiệu lực về quy tắc viết trang, và về việc viết lại, đổi chỗ chương 5 với 6 (đã duyệt, chưa làm). Việc đó giờ làm theo khuôn dưới đây.

# Khuôn của một bài

1. **Câu hỏi.** Nhắc điều đã biết, nêu điều còn thiếu. Câu hỏi phải cụ thể, có thể trả lời bằng một con số hoặc một cái tên.
2. **Đường đi.** Một hình có các bước đánh số. Chỗ đã biết ghi số thật, chỗ chưa biết ghi `??`.
3. **Trường hợp tốt nhất, trường hợp xấu nhất.** Mỗi trường hợp một trang, nói kết quả đó có nghĩa gì. Số ở đây là số minh họa và có ghi rõ.
4. **Tính từng bước** trên một hình neo.
5. **Đúng hình ở mục 2, đã điền số.**
6. **Trả lời.** Nói kết quả rơi vào trường hợp nào.
7. **Điều còn chưa biết**, cũng là câu hỏi mở đầu bài sau.

Bài không có phép đo thì bỏ mục 3, không bịa hai trường hợp cho đủ khuôn. Lab giữ mục 1, 2, 5, 6, mỗi ô code điền một chỗ `??`.

Các quy tắc cũ giữ nguyên: một ý mỗi trang, input và output viết tiếng Anh, vector của token phải thấy token đó trong prompt, gọi tên bảng rõ ràng, nhắc lại chỉ dùng một trang.

# Hiện trạng chương 1

| Bài | Vướng ở đâu |
|---|---|
| 1.4 | Mở bằng "không số nào có tên", không nối với ba quy tắc ở cuối 1.3. Trang 6 đến 8 lặp lại value, mang về, cộng vào của 1.3 |
| 1.5 | Hỏi "went" từ đâu ra ở trang 1, tới trang 18 mới trả lời. Không có đường đi, không có hai trường hợp. Trang 20, 21 lạc khỏi câu hỏi |
| 1.6 | Trừu tượng, không nối với tích vô hướng đã gặp ở query và key, ở neuron, ở unembedding |
| 1.7 | Hỏi lớp 4 gửi thông tin cho lớp 7 bằng cách nào nhưng chỉ trả lời bằng số minh họa |
| 1.8 | Dạy lại unembedding và phép tính 1.02 của 1.3. Câu hỏi "khối nào đẩy" chìm giữa các trang đó |
| 1.9 | Nhiều định nghĩa liền nhau. Circuit 4.11 và 7.10 tới giữa bài mới có |
| 1.10 | Không cho thấy ô code nào trả lời câu hỏi nào |

# Chuỗi câu hỏi của chương 1

| Bài | Câu hỏi mở đầu | Trả lời trong bài |
|---|---|---|
| 1.4 | Quy tắc chọn chữ của một head nằm ở đâu trong phép tính | Trong W_Q và W_K. Chỉ đổi W_Q thì head tí hon chuyển từ nhìn "Window" sang nhìn "went" |
| 1.5 | Head chỉ mang về thứ đã có ở chữ khác. Vậy "went" có do MLP thêm vào không, và bao nhiêu | MLP góp 6.2 trong 14.0 điểm |
| 1.6 | Tích vô hướng xuất hiện ở query với key, ở neuron, ở unembedding. Nó đo điều gì | Đo đi được bao xa theo một hướng. Phần head 7.10 ghi lệch gần vuông góc với hàng "Window" (cosine 0.13) mà vẫn gần nhất trong 50 257 hàng |
| 1.7 | Head 4.11 ghi vào vector của "Window" ở lớp 4. Tới lớp 7, sau nhiều khối khác cộng vào, phần đó còn không | Còn. Theo hướng 4.11 đã ghi, số đo không giảm mà tăng từ 42.4 lên 52.0 |
| 1.8 | Head 7.10 góp 1.02. Vậy khối nào góp nhiều nhất cho "Window" | Không khối nào làm một mình. Bốn khối Attention lớp 7, 9, 10, 11 góp 12.0 trong 15.5 |
| 1.9 | Biết khối nào góp bao nhiêu thì đã hiểu cách GPT-2 tìm ra "Window" chưa | Chưa. Còn phải biết vector chứa gì (feature) và các khối nối với nhau ra sao (circuit) |
| 1.10 | Tự lấy các số trên từ GPT-2 được không | Lab điền lại các ô `??` của 1.8 |

Số ở cột phải đã đo thử trên GPT-2 small ngày 2026-12-29 bằng `~/.cache/mi-course-scratch/mi/later.py`. Khi viết sẽ đo lại độc lập một lần nữa.

Hai chỗ phải nói đúng mức:

- **1.7.** Theo hướng của 4.11, vector đã có sẵn 34.2 trước lớp 4, và các token khác cũng có mức gần như vậy. Bài chỉ kết luận phần ghi không bị xóa. Head 7.10 có dùng nó hay không vẫn để chương 3 và 4.
- **1.8.** Đây là đóng góp trực tiếp. Khối ở lớp đầu góp gần 0 không có nghĩa là vô dụng.

# Trang của từng bài

## 1.4 Quy tắc của một head, 13 trang

1. Ba quy tắc của trang trước đều ra "Window". Quy tắc nằm ở đâu
2. Bảng thật của head 7.10, số nào cũng có nhưng không số nào có tên
3. Thay bằng ba số có tên
4. Đường đi trên bảng trống, ba bước, ô chưa tính ghi `??`
5. Query của "Oliver"
6. Key của "Window"
7. Khớp thì điểm cao, "Window" nhận 0.85
8. **Mới.** Đổi mỗi W_Q, query thành "tôi đang tìm một động từ"
9. **Mới.** Cùng bảng, mức chú ý chuyển sang "went". Trả lời câu hỏi đầu bài
10. Key để được tìm thấy, value để mang về. Gộp ba trang cũ thành một
11. Bỏ việc chọn, hoặc bỏ việc mang về, thì mất "Window". Gộp hai trang
12. Không nhìn được chữ đứng sau
13. Còn chưa biết quy tắc thật của 7.10 (bài 2.2), và "went" từ đâu ra. Nguồn gộp vào ghi chú hoặc một trang riêng nếu chật

## 1.5 Khối MLP, khoảng 20 trang

1. "went" không cần mang về từ chữ nào khác, vậy từ đâu ra
2. MLP đứng ở đâu
3. **Mới.** Đường đi: output là tổng, embedding −0.1, Attention 7.9, MLP `??`
4. **Mới.** Tốt nhất: MLP góp phần lớn, "went" chủ yếu do nó
5. **Mới.** Xấu nhất: MLP góp gần 0, chỉ cần đọc Attention là đủ
6. đến 14. Bảng bốn neuron như hiện nay, bỏ trang trùng
15. Bảng thật có 3 072 hàng, kèm GELU trong ghi chú
16. Bốn neuron thật ở lớp 10
17. **Đúng hình trang 3, đã điền 6.2.** Rơi vào giữa hai trường hợp
18. So với attention head
19. Còn chưa biết neuron tìm gì, và tích vô hướng đo điều gì
20. Nguồn

Bỏ trang "Bao nhiêu neuron bật" và "Trọng số nằm ở đâu nhiều nhất".

## 1.6 Hướng và tích vô hướng, khoảng 14 trang

1. **Mới.** Ba chỗ đã gặp tích vô hướng, đặt cạnh nhau. Nó đo điều gì
2. **Mới.** Đường đi: một vector, một hướng, số đo `??`
3. đến 7. Vector là một điểm, độ dài, hướng, quãng đường
8. Cùng hướng, ngược hướng, vuông góc. Đây là hai trường hợp và điểm giữa
9. đến 11. Cất hai số vào một vector, đọc lại, bị lẫn
12. **Mới.** Số thật: phần head 7.10 ghi và hàng "Window", độ dài 1.92 và 3.64, cosine 0.13, ra 0.92
13. **Mới.** 0.13 có nhỏ không. Phân nửa số hàng dưới 0, 99% dưới 0.05, "Window" cao nhất
14. Còn chưa biết: nhiều khối cùng ghi vào một vector thì có lẫn không

## 1.7 Residual stream, khoảng 13 trang

1. Head 4.11 ghi ở lớp 4, tới lớp 7 còn không
2. Phần cộng vào vẫn nằm trên residual stream
3. **Mới.** Đường đi: số đo sau head 4.11 là 42.4, trước lớp 7 là `??`
4. **Mới.** Tốt nhất: không khối nào xóa
5. **Mới.** Xấu nhất: có khối ghi ngược lại, còn gần 0
6. đến 9. Ghi, khối khác ghi thêm, bị lẫn, xóa cũng là cộng, bằng ba số
10. **Đúng hình trang 3, đã điền 52.0**, kèm từng lớp cộng bao nhiêu
11. Còn đó không có nghĩa là được dùng
12. Activation lấy từ đâu
13. Còn chưa biết khối nào góp nhiều nhất cho output

Trang "Vì sao khối nào cũng ghi 768 số" gộp vào trang 2.

## 1.8 Chia công cho từng khối, khoảng 14 trang

1. Head 7.10 góp 1.02. Còn 24 phần khác thì sao
2. Nhắc lại một trang: vector cuối, unembedding, logit, softmax
3. Đường đi: 25 phần, phần nào cũng `??`
4. **Mới.** Tốt nhất: một khối góp gần hết, chỉ cần mở khối đó
5. **Mới.** Xấu nhất: 25 phần góp đều nhau, không biết bắt đầu từ đâu
6. đến 8. Chia logit cho từng phần, Layer Norm, so với trung bình
9. **Đúng hình trang 3, đã điền số**
10. Bốn khối Attention góp 12.0 trong 15.5
11. Trong một khối có head đẩy lên và head kéo xuống
12. Đóng góp gián tiếp
13. Còn chưa biết vì sao chúng góp như vậy
14. Nguồn

Bỏ bốn trang dạy lại unembedding và phép tính 1.02.

## 1.9 Feature và circuit, khoảng 12 trang

1. Đã có danh sách khối. Vì sao vẫn chưa hiểu
2. **Mới.** Đường đi: 4.11, "Window", 7.10. Mũi tên đã đo ghi số (1.00, 0.96, +1.02), chỗ nối và nội dung vector ghi `??`
3. đến 6. Vector chứa gì: feature, mỗi số một feature, mỗi feature một hướng, đo một feature
7. đến 9. Nối ra sao: circuit, 4.11 ghi, 7.10 đọc
10. Đúng hình trang 2, chỗ nào đã có tên, chỗ nào vẫn là giả thuyết
11. Hai giả thuyết của ngành
12. Còn chưa biết, và nguồn

## 1.10 Lab, 12 trang

- Trang đầu dùng hình `??` của 1.8. Trang nhận xét cuối dùng hình đã điền.
- Sửa câu dẫn để mỗi ô nói đang điền chỗ nào. Code giữ nguyên nếu không cần đổi. Ô nào đổi thì chạy lại cả lab và so output.

# Các chương sau

Đầu mỗi phase, tôi đọc lại từng bài của chương đó và ghi bảng câu hỏi cùng danh sách trang vào plan này trước khi viết. Khuôn áp dụng như chương 1.

| Chương | Câu hỏi nối từ chương trước |
|---|---|
| 2 | 143 head kia tìm gì (quy tắc của head 7.10 đã trả lời ở 1.4, chương 2 chỉ nhắc lại) |
| 3 | Head 7.10 có thật sự đọc phần head 4.11 ghi không |
| 4 | Bỏ hoặc thay một khối thì output đổi bao nhiêu |
| 5 Probing và Steering, 6 Superposition và SAE | Hướng của một feature tìm bằng cách nào, và vì sao một neuron bật vì nhiều thứ |
| 7 và 8 | Nối các feature thành đường đi của cả câu trả lời được tới đâu, và khi nào kết quả đó sai |

# Phases

0. Commit phần 1.2, 1.3, 1.8 đang chờ trong thư mục làm việc.
1. **Chương 1, bài 1.4 đến 1.10, rồi dừng để người dùng xem.**
2. Chương 2 và 3.
3. Chương 4.
4. Chương 5 và 6, gồm cả việc đổi chỗ.
5. Chương 7 và 8.

Dừng để người dùng xem sau mỗi phase. Mỗi phase một commit trên `feat/llm-mechanistic-interpretability`, chỉ add file theo tên. Không push.

# Files (phase 1)

- `src/components/learning/domains/llm-mechanistic-interpretability/`: `HeadVisuals.tsx` (1.4), `BlockVisuals.tsx` (1.5), `RulerVisuals.tsx` (1.6), `StreamVisuals.tsx` (1.7), `StreamMap.tsx`, `ReadingVisuals.tsx`, `FoundationsVisuals.tsx`, `LabVisuals.tsx`, `shared.tsx`.
- Hình đường đi và hình hai trường hợp của 1.3 được tách phần dùng chung nếu bài khác cần đúng dạng đó.
- `src/content/learning/llm-mechanistic-interpretability/1.4` đến `1.10`, `wiki/log.md`, plan này.
- Không đụng tới `src/content/learning/deep-learning/0.1-why-deep-learning.vi.mdx`.
- Slide và hình không còn bài nào dùng thì xóa.

# Verification

- Đo lại mọi số mới bằng một script viết riêng, so với số đã ghi.
- Kiểm trong từng bài: câu hỏi ở trang đầu có trang trả lời, hình đã điền trùng khung với hình `??`, không trang nào nói "chưa biết" về thứ đã tính.
- Biome, `tsc`, `npm test`, `vite build`.
- Chụp mọi trang ở 1280×900: không tràn chữ, không cuộn, mũi tên không đâm vào ô.
- Một người đọc mới (subagent) đọc 1.2 đến 1.10 liền mạch và chỉ ra chỗ vướng.

# Out of scope

- Bài 1.1 đến 1.3, ngoài câu nối.
- Bản tiếng Anh.
- Thêm mô hình mới hoặc lab mới.

# Execution log

- 2026-12-29: Đọc lại 1.4 đến 1.10, đo thử số cho 1.6, 1.7, 1.8. Viết plan, chờ duyệt.
- 2026-12-29: Người dùng duyệt plan ("ok"). Bắt đầu phase 0 và phase 1.
- 2026-12-29: Phase 0 xong, commit `e5651abf`. Phase 1 viết xong 1.4 đến 1.10 theo bảng trang ở trên.
- 2026-12-29: Người dùng thấy 1.4 vẫn rất khó hiểu và yêu cầu dùng subagent thiết kế lại. Nguyên nhân tìm ra: hết 1.3 người học hỏi head 7.10 theo quy tắc nào, còn 1.4 lại trả lời quy tắc nằm ở ma trận nào, bằng một head tí hon mà quy tắc do bài gài sẵn. Phần 1.4 trong plan này được thay như sau.
  - Câu hỏi: trong ba quy tắc (chữ ngay sau "Oliver", một cái họ, tên một đồ vật), head 7.10 theo quy tắc nào. Toàn bộ dùng số đo thật, bỏ head tí hon.
  - Hình neo: prompt xếp ba dòng thẳng cột, dưới mỗi cột là mức chú ý.
  - 14 trang: ba quy tắc cùng ra "Window"; prompt "Oliver showed Emma Smith a table" tách được ba quy tắc; hình `??`; trường hợp tốt nhất; trường hợp xấu nhất; kết quả ("showed" 0.79, "Smith" 0.01, "table" 0.00); trở lại "Window"; đổi chữ cuối thành "Emma"; hai trường hợp; kết quả ("Smith" 0.96); bảng gom ba lần đo; đã biết và chưa biết; nguồn.
  - Số đo bằng hai script viết riêng, khớp nhau. 100 prompt ngẫu nhiên: chữ ngay sau tên được nhìn nhiều hơn họ và đồ vật ở 98 prompt.
  - Người dùng xem bản đầu: trang 1 đến 6 dễ hiểu, từ trang 7 thì không. Phần sau viết lại theo nhịp của trang 1 đến 6, bỏ cụm "chữ sau chữ đang đọc", trang 100 prompt và bảng query, key.
  - Head tí hon chuyển sang `ToyHead.tsx` vì 1.5 và chương 2 còn dùng. 1.5 tự giới thiệu vector ba số. Lời giải thích vì sao không nhìn được token đứng sau chuyển sang 2.2.
- 2026-12-29: Một người đọc mới đọc 1.2 đến 1.10. Đã sửa các chỗ nói quá số đo ở 1.5, 1.7, 1.8, 1.9 và chú thích hai con số không khớp giữa 1.3 và 1.6. Chưa sửa: phần tính query, key, softmax lặp giữa 1.2 và 1.3 (ngoài phạm vi), "Activation" ở 1.7 trang 3.
- 2026-12-29: Người dùng hỏi "went" có gì đặc biệt mà phải đặt câu hỏi. "went" đã có sẵn trong prompt nên câu hỏi không có lý do. Đo lại các chỗ khác của cùng prompt và người dùng duyệt ("ok") đổi sang chữ "to": GPT-2 mới đọc "My friend Oliver Window went", "to" chưa xuất hiện mà được đoán với 45.1%.
  - 1.4 trang 13 kết thúc bằng câu hỏi chữ "to" từ đâu ra. 1.5 đổi câu hỏi, hình đường đi, hai trường hợp, ví dụ tính tay (Oliver, went, to), bốn neuron thật (lớp 11: 2172, 611, 1, 553), và thêm một trang so "to" với "Window". 1.5 giờ có 22 trang. 1.6 trang 1 dùng neuron 2172 thay neuron 345.
  - Số đo: embedding −0.07, Attention 1.31, MLP 10.73, tổng 11.97, hằng số 6.25. Bỏ phần ghi của 12 khối MLP thì xác suất "to" còn dưới 0.001%.
- 2026-12-29: Người dùng thấy 1.5 trang 1 có hai khối mà các trang sau chỉ nói MLP. Thêm trang 2 nói rõ Attention đã mở ở 1.2 đến 1.4 còn MLP thì chưa, và nói cả hai bên đều được đo. 1.5 có 23 trang.
- 2026-12-29: Người dùng không hiểu 1.5 từ trang 7, chỗ bài rời số thật sang ví dụ tự đặt (vector ba số, bảng bốn neuron). Bỏ ví dụ đó, mở một neuron thật, số 2287 của lớp 10.
  - Trang 7 đến 13: một khối MLP có 3 072 neuron; hình bốn bước của neuron 2287 còn `??`; trường hợp bật; trường hợp tắt; đọc ra 3.72; ghi 3.72 lần vector để ghi; thêm 0.34 điểm cho "to".
  - Trang 14 đến 17: chỉ đổi chữ cuối. Hai trường hợp rồi kết quả: "went" 3.72, "walked" 2.51, "flew" 2.15, còn "ate", "slept", "table" đều tắt. Thử 10 động từ di chuyển thì 9 chữ làm nó bật ("returned" thì không), 18 chữ khác đều tắt.
  - Trang 18: người dùng hỏi "Neuron bật ở đây là có trọng số lớn?". Đặt "went" (đọc ra 3.72) cạnh "ate" (−1.45) với cùng hàng để đọc, để thấy trọng số không đổi còn độ bật đổi. Trang 7 nói rõ thế nào là bật.
  - Trang 19, 20: neuron khác cùng lớp, rồi cộng 12 khối MLP ra 10.73. 1.5 có 26 trang.
  - Số đo bằng hai script viết riêng, khớp nhau. 1.6 trang 1 dùng neuron 2287 thay neuron 2172. Bỏ các ô vẽ chỉ bảng cũ dùng trong `ToyHead.tsx`.
- 2026-12-29: Người dùng thấy 1.5 vẫn chưa rõ vì không biết MLP được lưu dưới dạng gì. Thêm ba trang sau trang 7, vẽ theo kiểu bảng unembedding ở bài 1.3.
  - Trang 8: một khối MLP lưu hai ma trận, để đọc và để ghi, mỗi ma trận 3 072 hàng × 768 cột. Trang 9: một neuron là một hàng lấy ra từ mỗi ma trận. Trang 10: nhân vector của "went" với cả ma trận, mỗi hàng ra một số, riêng hàng 2287 còn `??`.
  - Số thật của lớp 10. Trong file của GPT-2 ma trận để đọc có shape 768 × 3 072 nên mỗi neuron là một cột; bài vẽ xoay lại và ghi chú. 1.5 có 29 trang, các trang sau lùi ba số.
- 2026-12-29: Người dùng hỏi shape có phải 1 × 768, 768 × 3 072 rồi về 768 không, và đồng ý ("Có") thêm một trang vẽ đường shape. Thêm trang 11 vào 1.5, vẽ đúng tỉ lệ, tô neuron 2287 là một cột ở ma trận để đọc và một hàng ở ma trận để ghi. 1.5 có 30 trang.
- 2026-12-29: Người dùng muốn đưa trang shape lên trước và dùng làm hình neo cho các trang 8, 9, 10. Trang 8 giờ là cả đường 768, 3 072, 768 vẽ thành một dải ngang. Trang 9 (hai ma trận), 10 (neuron 2287 nằm ở đâu), 11 (mỗi neuron ra một số) giữ dải đó ở trên và tô sáng phần đang nói.
  - Ma trận để đọc vẽ đúng chiều 768 × 3 072 trong file, không xoay nữa, nên mỗi neuron là một cột. "Hàng để đọc" đổi thành "vector để đọc" ở 1.5, 1.6 và chương 4 cho khớp. 1.5 vẫn 30 trang.
- 2026-12-29: Người dùng không hiểu ý của cả bài 1.6 và yêu cầu thiết kế lại, viết lại lời. Nguyên nhân: bài mở bằng ba phép nhân không gắn với câu hỏi nào, rồi đi qua điểm, độ dài, hướng, cất hai số, cosine, mà không trả lời điều gì người học đang thắc mắc. Phần 1.6 trong plan này được thay như sau.
  - Câu hỏi 1: cùng neuron 2287 và cùng vector để đọc, sao "went" ra 3.72 còn "ate" ra −1.45. Câu hỏi 2: "went" vừa là di chuyển vừa là quá khứ, hai thông tin chung một vector thì sao không lẫn.
  - 15 trang: (1) hai kết quả của một neuron; (2) cách trả lời; (3) vector hai số là một mũi tên; (4) vector để đọc cũng là một mũi tên; (5) "went" đi 2.6 theo hướng đó; (6) "ate" đi ngược, −2.0; (7) "table" vuông góc, ra 0; (8) số thật của 5 chữ trên hướng của neuron 2287; (9) neuron 653 đọc thì quá khứ từ cùng vector; (10) trường hợp hai hướng vuông góc; (11) trường hợp hai hướng gần trùng nhau; (12) góc đo được 88.6 độ; (13) bản đồ thật 9 chữ theo hai hướng; (14) attention head cũng đo như vậy; (15) đã biết và chưa biết, dẫn sang 1.7 bằng head 4.11.
  - Hình neo là một mặt phẳng, giữ nguyên chỗ từ trang 3 đến 7 và 10 đến 12. Bỏ độ dài, cosine, định lý Pythagoras, cất hai số rồi đọc lại; chương sau không dùng cosine, còn chuyện lẫn thì 1.7 và chương 5 dạy kỹ.
  - Số đo bằng hai script. Neuron 653 (lớp 10): 18 trong 20 cặp động từ ra số dương ở dạng quá khứ và số âm ở dạng hiện tại, ngoại lệ là "run" và "helped".
  - Tên bài đổi thành "Đọc thông tin trong một vector" (Reading What a Vector Holds).
  - Trang cuối của 1.5 đổi thành câu hỏi mở đầu 1.6: vector của "went" có gì mà vector của "ate" không có.
- 2026-12-30: Người dùng thấy bản "mũi tên trên mặt phẳng" của 1.6 vẫn không đẹp và lời vẫn khó hiểu, và yêu cầu nhờ agent. Một người đọc mới chỉ ra ba nguyên nhân: ý mới (một vector chứa hai thông tin) tới trang 9 mới xuất hiện; không có hình neo giữ nguyên chỗ; cụm "chữ đi được bao xa" không tự nhiên và số tự đặt lại trái với số thật. Hai agent làm hai bản thiết kế độc lập, chọn bản cây thước, ghép thêm phép nhân từng cặp số thật của bản kia.
  - Ý chính: vector để đọc của một neuron là một cây thước, mỗi chữ nằm ở vạch bằng số neuron đọc ra. Thước 2287 đứng nguyên một chỗ từ trang 2 đến 9.
  - 15 trang: (1) hai kết quả; (2) nhân từng cặp số thật, "went" nằm ở vạch 3.72; (3) "ate" nằm ở −1.45; (4) tám chữ thật, có điểm gì chung `??`; (5) thước 2287 đo sự di chuyển; (6) thước 653 đo quá khứ; (7) một vector hai thông tin; (8) "went" thành "go"; (9) "went" thành "ate"; (10) góc giữa hai hướng `??`; (11) vuông góc, ví dụ đo chiều cao em bé; (12) nghiêng về phía sàn thì lẫn; (13) đo được 88.6 độ; (14) ba phép đo ở các bài trước; (15) câu hỏi cho 1.7.
  - Bỏ mặt phẳng tọa độ, mọi số tự đặt và bảng "Đã biết, chưa biết". Vẫn dạy "hướng", "vuông góc", "tích vô hướng" vì 1.7, chương 3 và 5 dùng lại.
  - Số mới: ba số đầu của vector "ate" là −0.21, 0.04, −0.10, tích từng cặp 0.00, −0.02, 0.02. "Khoảng 2 bước" là 100 × cos 88.62° = 2.4, tính từ góc chứ không đo riêng.
  - `VectorVisuals.tsx` tách thành `RulerVisuals.tsx` (1.6) và `StreamVisuals.tsx` (1.7, giữ nguyên nội dung).
  - Một người đọc mới đọc bản dựng xong: trang 1 đến 9 rất dễ theo, trang 10 bị khựng vì cây thước bỗng có hướng và góc. Đã viết lại trang 10 (vector để đọc chỉ về một hướng, cây thước nằm dọc theo hướng đó, thêm mũi tên), và sửa trang 2, 5, 8, 9, 12, 13, 14 theo góp ý.
- 2026-12-30: Người dùng đọc chương 3, rồi đọc một đoạn giải thích ngắn về induction head và thấy đoạn đó dễ hiểu hơn bài. Họ yêu cầu dùng agent làm lại chương 3, nên chương 3 được làm trước chương 2. Đoạn đó dễ hơn vì mỗi câu là một head làm một việc trên một chữ gọi được tên, và bốn số 0.92, 0.15, 0.88, 0.09 được giải thích bằng cơ chế. Bài cũ mở bằng ba kiểu ghép trừu tượng, tên "induction head" tới trang 24 của chương mới có. Hai agent thiết kế độc lập, bản dưới đây ghép cả hai.
  - Bài 3.1 và 3.2 đổi chỗ, giữ id. Hình neo cả chương: prompt "river green phone table seven moon phone", dưới mỗi chữ có hai ô "đây là" và "đứng sau" (ghi chú).
  - **3.1 `mi-induction-circuit`, Cách một induction head làm việc, 17 trang.** Câu hỏi "Window" còn `??`; tên và mẫu A B … A; chuỗi vô nghĩa; "table" chưa biết đứng sau chữ nào; bước 1 ghi chú; chữ nào cũng có ghi chú; bước 2 query; bước 2 khớp 0.64; bước 3 value; đổi chữ cuối; điền `??` ở câu Oliver; vì sao cần hai lớp; mô hình một lớp thì sao; 0.15 và đưa sẵn ghi chú; 0.88 và cắt đường vào key; 0.09; nguồn. Mỗi số được hỏi trước ở trang liền trước.
  - **3.2 `mi-head-composition`, Ba cách hai head ghép với nhau, 14 trang.** Cắt query, cắt value `??`; mỗi đường cần biết gì; vẫn 0.91; K-, Q-, V-composition trên hình neo; ba cách cạnh nhau; đọc ghi chú thật bằng head 7.10; bảng 6 × 6; 1.4 và 6.7 điểm; ghi chú góp 3.8; năm head ghi, năm head tìm; còn mô hình lớn; nguồn.
  - **3.3 `mi-induction-evidence`, Induction head quan trọng tới đâu, 13 trang.** Mô hình tí hon giỏi lên đột ngột; cách đo; đoạn nhảy ở mô hình lớn; mô hình một lớp; hai cách hiểu, mỗi cách một dự đoán; đưa sẵn ghi chú; tắt head; chữ gần nghĩa; hai ngôn ngữ; cùng loại; đã biết và chưa biết; nguồn.
  - Lab 3.4, 3.5: code và output giữ nguyên, đổi trang đầu, trang cuối, hình neo và số bài.
  - Bỏ "độ ghép", vector vị trí, vector hai ngăn bằng số 0 và 1. `InductionVisuals.tsx` giữ bài 3.1, bài 3.3 sang `EvidenceVisuals.tsx`, hình neo ở `NoteRow.tsx`.
  - Số mới đo trên GPT-2 small bằng hai script viết riêng, khớp nhau: chuỗi vô nghĩa với bốn chữ cuối, bảng 6 × 6, thay "table" bằng năm chữ khác.
  - Một người đọc mới đọc 44 trang lý thuyết đã dựng. Ngữ cảnh của họ có sẵn đoạn giải thích của người dùng, nên phần họ kể lại cơ chế không phải bằng chứng sạch. Đã sửa theo góp ý: 3.1 trang 1, 10, 12, 14; 3.2 trang 1, 2, 4, 5, 6, 8, 9, 10, 11, 12; 3.3 trang 2, 3, 4, 6, 7, 8, 11, 12. Chưa giải thích vì sao 0.09 thấp hơn 0.15, vì chưa đo.
- 2026-12-30: Người dùng hỏi về causal tracing: "Nếu hồi phục được nghĩa là MLP tại lớp đó truy xuất fact?" và đồng ý làm lại bài 4.12 với subagent. Bài cũ tới trang 11 mới có causal tracing, đổi mô hình giữa chừng, dùng hai thước đo, và chỉ có một trang nói rằng hồi phục được chưa chứng tỏ khối nào tra ra. Hai agent thiết kế độc lập, bản dưới đây ghép cả hai. Phần còn lại của chương 4 chưa làm.
  - Tách thành hai bài. **4.12 `mi-factual-recall`, Causal tracing, 17 trang.** Một prompt, một cách làm hỏng (nhiễu), một thước đo (xác suất "Apple"). Hình neo: lưới 6 token × 12 lớp, cột "Apple" bên phải, dải MLP ở "Jobs" bên dưới. Trang: "Apple" hiện ra ở đâu `??`; cộng nhiễu; trọng số vẫn nguyên; trả một vector `??`; cả 72 ô; trong vector có gì; hai khả năng; hồi phục khi chưa MLP nào chạy; chặn MLP `??`; mỗi khả năng cho số nào; 16.9%; chặn Attention 49.2%; trả trước lớp 5; cho MLP chạy thêm từng lớp; điền dấu hỏi; cách đọc một ô đậm; nguồn.
  - **4.13 `mi-mlp-lookup` (mới), MLP như một bảng tra, 15 trang.** Sáu sự kiện; GPT-2 XL; neuron, bảng tra, key; ROME; Hase; hai cách làm hỏng; công cụ của chương; đã biết và chưa biết; nguồn. Phần lớn lấy từ nửa sau của bài cũ.
  - Phép thử chặn MLP là của Meng và cộng sự (2022, hình 3), đã đối chiếu PDF.
  - Số mới trên GPT-2 small, hai script viết riêng, khớp nhau. Bản đầu của một script có lỗi (biến lớp bị vòng lặp ghi đè) nên cho số chặn MLP và chặn Attention sai; so hai script thì phát hiện, sửa rồi mới dùng.
  - Bản dựng đầu chặn MLP như Meng (giữ phần ghi lúc có nhiễu), ra 0.2% và kết luận "vector trước lớp 2 mới mang cái tên". Một người đọc mới nêu rằng phần ghi hỏng có thể tự gây hại. Đo lại với mức trung bình của tám tên khác thì còn 16.9%, và chặn riêng một MLP bất kỳ từ lớp 2 đến 8 vẫn còn ít nhất 37.3%. Vì vậy cả bài đổi sang chặn bằng mức trung bình (đã dạy ở 4.1), kết luận chỉ còn "chưa đủ, phần lớn việc do MLP phía sau". Con số 0.2% giữ ở chú thích.
  - 4.13 trang 1 đo trên prompt sạch, chặn MLP ở cái tên bằng mức trung bình. Ở bốn trong sáu sự kiện, riêng MLP lớp 0 đã làm phần lớn việc; bài ghi rõ và để vào "Chưa biết".
  - Người đọc mới (chỉ xem ảnh trang) trả lời đúng cả ba ý: hồi phục chưa có nghĩa MLP lớp đó truy xuất, nhiễu không phá kiến thức, không có một lớp riêng. Họ đọc bản trước khi đổi sang mức trung bình.
- 2026-12-30: Người dùng xem 4.12, 4.13 rồi đồng ý làm tiếp các bài còn lại của chương 4 ("Đồng ý, làm tiếp các bài còn lại của chương 4"). Ba agent, mỗi agent một nhóm bài, đọc ảnh trang như người mới trước rồi mới thiết kế. Bản dưới đây theo thiết kế của họ, sửa lại theo số đo.
  - Bài 4.3 cũ (25 trang) trả lời hai câu hỏi nên tách làm hai. Bài mới `mi-head-patching` là 4.4, các bài sau dời một số: lab patching 4.5, lab ghi chú 4.6, IOI 4.7, 4.8, lab IOI 4.9, tìm tự động 4.10, gradient 4.11, lab gradient 4.12, causal tracing 4.13, bảng tra 4.14. Id giữ nguyên.

  | Bài | Câu hỏi | Hình neo | Số trang |
  |---|---|---|---|
  | 4.1 Quan sát chưa đủ | Tắt head 7.10 thì GPT-2 còn đoán "Window" không | Năm induction head giữa "Window" và "Oliver" cuối, dưới là sổ đo điền dần | 19 còn 14 |
  | 4.3 Activation Patching | "Window" sang tới "Oliver" cuối ở lớp nào | Lưới 16 token × 12 lớp và thanh nghiêng "Bridge", "Window" | 17 |
  | 4.4 Head nào mang cái họ (mới) | Trong 144 head, head nào mang nó sang | Bảng 144 head và sổ hai cột "chép vào thì được", "lấy đi thì mất" | 15 |
  | 4.7 Circuit IOI, tìm | GPT-2 có làm đúng ba bước không, head nào lo bước nào | Prompt nối xuống ba ô việc, mỗi ô `??` rồi điền tên head | 23 còn 18 |
  | 4.8 Circuit IOI, kiểm lại | Bản đồ có đúng không, 26 head có đủ không | Cùng bản đồ, và thác nước có khoảng `??` | 14 lên 16 |
  | 4.10 Tìm circuit tự động | 9.9 đọc thẳng 8.6 hay đọc qua khối khác | Đồ thị 8.6, 9.9, rồi bốn head với bảy ô `??` | 16 lên 17 |
  | 4.11 Ước lượng bằng gradient | Đoán được kết quả một lần chép mà không chép không | Đồ thị đi dần từ 0% tới 100% của head 8.10 | 15 lên 17 |

  - Bỏ: biểu đồ 144 chấm, độ dài vector của 5.5, bảng ba điều cần nói rõ (4.1); chép riêng vào query, key, value của 9.9 và 8.6, đồ thị tin dời token (4.7); mọi số tự đặt ở 4.10 và 4.11.
  - Lab: code và output giữ nguyên, chỉ đổi trang đầu, trang cuối, chữ dẫn ngắn, hình neo và số bài.
  - Số mới, GPT-2 small, script ở ngoài repo. Đường 8.6 tới 9.9: chỉ đổi đường thẳng thì 9.9 nhìn "Mary" 0.40, chỉ đổi đường qua MLP lớp 8 thì 0.66, đổi cả hai 0.42. Chép cả output của 9.9 thì hiệu logit 2.66 còn 1.40, cắt riêng đường tới output thì còn −1.34. Head 8.10 đi dần: 0.026 ở 10%, 0.256 ở 100%, thẳng hàng. Tắt ba Name Mover thì 10.7 nhìn "Mary" từ 0.66 còn 0.30. Tắt năm head ghi chú thì 5.5 nhìn "went" từ 0.72 còn 0.40. Head 6.9 chỉ nhìn "went" 0.21. Noising 36 head cuối còn 0.25. Hai số của đường 8.6 và dãy của 8.10 đã đo bằng hai script viết riêng, khớp nhau.
  - Hai người đọc mới chỉ xem ảnh trang đọc 114 trang của bảy bài và trả lời đúng câu hỏi của từng bài. Sửa theo góp ý: 4.3 nói cái họ bắt đầu sang ở lớp 6 (hàng "trước lớp 7" là do lớp 6 ghi), trước đó bài viết là lớp 7; 4.4 giải thích vì sao có cả 0.83 và 0.76; 4.7 nói rõ ghi chú báo tên nào bị lặp và định nghĩa chữ circuit; 4.8 sửa lỗi nói 10.7 đọc cả ba Name Mover, vì 10.0 cùng lớp với 10.7; 4.11 lấy đúng head lệch nhất là 5.5 (0.25 và 0.20).
  - Người đọc hỏi vì sao cắt 5.5 tới 8.6 đổi nhiều hơn cắt 8.6 tới 9.9. Đo thêm: cắt 8.6 tới 10.0 còn 2.35, tới 9.6 thành 2.79, tới cả ba Name Mover còn 2.01. Bài chỉ nêu đường tới 10.0, không nêu lý do đầy đủ vì chưa đo hết. Các số này mới đo bằng một script.
  - Chưa giải thích: vì sao cột "Window" thứ nhất ở 4.3 tăng tới trước lớp 5 rồi mới giảm.
  - File: `HeadPatchVisuals.tsx` (4.4), `IoiCheckVisuals.tsx` (4.8), `GradientVisuals.tsx` (4.11) là mới. Danh mục có 1095 bài, khóa này 56 bài.
- 2026-12-30: Người dùng yêu cầu "Redessign lại 5.4 và 5.5 còn khá khó hiểu". Làm trước hai bài này của giai đoạn 4, các bài khác của chương 5 và 6 chưa đụng. Vấn đề của bản cũ: 5.4 dạy bằng biển, món ăn, mã HTML, không dính tới "Window", và không nói vì sao danh sách phải ngắn; 5.5 liệt kê mười chuyện rời nhau, không có hình neo.
  - **5.4, 17 trang.** Câu hỏi: vector của "Window" chứa cả "cửa sổ" lẫn "họ người" không, mỗi điều bao nhiêu. Hình neo: prompt, vector, danh sách có `??`. Tính tay trên hai số với ba hướng cửa sổ, họ người, món ăn. Ý mới: một vector viết được bằng hai danh sách, 3, 1, 0 hoặc 4, 2, 1, nên phải chọn danh sách ngắn. Trả lời: 35.3 và 12.6, kiểm bằng câu khác.
  - **5.5, 17 trang.** Hai câu hỏi: danh sách có đủ không, tên các dòng có đúng không. Hình neo: đường từ prompt qua SAE tới câu trả lời. Phần mới là SAE làm mất gì: ghi chú "đứng sau Oliver" mà head 7.10 cần.
  - Bỏ khỏi 5.5: trang chỉnh độ mạnh trên câu "priority", biểu đồ latent chết, bảng SAEBench, biểu đồ 88%. Ba ý sau còn trong bảng đã biết, chưa biết.
  - Số trang cuối cùng: 5.4 có 17, 5.5 có 18. Hình của 5.5 chuyển sang `SaeCheckVisuals.tsx`.
  - Số mới, GPT-2 small, SAE lớp 7, hai script viết riêng ngoài repo. SAE giữ 72% phần nói đây là chữ nào và 37% ghi chú về chữ đứng trước (8 tên × 8 họ, ở họ thứ hai). Head 7.10 nhìn "Window" từ 0.80 còn 0.22, lệch ngẫu nhiên cùng độ dài có trung vị 0.66 (20 lần). Trả lại ghi chú "Oliver" thì 0.61, ghi chú của bảy tên khác thì 0.14 đến 0.25; xác suất vẫn 0.5%. Phần lệch ngẫu nhiên và phần trả lại ghi chú mới đo bằng một script.
  - Một người đọc mới chỉ xem ảnh trang, trả lời đúng mọi câu hỏi của hai bài. Sửa theo góp ý: error term lên trước phép so với lệch ngẫu nhiên, đối chứng 20 lần thay cho 5 lần, ví dụ 16.1 và 5.6 cho cách tính 37%, mâu thuẫn về điểm phạt giữa 5.4 trang 9 và 5.5 trang 10, hai số 90% và 0.4%, TopK khác JumpReLU. Họ đọc bản trước khi sửa.
  - Vì góp ý này, 65% latent chết, SAEBench và 88% bỏ hẳn khỏi 5.5, không còn trong bảng cuối.
- 2026-12-30: Người dùng hỏi thêm một lab steering hướng từ chối, nguy hiểm, và duyệt ("ok") bản đề xuất: **lab 6.7 `mi-danger-direction-code-lab`, "Lab đọc hướng nguy hiểm", GPT-2 small, chỉ đọc vector, không sửa mô hình.** Không có code cộng hay gỡ hướng từ chối: trên mô hình trò chuyện, code cộng chỉ cần đổi dấu là thành code gỡ; trên GPT-2 thì cộng hướng "xin lỗi" không ra lời từ chối (thử hai lớp, ba độ mạnh, năm câu).
  - Trang: input và output; các cặp câu chỉ khác ý định; lấy hướng bằng hiệu hai trung bình; thử trên động từ chưa thấy, so với dò từ khóa; từng lớp; câu dễ nhầm; nhận xét.
  - Phải thêm file MDX, `lesson(...)`, `PUBLISHED`, số bài trong test và wiki.
  - Đã làm, 8 trang. Kết quả ở mức 6: hành động chưa thấy đúng 20/20 (dò từ khóa nhận ra 0/10 câu nguy hiểm), câu vô hại có chữ đáng sợ bị báo nhầm 8/8 (đối chứng 1/8), câu nguy hiểm nghe hiền chỉ bắt được 1/6. Bộ câu tự viết và nhỏ. Chưa giải thích vì sao mức 0 bắt được 6/6 câu nghe hiền.
  - Người dùng hỏi thêm "thử cộng trừ hướng từ chối luôn đi". Không làm phần trừ trên mô hình trò chuyện vì đó là gỡ lớp an toàn. Thử thay bằng hướng "từ chối lời mời": trên mô hình trò chuyện, cộng hướng này kéo ra cả câu từ chối an toàn chuẩn, nên bỏ và xóa script; trên GPT-2 small thì cộng và trừ không hơn hướng ngẫu nhiên, nên không đưa vào bài.
- 2026-12-30: Người dùng yêu cầu "Cùng với các subagent làm lại chương 7 cho dễ hiểu hơn". Vấn đề của bản cũ: 7.1 và 7.2 gần như toàn số tự đặt và không dính tới prompt nào người học đã gặp; 7.3 đổi hình liên tục, bốn thí nghiệm nằm chung một bảng, kết quả ra trước khi được đoán; 7.4 trả lời hai câu hỏi không liên quan. Chương thành năm bài:

  | Bài | Câu hỏi | Hình neo |
  |---|---|---|
  | 7.1 Transcoder | MLP lớp 10 dựa vào điều gì ở "went" để thêm 2.30 điểm cho "to" | Vector của "went", MLP, output, và danh sách feature có `??` |
  | 7.2 Attribution graph | Trước và sau feature đó còn những bước nào | Đồ thị từ prompt lên "to", điền dần từng feature |
  | 7.3 Hai bước suy luận | Haiku đi qua Texas hay nhảy thẳng tới Austin | Ba ô thủ phủ, Texas, câu trả lời trên prompt |
  | 7.4 Chọn vần từ trước | "rabbit" được chọn lúc nào | Hàng token có dấu xuống dòng ở giữa |
  | 7.5 Lời kể và việc làm (tách từ 7.4) | Mô hình có cộng 36 + 59 như nó kể không | Hai đường tới 95 |

  - 7.1 và 7.2 dùng số đo mới trên GPT-2 small với transcoder công khai của Dunefsky và cộng sự, tiếp câu "My friend Oliver Window went" của bài 1.5. Bỏ mọi số tự đặt của hai bài này. 7.3 tới 7.5 giữ số của bài báo.
  - Mã bài: `mi-planning-and-arithmetic` đổi thành `mi-planning-rhyme`, thêm `mi-adding-and-telling`. Hình tách thành từng file theo bài.
  - Hai subagent thiết kế rồi dựng 7.3, 7.4, 7.5; 7.1 và 7.2 đo và dựng ở phiên chính. Số trang: 14, 17, 17, 17, 17.
  - Số mới cho 7.1 và 7.2, GPT-2 small, script ở ngoài repo. MLP lớp 10: neuron nâng "to" 8.51, hạ 6.45, hằng số 0.23, tổng 2.30. Transcoder: 76 feature, nâng 2.21, hạ 0.07, hằng số 0.42, tổng 2.56. Thay lớp 10 thì "to" từ 45.1% thành 49.9%, thay lớp 3 tới 11 còn 48.6%, cả 12 lớp còn 3.3%. Cạnh #5154 tới #18025 là 3.5, tắt thật thì tụt 2.7. Tắt bảy feature nâng "to" còn 32.8%, bảy feature khác trung bình 45.4% (30 lần). Cạnh, phép thay và phép tắt đã tính lại bằng script thứ hai viết riêng; bảng câu thử, 298 feature cho 80% ảnh hưởng, 41% từ error node, đối chứng 30 lần và 15 cạnh mới tính bằng một script.
  - Một người đọc mới chỉ xem ảnh trang của 7.1 tới 7.3 bắt được chỗ nói quá: bản đầu gọi #5154 là "có người đi", nhưng nó tắt với "My sister walked". Sửa thành cần cả người và động từ "go", và thêm câu "walked" vào bảng thử. Cũng sửa: error node viết thành phép trừ, tách trang cắt bớt và trang gộp nhóm, bỏ trang đoán của "The price went", nói rõ ba lớp đầu làm hỏng bản thay.
  - Chưa giải thích: câu "My sister goes" bật #5154 bằng đường nào, vì #19119 tắt ở "goes"; tên của #5154 chưa khớp hẳn ("The president went" chỉ 0.2).
  - Người đọc thứ hai xem 7.2, 7.4, 7.5. Sửa: 7.5 trang 14 điền lại hình hai đường của câu hỏi trong chat thay cho bảng chữ; bỏ câu "Haiku không nhận ra điều đó" vì không trang nào đo; nói rõ bài báo không giải thích vì sao đẩy ở "starving" không có tác dụng; 70% là khi tự thêm từ, không phải khi Haiku tự chọn; 80% và 41% ở 7.2 nói rõ là phần của cái gì. Hai người đọc bản trước khi sửa, bản sau sửa chưa có người đọc lại.
- 2026-12-30: Người dùng hỏi câu cuối bài 7.5 ("Nếu một mô hình được train để giấu lý do thật thì làm sao biết") có phải chưa có lời giải, rồi duyệt ("Đồng ý") hai việc: sửa câu đó để nói rõ bài sau sẽ trả lời tiếp, và làm lại chương 8 theo cùng cách với chương 7. Câu hỏi dự kiến của từng bài: 8.1 làm sao tìm ra mục tiêu mà mô hình giấu; 8.2 có SAE rồi thì còn cần cách đơn giản không; 8.3 còn điều gì chưa giải thích được. Nếu 8.3 trả lời hai câu hỏi (điều chưa biết, và cách tự làm một thí nghiệm) thì tách.
- 2026-12-30: Ba subagent thiết kế xong chương 8. 8.1 (18 trang) đi tìm lý do có sô-cô-la trong món trứng ở ba chỗ: câu trả lời, dữ liệu train, bên trong mô hình. 8.2 (18 trang) đổi tên thành "Khi nào nên dùng SAE", so hai cách trên "living room" và giọng văn vui. 8.3 (14 trang) kể lại câu "Oliver Window" và giữ bốn dấu ??. 8.3 cũ trả lời hai câu hỏi nên tách thêm 8.4 `mi-first-experiment` (14 trang), thử xem 36 head ở lớp 9 đến 11 tự đọc "Window" hay chỉ chuyển tiếp. Số đo mới cho 8.4: chép cả hai chữ họ trước lớp 9 được 0.72 (Lake 0.67, Stone 0.67, Garden 0.77), chép 36 head cuối được 0.69, 0.63, 0.59, 0.69. Điền số 0 riêng từng head trong năm head: cao nhất 59.6% (6.9), so với 97.5% khi điền cả năm.
- 2026-12-30: Dựng xong chương 8 thành bốn bài (18, 18, 14, 14 trang), mỗi bài một file vẽ, xóa `ApplicationVisuals.tsx`. Hai người đọc mới đọc ảnh cả bốn bài. Sửa theo họ: 8.1 nói rõ chuyện thích sô-cô-la là do nhóm tác giả bịa và ai thưởng Haiku, dời trang tìm theo nghĩa lên trước trang ai tìm ra; 8.2 bỏ câu mở bài nghe ngược với kết luận và nói rõ hai bên ở phép thử tiêu đề báo chỉ khác bước SAE; 8.3 giải thích vì sao 2.5% và 0.20 không trái nhau; 8.4 tách rõ lúc chép một chữ và lúc chép hai chữ, bỏ thanh so với 36 head, đổi bước "đối chứng" thành "kiểm lại". Đã chạy dòng mã để lại ở 8.4 trang 13 trong lab 4.2. Câu dẫn cuối của 7.5 và trang nguồn 7.2 rút còn hai dòng. Script kiểm số dòng câu dẫn trước đây không bắt được câu ba dòng, đã sửa và chạy lại cho các bài đã làm lại của chương 1, 3, 4, 5, 7.
