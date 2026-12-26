---
title: "Chương 1.5 Transformer: chuỗi Code Lab trên một bài toán chung"
status: executing
created: 2026-12-25T21:00:00+07:00
updated: 2026-12-26T09:00:00+07:00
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

# Bản sửa 2: hộp đen trước, tách nhỏ bài

Người dùng yêu cầu ngày 2026-12-25, hai điều chỉnh trước Phase 2:

- "Cho phép gọi thư viện ở một số lab để tập trung vào hiểu các ý chính đang nói tránh over-engineering."
- "Cho phép di chuyển, làm lại, tách nhỏ các node hơn nữa để xen kẽ các bài lab thêm vào", đưa vocabulary và tokenization lên sớm rồi cho vào Transformer như một hộp đen, và dùng sub-agent.

Phần này thay bảng ở mục "Các node". Slide giữ nguyên hình và số, chỉ đổi chỗ, trừ các câu nối ở chỗ cắt.

| Phần | Bài (slide lấy từ) | Lab ngay sau |
|---|---|---|
| A. Transformer là hộp đen | Từ RNN đến Attention | RNN, LSTM và Transformer (mới) |
| | Token và Vocabulary (Word Embedding 1, 4, 5, 6, 8 và Vocabulary 1 đến 5) | Vocabulary (mới) |
| | Tokenization (1 đến 8) | |
| | Tokenizer trong thực tế (Tokenization 9 đến 13) | Thư viện Tokenizer (mới), Tokenizer và Transformer |
| | Tiền xử lý văn bản truyền thống | Làm sạch văn bản (mới) |
| B. Input | Word Embedding (phần còn lại) | |
| | Token Embedding | Dịch từng từ |
| | Positional Encoding | Positional Encoding (mới) |
| C. Attention | Self-Attention (1 đến 20) | |
| | Query và Key (21 đến 39) | |
| | Value và công thức Self-Attention (40 đến 53) | Self-Attention |
| | Residual Connection (Multi-Head 1 đến 15) | Residual Connection (tách ra) |
| | Multi-Head Attention (16 đến 25) | Multi-Head Attention |
| | MLP và hàm kích hoạt (Multi-Head 26, 27 và Mô hình thật 8) | Hàm kích hoạt |
| D. Encoder và Decoder | Encoder - Decoder (1 đến 12, 17 đến 23) | |
| | Bên trong Decoder (13 đến 16, 24 đến 32) | |
| | Encoder-Decoder Attention (33 đến 47) | Encoder-Decoder |
| | Training và Inference (1 đến 11) | |
| | Cách chọn từ khi dịch (12 đến 18) | Cách chọn từ (mới) |
| | Masked Self-Attention và Padding Mask | Causal Mask |
| | Normalization (1 đến 14, 18) | Normalization |
| | Dropout và Label Smoothing (Normalization 15 đến 17) | Dropout (mới) |
| E. Mô hình thật | Từ ví dụ nhỏ đến mô hình thật, thêm Weight Tying (Vocabulary 6 đến 8) | |
| | Decoder-only và hai bottleneck | Decoder-only và KV Cache |
| | Thiết kế bên trong block (1 đến 6, 11 đến 17) | |
| | RoPE và ALiBi (7 đến 10) | Vị trí và câu dài |
| | Tám bài nghiên cứu còn lại giữ nguyên | |

ID cũ giữ cho phần đầu của mỗi bài bị tách, nên đường dẫn cũ vẫn mở được.

Mỗi lab chỉ tự viết đúng phần nó dạy, còn lại gọi thư viện:

| Lab | Gọi thư viện | Tự viết |
|---|---|---|
| RNN, LSTM và Transformer | `nn.RNN`, `nn.LSTM`, `nn.Transformer` | Không có |
| Vocabulary, Tokenizer và Transformer, Làm sạch văn bản | `nn.Transformer`, `tokenizers`, `nltk` | Không có |
| Thư viện Tokenizer | `tokenizers`, `sentencepiece`, `transformers`, `tiktoken` | Không có |
| Dịch từng từ | `nn.Embedding`, `nn.Linear` | Không có |
| Positional Encoding | `nn.TransformerEncoder` | Công thức sin và cos |
| Self-Attention | `nn.Embedding`, `nn.Linear` | Q, K, V và softmax |
| Residual, Multi-Head | `nn.MultiheadAttention` | Phép cộng Residual |
| Hàm kích hoạt | `nn.MultiheadAttention`, `torch.nn.functional` | MLP hai lớp |
| Encoder-Decoder, Cách chọn từ | `nn.Transformer` | Vòng lặp sinh từng từ |
| Causal Mask | `nn.Transformer` | Ma trận mask |
| Normalization | `nn.MultiheadAttention`, `nn.LayerNorm`, `nn.RMSNorm` | Chỗ đặt normalization |
| Dropout | `nn.Transformer` | Không có |
| Decoder-only và KV Cache | `F.scaled_dot_product_attention` | Phần lưu và nối K, V |
| Vị trí và câu dài | `F.scaled_dot_product_attention` | RoPE, phần dùng chung K, V |

**Hình neo.** Người dùng đề nghị dùng hình kiến trúc của bài báo gốc làm neo cho cả chương. `ArchitectureMap.tsx` vẽ lại hình đó theo màu của chương. Bài 1 có thêm slide "Kiến trúc ta sẽ hiểu hết" sau slide 9, và 17 bài mở đầu bằng cùng hình, chỉ sáng khối sắp học.

Cách chia việc: người điều phối viết plan, dữ liệu chung, tách bài, TOC và wiki. Ba sub-agent viết và chạy thí nghiệm cho ba nhóm lab, mỗi người chỉ sửa file của lab mình. Điều "Sẽ thấy" trên trang đầu lấy từ kết quả chạy thật.

# Bản sửa 3: trang code và hình neo

Người dùng yêu cầu viết trang code cho 17 lab còn lại, theo mẫu Lab không gian Embedding, và góp ý: trước mỗi lần kiểm tra một hiện tượng, dùng lại hình của bài lý thuyết làm neo.

Một trang kiểm tra có thứ tự: tiêu đề, một hai câu nhắc hiện tượng, hình neo, code, output thật, một câu kết luận nếu cần.

- `<TransformerVisual slide="..." anchor />` vẽ lại hình của bài lý thuyết, nhỏ hơn và bỏ câu dẫn của slide đó, vì trang lab đã có câu riêng.
- Chỉ đặt hình neo khi hình nói đúng hiện tượng sắp kiểm tra. Trang chuẩn bị dữ liệu hay định nghĩa mô hình không cần.
- Dữ liệu và vòng lặp train nằm ở `labs/transformer/data.py`, `common.py`, `gloss.py`. Trang đầu của phần code tải các file này từ nhánh `main` của repo, nên link chỉ chạy sau khi nhánh được merge. Phần code trên trang chỉ giữ thành phần đang học.
- Code trên trang được chạy nguyên văn trước khi ghi output.
- Làm mẫu hai lab: thêm hình neo vào Lab không gian Embedding, viết đủ trang code cho Lab Positional Encoding. Người dùng duyệt xong mới làm 16 lab còn lại.

# Bản sửa 4: đổi sang Anh, Việt

Người dùng thấy cặp Pháp, Anh khó hình dung và chọn dịch Anh sang Việt. Mục "Bài toán chung" ở trên là bản cũ, phần này thay cho nó.

| Hiện tượng trong câu | Ví dụ | Cần component nào |
|---|---|---|
| `the` thành từ chỉ loại, tùy danh từ | `the girl`, `the dog` → `cô gái`, `con chó` | Positional Encoding và Self-Attention |
| `he`, `she`, `him`, `her` tùy người được nhắc tới | `her` → `cô` hoặc `bà` | Self-Attention |
| Tính từ đổi chỗ | `the black dog` → `con chó đen` | Decoder |
| Số từ thay đổi | `it is small` → `nó nhỏ`, `followed` → `đã theo` | Decoder |
| Đuôi của động từ | `follows`, `followed`, `following` | Tokenizer |

Câu mẫu chung là "the girl sees the black dog and it follows her". Dịch từng từ thành "cô gái thấy con đen chó và nó theo cô", dịch cả câu thành "cô gái thấy con chó đen và nó theo cô".

1. Viết lại `data.py`, đổi tên biến trong các lab, chạy lại mọi lab dịch. Lab hàm kích hoạt dùng bảng tự đặt nên giữ nguyên số.
2. Lab không gian Embedding đổi 12 từ sang tiếng Anh và dùng bảng của `bert-base-uncased`.
3. Sửa trang mở đầu theo số mới, viết trang code cho 16 lab còn lại, làm lại hai lab mẫu.
4. Câu "Je suis étudiant" của các bài lý thuyết giữ nguyên.

# Bản sửa 5: bỏ thư mục `labs/`, đưa hết code lên trang

Người dùng yêu cầu không có thư mục riêng cho code lab. Phần cần học thì hiện sẵn, phần còn lại nằm trong khối bấm để mở. Mục này thay cho quyết định 2 và 3 ở dưới, và cho cách tải file ở "Bản sửa 3".

1. Code phụ trợ (tạo câu, từ vựng, vòng lặp train, Translator) gom vào một file `transformer/labCode.ts`, chia thành phần nhỏ. `<LabSetup parts="..." />` hiện đúng các phần lab đó cần trong một khối đóng sẵn, có nút Copy mà không cần mở. Một nguồn duy nhất, không chép vào 17 file MDX.
2. `<CodeToggle title="...">` bọc một đoạn code trong trang, dùng cho hàm vẽ, hàm chấm điểm và phần mô hình không phải ý chính.
3. Trang không còn tải file từ GitHub, nên chạy được ngay, không phải chờ merge vào `main`.
4. Số ở trang mở đầu lấy từ chính output của các trang code, vì các script đo nhiều seed không còn. Bỏ những ý không có trang nào chứng minh. Bản cũ của script và kết quả nhiều seed còn ở commit `5cee65be`.
5. Số để vẽ hình của lab không gian Embedding chuyển vào thư mục của component.
6. Xóa `labs/`. Chạy lại nguyên văn mọi trang, lấy code thẳng từ MDX, rồi so với output trong bài.

# Bản sửa 6: phần Decoder đi theo thứ tự khối trong hình

Người dùng thấy phần Decoder dài và nhiều node. Yêu cầu là đi theo flow của hình kiến trúc, một node tổng quan Encoder - Decoder, đi nhanh qua phần đầu của Decoder, rồi một node riêng cho Masked Attention.

| Node mới | Nội dung | Gộp từ |
|---|---|---|
| 1.5.25 Encoder - Decoder, 9 trang | Tổng quan, tính song song trong 1 trang, viết từng từ, Embedding và vị trí của Decoder | Encoder - Decoder (13 trang), Tính song song (9), nửa đầu Bên trong Decoder (12) |
| 1.5.26 Masked Self-Attention, 13 trang | Chuyển lên trước, thêm trang Residual Connection để nối sang khối sau | Masked Self-Attention (15) |
| 1.5.27 Encoder-Decoder Attention, 12 trang | Query, Key, Value trong 1 trang, khối nào cần mask, MLP, Linear, Softmax | Encoder-Decoder Attention (16) |
| 1.5.28 và 1.5.29 | Lab Encoder-Decoder, rồi Lab Causal Mask | Đổi thứ tự |

Training, cách chọn từ và lab của nó giữ số 1.5.30 đến 1.5.32. Normalization trở đi lùi hai số. Chương còn 50 bài. Hai bài bị gộp được xóa file, slide và mã hình không còn dùng cũng xóa.

# Bản sửa 7: tách Weight Tying, nhắc lại hình neo ở bài mô hình thật

Yêu cầu của người dùng là "Tách Weight Tying thành 1 node riêng" và ở bài "Từ ví dụ nhỏ đến mô hình thật", "trước mỗi ý cần brief lại hình neo ý đang nói ở chỗ nào".

1. Bài mới `weight-tying` đặt ngay trước bài "Từ ví dụ nhỏ đến mô hình thật", vì trang đếm tham số của bài đó cần ý "Embedding dùng chung". Bài lấy ba trang `vc-three`, `vc-tie`, `vc-tie-how`, thêm trang hình neo, trang hai chiều dùng của ma trận E, trang tính điểm bằng số, và trang mô hình nào dùng. Nguồn phải kiểm trước khi ghi số.
2. Bài "Từ ví dụ nhỏ đến mô hình thật" xếp lại theo chiều từ dưới lên của hình neo. Trước mỗi ý có một trang hình neo, làm sáng đúng khối sắp nói và nhắc lại khối đó làm gì, ví dụ của chương dùng số nào.
3. File MDX từ 1.5.37 trở đi lùi một số. Tổng số bài của Learning Lab tăng một.

# Trang đầu của mỗi lab

Cùng một khung ngắn, theo `learning-lab-authoring.md`, có một câu ví dụ thật:

1. **Input** và **Output**: câu mẫu, kiểu dữ liệu, shape.
2. **Giữ nguyên** và **Thay đổi**: phần lấy từ lab trước, đúng một thứ được thay.
3. **Đo bằng gì**.
4. **Điều sẽ thấy**: 2 đến 4 ý, ở Phase 1 chỉ ghi chiều tăng giảm, chưa ghi số.

# Quyết định

1. Dữ liệu tự sinh thay vì dữ liệu dịch thật. Biết chắc mỗi loại lỗi do đâu, chạy được trên CPU, không cần tải về. Dữ liệu thật để cho một lab tổng kết sau.
2. Code gốc nằm ở `labs/transformer/`: `data.py` dùng chung, mỗi lab một file ngắn, và `results.json`. Không viết thư viện mô hình riêng. Đoạn code trong bài lấy từ đây.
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
- 2026-12-25: Người dùng yêu cầu gọi thư viện, tách nhỏ bài, đưa vocabulary và tokenization lên sớm, dùng sub-agent, thêm hình neo. Ghi thành "Bản sửa 2".
- 2026-12-25: Tách bài bằng script dời nguyên từng trang. Mọi trang cũ đều còn, mỗi trang nằm đúng một chỗ. Chương có 53 node (35 bài, 18 lab). File MDX đánh số lại theo thứ tự học.
- 2026-12-25: Sửa câu nối ở chỗ cắt. Các bài đứng trước phần mở hộp không còn nhắc Encoder, Decoder, ma trận embedding. Slide "Neural Network cần dữ liệu dạng số" chỉ còn câu tiếng Pháp và các vector, theo yêu cầu của người dùng.
- 2026-12-25: Bài Word Embedding có thêm trang đầu "Mỗi token là một từ" và trang 3 "Input và output của Embedding". Trang 3 giữ nửa Encoder của hình neo ở bên trái, bên phải phóng to khối Input Embedding với ba token đi vào và ba vector đi ra (`EmbeddingZoom` trong `ArchitectureMap.tsx`). Bản đồ ở trang 2 giữ nguyên như hình neo gốc.
- 2026-12-25: Trang 4 "Word Embedding" dùng lại hình phóng to của trang 3, ô chính đổi tên thành Word Embedding, input và output mờ đi. Hình cũ `EmbBlockSvg` (có Transformer và Unembedding) bị xóa vì không còn chỗ dùng.
- 2026-12-25: Trang 5 "Ý tưởng chính của Word Embedding" cũng dùng hình phóng to, ô Word Embedding thay bằng mạng neural nhỏ (`SmallNetwork`), mỗi từ trong từ vựng có một nút vào, mỗi số của vector là một nút ra. Lớp giải mã mờ ở hình cũ bị bỏ vì khối Embedding kết thúc ở vector.
- 2026-12-25: Theo yêu cầu người dùng, bài Word Embedding từ trang 6 được làm lại trên khung phóng to (`EmbeddingZoomVisuals.tsx`). Trang 6 đến 9 nói hai bước token, Token ID, vector và cả câu đi vào cùng lúc. Trang 10 đến 15 nói không gian embedding, độ gần, số chiều và PCA. Phần thứ tự từ chuyển sang đầu bài Positional Encoding, thay slide "Theo dõi thứ tự từ". Thanh pipeline ở hai bài sau vẽ Positional Encoding nằm ngoài khối Embedding, khớp hình neo.
- 2026-12-25: `transformer-embedding-code-lab` đổi thành "Lab không gian Embedding", chuyển lên ngay sau bài Word Embedding (1.5.12), và có đủ trang code. Mục tiêu mới là so một `nn.Embedding(12, 3)` chưa huấn luyện với bảng embedding của `almanach/camembert-base`. Code trong bài đã được chạy nguyên văn. Số từ có hàng xóm gần nhất cùng nhóm là 1/12 (3 chiều, chưa huấn luyện), 0/12 (768 chiều, chưa huấn luyện), 12/12 (pretrained). Trung bình 200 seed của bảng chưa huấn luyện là 2.20 và 2.06, chọn bừa là 2.18. `labs/transformer/embedding.py` được viết lại, lab dịch từng từ cũ không còn.
- 2026-12-25: Theo góp ý, trang 7 bài Word Embedding bỏ bước tra từ vựng. Mỗi token đi vào một neuron, số trên neuron là Token ID. Thêm trang 9 "Ma trận Embedding" đặt mạng cạnh bảng trọng số, Token ID là index của hàng. Bài có 16 trang.
- 2026-12-25: Trang 7 và 8 có thêm bảng từ vựng hai cột ID và token, đặt bên phải, ngoài khung phóng to. Trang 8 chỉ tô sáng hàng của "Je".
- 2026-12-25: Thêm trang 9 lặp lại trang 8 với token "étudiant" (ID 0). Bài Word Embedding có 17 trang.
- 2026-12-25: Trang "Ma trận Embedding" ghi các số lên cạnh của mạng, vì mỗi hàng của ma trận chính là các weight đi ra từ neuron của token đó.
- 2026-12-25: Mạng trong bài Word Embedding bỏ dấu "…" và chỉ còn 3 neuron đầu ra. Vector và ma trận trong bài giữ 3 số đầu, lab đi kèm đổi từ 4 sang 3 chiều và chạy lại. Các bài sau vẫn dùng vector 4 số.
- 2026-12-25: Bỏ trang "Hai bước trong khối" theo yêu cầu. Bài Word Embedding có 16 trang.
- 2026-12-25: Trang 7 và 8 cũng ghi các số lên cạnh thay vì lên neuron đầu ra, giống trang Ma trận Embedding.
- 2026-12-25: Trang 5 đến 8 ghi output là "?, ?, ?" để người học đọc vector từ các cạnh.
- 2026-12-25: Thêm trang 10 "Từ vựng lớn hơn thì nhiều hàng hơn" với ID và weight thật của CamemBERT (32 005 token). Bài Word Embedding có 17 trang.
- 2026-12-25: Có kết quả của 5 lab (Positional Encoding, Self-Attention, Residual, Multi-Head, hàm kích hoạt). Viết trang đầu theo số thật. Hai điều khác bản chạy thử. Sigmoid không thất bại, nó nhớ 98% khi learning rate lớn hơn. X·Xᵀ chỉ kém khi vector của từ bị giữ cố định, còn khi embedding được học thì nó cũng đúng 100%, nên bài không viết rằng bắt buộc phải có Q, K, V. Residual và hàm kích hoạt chạy 3 seed, các lab khác 5 seed.
- 2026-12-25: Thêm trang 11 "Mỗi neuron đầu ra là một cột" (768 chiều của CamemBERT). Trang "Số chiều của vector" chuyển lên ngay sau nó. Bài Word Embedding có 18 trang.
- 2026-12-25: Theo góp ý, trang 15 đến 18 bài Word Embedding đặt ma trận số trong khung phóng to, đồ thị điểm và các mũi tên nằm ngoài khung. Hai chiều đầu của mỗi hàng đúng bằng tọa độ của điểm. Trang PCA dùng số thật của bốn từ trong CamemBERT. Nhãn trục đổi thành "Chiều thứ nhất/hai của vector".
- 2026-12-25: Theo yêu cầu người dùng, gộp bài Token Embedding vào Word Embedding rồi xóa node `token-embedding-deep-dive`. Sáu trang mới theo khung phóng to nói One-Hot, tổng trọng số, hàm Linear, tính cho "étudiant", lấy thẳng một hàng bằng `nn.Embedding`, và học cùng Transformer. Các ý còn lại của bài cũ (số hàng, số cột, quy mô thật, dùng chung ma trận) đã có sẵn. Bài Word Embedding có 24 trang, chương còn 52 node (34 bài, 18 lab), MDX từ 1.5.14 trở đi lùi một số. Xóa các hình không còn bài nào dùng trong `EmbeddingVisuals.tsx`.
- 2026-12-25: Đủ kết quả của 18 lab, mọi trang mở đầu lấy số từ `labs/transformer/results`. Những điều khác bản chạy thử. LSTM vẫn đúng khoảng 96% ở câu 1 mệnh đề, chỉ thua khi câu dài. Dropout chỉ tạo khác biệt khi tập train còn 200 câu. Label Smoothing không tăng số câu đúng, chỉ làm mô hình bớt tự tin khi sai. Post-LN học được ở learning rate 0.03 nếu có warmup 80 bước. BPE với từ vựng quá lớn sai như tách theo từ.
- 2026-12-25: Người dùng đồng ý làm trang code và góp ý dùng hình lý thuyết làm neo. Ghi thành "Bản sửa 3", làm mẫu hai lab trước.
- 2026-12-25: Theo góp ý, trang mở đầu của 18 lab đặt bảng "Trong lab này" bên trái, hình bên phải. Hình được vẽ lại theo chiều dọc, các token xuống dòng để chữ không bị nhỏ (`LabSplit`, `TokenBlock` trong `LabVisuals.tsx`).
- 2026-12-25: Thêm `anchor` cho `TransformerVisual`. Lab không gian Embedding có bốn hình neo (`emb-lookup`, `emb-space-before`, `emb-near-meaning`, `emb-cosine`). Lab Positional Encoding có đủ 9 trang, ba hình neo (`emb-order-problem`, `pos-enc-waves`, `emb-positional-need`). Code chạy nguyên văn, chỉ thay bước tải file bằng bản trong repo vì nhánh chưa lên `main`. Kết quả 54.1%, 100%, 100%, output của "chien" lệch 0.0 khi không có vị trí và 0.594 khi có sin và cos.
- 2026-12-26: Người dùng duyệt mẫu trang code cho 16 lab còn lại và chọn đổi bài toán chung sang Anh, Việt. Ghi thành "Bản sửa 4".
- 2026-12-26: Viết lại `data.py` thành bộ sinh câu Anh, Việt, thêm `task.py` cho các lab dịch cả câu, chạy lại mọi lab. Lab hàm kích hoạt giữ nguyên số vì dùng bảng tự đặt. Biến thể "bỏ dấu" của lab làm sạch văn bản chuyển sang tiếng Việt, không train nữa.
- 2026-12-26: Đủ trang code cho 18 lab. Code của mỗi trang được chạy nguyên văn rồi mới dán output, chỉ thay bước tải file bằng bản trong repo vì nhánh chưa lên `main`. Vài dòng code dài được ngắt dòng sau khi chạy, đã so cây cú pháp để chắc là không đổi nghĩa.
- 2026-12-26: Trang mở đầu ghi trung bình nhiều seed, trang code ghi một lần chạy, nên hai chỗ có thể lệch vài phần trăm. Ví dụ LSTM với câu 2 mệnh đề là 51% trung bình và 34% ở trang code.
- 2026-12-26: Những điều khác bản tiếng Pháp. Không có vị trí thì đúng 0% thay vì 54%, vì câu nào cũng có hai chữ "the" dịch khác nhau. Không có Causal Mask thì còn khoảng 3% thay vì 17%. RoPE đúng 94% ở câu dài hơn lúc train.
- 2026-12-26: Câu ví dụ "followed" ở lab Encoder-Decoder đổi thành "called", vì "followed" là dạng cố tình không cho vào tập train. Hình neo của bài RNN và bài Self-Attention nay cũng ẩn câu dẫn khi dùng trong lab (`SaLeadText`).
- 2026-12-26: Kiểm tra: `tsc`, `biome`, 195 test, build, `check:catalog-stats` đều đạt. Đã xem ảnh chụp trong ứng dụng của mọi trang 18 lab. Số giây ở lab RNN và lab Decoder-only được đo lại lúc máy không chạy việc khác. Chưa thử đường tải file từ `main`, vì nhánh chưa merge.
- 2026-12-26: Người dùng yêu cầu "Phần code labs đừng tạo thư mục riêng, cái nào cần show thì cứ show code, cái nào không cần thì cứ để toggle ẩn code đi lên web ấy". Đã làm theo "Bản sửa 5".
- 2026-12-26: Thêm `transformer/labCode.ts`, `transformer/LabSetup.tsx`, component chung `CodeToggle` và thuộc tính `toggleLabel` của `CodeBlock`. 17 lab có khối "Chạy khối này trước". Lab không gian Embedding không cần khối đó. Hàm vẽ PCA, hàm liệt kê bản dịch, đoạn train của lab cách chọn từ, mô hình 6 khối của lab Normalization và các đoạn đổi câu thành Token ID nằm trong khối bấm để mở.
- 2026-12-26: `run` trả thẳng danh sách điểm, `fit` trả số giây, bỏ những phần chỉ phục vụ script đo. Trang mở đầu đổi sang số có trong lab. Đã bỏ các ý không trang nào chứng minh, gồm WordPiece, Top-k, mốc 1000 bước của Multi-Head và 31% số từ của RNN.
- 2026-12-26: Đã xóa `labs/`. `labCode.test.ts` kiểm mọi lab không tải file ngoài và mọi hàm dùng chung đều được định nghĩa trên trang.
- 2026-12-26: Người dùng không hiểu bảng điểm ở lab RNN ("Kiểm tra xem dịch đúng bao nhiêu từ trong tập từ cho sẵn?"). Bảng ở lab RNN và lab vị trí nay có tên cột, câu dẫn nói rõ là đếm câu đúng mọi từ.
- 2026-12-26: Theo yêu cầu, lab RNN thêm trang "Vài câu dịch sai", trang "Sai từ mệnh đề nào" và trang "Nhận xét". RNN sai cả ở câu đã train nên chưa học được bài này. LSTM đúng 82% mệnh đề đầu, 2.7% mệnh đề thứ hai, 0.7% mệnh đề thứ ba. Đo thêm ngoài trang: cho sẵn các mệnh đề trước viết đúng thì LSTM vẫn chỉ đúng 3.3% ở mệnh đề thứ hai và 11.3% ở mệnh đề thứ ba, nên lỗi không phải do sai lan từ mệnh đề đầu. Bỏ câu "các từ cũ bị pha loãng dần" và hình của nó khỏi trang so độ dài, vì lab này cho thấy phần đầu được giữ tốt nhất.
- 2026-12-26: Kiểm tra: chạy lại cả 18 lab, lấy code thẳng từ MDX. Output trùng với bài, trừ số giây ở lab RNN và lab Decoder-only. `tsc`, `biome`, 198 test, build, `check:catalog-stats` đều đạt. Đã xem ảnh chụp trong ứng dụng và thử nút Copy khi khối đang đóng.
- 2026-12-26: Hình ở trang "Nhận xét" đổi thành 3 cột cạnh nhau, LSTM màu đỏ, theo góp ý của người dùng.
- 2026-12-26: Theo góp ý, chuyển Lab Vocabulary từ sau "Token và Vocabulary" xuống ngay sau "Tokenization", vì bài Tokenization mới lần đầu nhắc tới `<UNK>`. Hai file đổi số thứ tự 1.5.4 và 1.5.5 cho nhau. Trang "Từ ngoài từ vựng" dùng hình `tk-word` làm neo.
- 2026-12-26: Theo góp ý, hình mở đầu Lab Vocabulary thêm hàng token sau Vocabulary, trong đó "cake" thành `<UNK>`. Output trong hình đổi thành "chiếc xe" cho khớp với kết quả thật của từ vựng 30 từ.
- 2026-12-26: Theo yêu cầu "Bổ sung nhận xét hoặc thông tin gì đó ở các slide sau node đó cho người đọc dễ follow", Lab Vocabulary được viết lại thành 9 trang. Mỗi đoạn code có câu nói nó làm gì, mỗi output có lời nhận xét, cuối bài có trang "Nhận xét".
- 2026-12-26: Người dùng duyệt cách đó và yêu cầu làm tương tự cho các lab sau. Cả 18 lab nay kết thúc bằng trang "Nhận xét" có biểu đồ thanh, vẽ bằng `end()` trong `LabVisuals.tsx`, số lấy từ output của chính lab. Thanh xanh là cách tốt, thanh đỏ là cách kém.
- 2026-12-26: Theo góp ý, bỏ hình `tk-word` khỏi Lab Vocabulary và Lab Tokenizer và Transformer. Bài Tokenization vẫn dùng hình này.
- 2026-12-26: Người dùng hỏi vì sao mô hình viết "chiếc xe" mà không viết `<UNK>`. Thêm trang "Vì sao không viết ra UNK" với xác suất đo được của từ tiếp theo ("chiếc" 29.6%, "quyển" 20.2%, "cái" 19.0%, `<UNK>` 0.2%).
- 2026-12-26: Theo góp ý, chương 1.5 không gọi phần của từ là "mảnh" nữa mà gọi là token. Chỗ cần phân biệt với tách theo từ và theo ký tự thì gọi là subword. Từ "mảnh" còn trong bài Vision vì ở đó nó là ô vuông cắt từ ảnh.
- 2026-12-26: Kiểm tra sau các sửa trên: `tsc`, `biome`, 198 test, build, `check:catalog-stats` đều đạt. Đã xem ảnh chụp trong ứng dụng của các trang kết và các trang đổi chữ.
- 2026-12-26: Người dùng thấy trang "Tách theo từ" của Lab Tokenizer và Transformer khó hiểu. Tách thành hai trang "Từ mới thành UNK" và "Dịch câu có UNK", code viết thẳng, có bản dịch đúng để so. Hàm `try_tokenizer` chuyển sang trang sau, nằm trong khối bấm để mở, mỗi kết quả in trên một dòng có tên. Bỏ số "token khác nhau" vì dễ lẫn với số dòng của từ vựng. Chạy lại cả lab, các số không đổi.
- 2026-12-26: Người dùng thấy trang "Đếm từ có hàng xóm cùng nhóm" của Lab không gian Embedding khó hiểu. Tách thành hai trang. "Từ gần nhất của mỗi từ" in từ gần nhất của cả 12 từ ở bảng ngẫu nhiên và ở BERT. "Nhờ huấn luyện hay nhờ vector dài" nói vì sao cần thêm bảng ngẫu nhiên 768 số, output ghi tên từng bảng. Bỏ câu so với chọn bừa. Số vẫn là 1, 0 và 12.
- 2026-12-26: Người dùng chỉ ra Lab không gian Embedding chưa nói 12 từ thuộc những nhóm nào. Thêm trang 2 "Bốn nhóm nghĩa" (đại từ, người ở trường, thứ trong tuần, màu sắc), ghi tên nhóm dưới hai đồ thị PCA và bảng cosine. Lời nhận xét ở các trang đó nay gọi tên từ và nhóm. Bài có 11 trang.
- 2026-12-26: Theo góp ý, bài Positional Encoding mở đầu bằng vấn đề. Trang 1 mới "Vấn đề khi chỉ có Embedding" cho thấy cùng ba từ mà đổi thứ tự thì câu đổi nghĩa. Trang 2 là hình đảo từ, trang 3 là bản đồ kiến trúc với câu dẫn "Do đó chúng ta cần Positional Encoding". Bài có 22 trang.
- 2026-12-26: Theo góp ý, trang 7 đến 17 của bài Positional Encoding đặt mạng ở cột trái, sóng sin và cos ở cột phải (`SideBySide` trong `PositionalVisuals.tsx`). Hình sóng được vẽ hẹp lại cho vừa cột, chữ trong hai hình to hơn. Màn hình hẹp thì hai hình xếp trên dưới.
- 2026-12-26: Theo góp ý, trang 20 bài Positional Encoding đặt câu cũ ở cột trái, câu đã đảo ở cột phải, token 2 mờ đi. Vector của "étudiant" có màu riêng để thấy nó chuyển chỗ.
- 2026-12-26: Trang 21 bài Positional Encoding cũng đặt câu cũ và câu đã đảo cạnh nhau, làm nổi token 2. Lab Positional Encoding ghi lại hai câu đang so bằng comment ở chỗ gọi `compare_dog`.
- 2026-12-26: Theo góp ý, bài Query và Key có thêm trang 19 "Khi không chia cho căn 2" ngay sau ma trận trọng số Attention. Trang đặt cạnh nhau hai ma trận tính từ cùng một bộ điểm, có chia và không chia. Bài có 24 trang.
- 2026-12-26: Theo góp ý, trang vừa thêm chuyển lên trang 18, ngay sau trang Softmax, và đổi thành "Softmax bão hòa khi không chia". Hình đi từ điểm của hàng "Je" qua softmax ra phần trăm trong ba trường hợp. Trường hợp dₖ = 64 lấy điểm đã chia nhân với √64, theo cách tích vô hướng lớn dần theo √dₖ trong bài báo Attention Is All You Need.
- 2026-12-26: Trang "Thu nhỏ điểm" của bài Query và Key nói rõ k chỉ ma trận K (Key) và dₖ là số chiều của mỗi hàng trong K.
- 2026-12-26: Theo góp ý, ma trận V ở bài Value và Self-Attention tô màu theo hàng, mỗi hàng mang màu của từ như X và Z. W_V dùng một màu trọng số như W_Q và W_K. Áp dụng cho trang 2 đến 7 vì chúng dùng chung hình.
- 2026-12-26: Theo yêu cầu "check code dư thừa bỏ đi, hoặc xem thử có refactor để giảm code nhưng output tương đương được không", dọn mã hình của chương 1.5. Các `switch` dài và các component chỉ bọc một hình chuyển thành bảng `*_SLIDES` như những file mới hơn. Trang của bài Positional Encoding dùng chung `posSlide` và `waveSlide`. Bỏ các prop và nhánh không bao giờ chạy (đo bằng coverage khi vẽ mọi slide), bỏ `export` thừa và số trang cũ trong comment. Mã giảm từ 12 324 xuống khoảng 11 050 dòng.
- 2026-12-26: Kiểm tra việc dọn mã: vẽ 510 lượt dùng slide trước và sau rồi so HTML. 508 lượt giống nhau, chỉ bớt vài thẻ `<g>` rỗng. Trang "vị trí 2 và 20" của bài Positional Encoding đổi nhỏ, bốn ô của hàng cuối nay có góc bo giống ba hàng trên. Slide `intro-prose` không vẽ được ngoài ứng dụng nên được xem bằng ảnh chụp. `tsc`, `biome`, 198 test, build, `check:catalog-stats` đều đạt.
- 2026-12-26: Theo góp ý, nhận xét ở trang 5 của Lab Residual Connection dài hơn và sửa ý nói quá. Đo mạng không có đường tắt với 10 seed trước khi train, mạng 2 lớp còn lệch khoảng 0.4% giữa các từ, mạng 4 và 8 lớp gần như không còn lệch.
- 2026-12-26: Người dùng thấy bài Multi-Head Attention chưa nói về việc chia số chiều cho các head. Thêm ba trang "Chia đều số chiều cho các head", "Cắt Q, K, V cho từng head" và "Thêm head không thêm tham số" sau trang đặt tên Multi-Head Attention. Trang "Bao nhiêu head là đủ" chuyển xuống cuối vì cần ý này. Bài có 14 trang. Lab Multi-Head dùng hình chia đều làm neo.
- 2026-12-26: Theo góp ý, trang "Cắt Q, K, V cho từng head" nói rõ chỗ được cắt là Q, không phải X, và ghi chú vì vậy cần chọn số chiều của X chia hết cho số head ngay từ đầu. Câu về chia hết ở trang trước chuyển sang trang này.
- 2026-12-26: Người dùng hỏi "nhìn vào đâu" ở Lab Multi-Head là Z hay ma trận Attention. Trang đó nay nói rõ là đọc hàng của "her" trong ma trận Attention của từng head.
- 2026-12-26: Theo góp ý, Lab Multi-Head in đủ ma trận Attention của bốn head ở trang mới "Ma trận Attention của từng head", trang sau đọc riêng hàng của "her". Số lấy từ chính lần train trong bài, lưu ở `transformer/multiHeadLab.json`. Lab có 6 trang.
- 2026-12-26: Theo góp ý, bài MLP thêm trang "Khác với Attention", "Mục đích của MLP" và hai trang về vai trò của hàm kích hoạt. Ý MLP là bộ nhớ lấy từ tóm tắt bài của Geva và cộng sự (EMNLP 2021, arXiv 2012.14913). Trang Residual Connection chuyển xuống cuối. Bài có 8 trang, hình mới ở `transformer/MlpVisuals.tsx`.
- 2026-12-26: Người dùng yêu cầu rút gọn phần Decoder và đi theo flow của hình. Ghi thành "Bản sửa 6" và làm theo.
- 2026-12-26: Xong "Bản sửa 6". Phần Decoder còn 3 bài lý thuyết với 34 trang, trước là 5 bài với 65 trang. `EncoderDecoderVisuals.tsx` giảm từ 967 xuống 772 dòng. Tổng số bài của Learning Lab là 1038, trong đó 586 bài đã có nội dung.
- 2026-12-26: Người dùng thấy các hình sau trang đầu chạy từ trên xuống, ngược với hình neo chạy từ dưới lên. Sau đó người dùng quyết định giữ nguyên các hình này vì vẽ lại phải sửa nhiều.
- 2026-12-26: Theo yêu cầu, bài Encoder - Decoder thêm trang 5 "Hai input của Decoder" (`map-two-inputs`), vẽ ngay trên hình neo. Input 1 là output của Encoder, input 2 là các từ đã dịch. Trang cuối đổi tên từ "Input của Decoder" thành "Đổi EOS thành vector" để không trùng ý. Bài có 10 trang, phần Decoder có 35 trang.
- 2026-12-26: Người dùng chỉ ra câu "Transformer chỉ cho ra xác suất của từng từ" chỉ đúng với bài toán sinh văn bản. Câu dẫn trang đầu bài "Cách chọn từ khi dịch" nay nói rõ điều này.
- 2026-12-26: Theo góp ý, câu dẫn đó nói thêm một từ có thể có nhiều cách dịch khác nhau.
- 2026-12-26: Theo góp ý, câu dẫn đó nói mỗi bước cho ra xác suất của toàn bộ các từ trong từ vựng và ta có thể điều chỉnh cách chọn từ.
- 2026-12-26: Theo góp ý, câu dẫn trang đầu bài Normalization nói vì sao cần chuẩn hóa thay vì đếm số ô Add & Norm.
- 2026-12-26: Theo yêu cầu, bài Residual Connection giải thích chữ residual, kể động lực trước và sau ResNet, và phân tích residual stream bằng hình chạy ngang. Thêm 9 trang (`rs-*`) trong file mới `transformer/ResidualVisuals.tsx`, bài có 25 trang. Số liệu ResNet lấy từ bảng 2 của He và cộng sự (2015, arXiv 1512.03385). Cách nói mỗi khối đọc và cộng vào residual stream lấy từ Elhage và cộng sự (2021). Hình residual stream ghi rõ là chưa vẽ phần Norm.
- 2026-12-26: Người dùng thấy trang gradient cuối bài Residual Connection chưa rõ ý. Tách thành "Gradient đi qua một khối" (vì sao là 1 + 0.1) và "Tránh vanishing gradient" (qua nhiều khối, ghi rõ hậu quả với lớp đầu). Bài có 26 trang.
- 2026-12-26: Người dùng thấy màu trang "Tránh vanishing gradient" chói. Đổi sang cột xám và xanh nhạt, chiều cao là độ lớn gradient. Hai trang cùng kiểu trong bài cũng bỏ màu đỏ.
- 2026-12-26: Theo góp ý, trang "Tránh vanishing gradient" bỏ hình cột, vẽ lại giống trang "Gradient đi qua một khối" nhưng nối 4 khối liên tiếp.
- 2026-12-26: Người dùng yêu cầu tách Weight Tying thành node riêng và nhắc lại hình neo trước mỗi ý ở bài mô hình thật. Ghi thành "Bản sửa 7" và làm theo.
- 2026-12-26: Xong "Bản sửa 7". Bài mới 1.5.37 "Weight Tying" có 7 trang, hình ở `transformer/WeightTyingVisuals.tsx`. Bài "Từ ví dụ nhỏ đến mô hình thật" là 1.5.38, có 20 trang, trong đó 8 trang nhắc lại hình neo. Nguồn là mục 3.4 của Vaswani và cộng sự (2017), bảng 8 của Press và Wolf (2017, arXiv 1608.05859), file config của GPT-2, Llama 3 8B và Llama 3.2 1B. Trang tính điểm dùng đúng vector của Decoder và ma trận embedding trong ví dụ của chương. Chương 1.5 có 51 bài, Learning Lab có 1039 bài, 587 bài đã có nội dung.
- 2026-12-26: Theo yêu cầu, chương 1.5 không còn nhắc tên tài liệu khóa học. Bài "Nên bắt đầu nghiên cứu từ đâu" nói rõ các bài toán mở và mức tài nguyên là nhận định chung, không phải số liệu đo được.
