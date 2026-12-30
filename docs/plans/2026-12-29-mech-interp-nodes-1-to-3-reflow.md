---
title: "Viết lại flow bài 1.1, 1.2, 1.3 của khóa Mechanistic Interpretability"
status: completed
created: 2026-12-29
updated: 2026-12-29
author: Claude Code
task: "Bài 1.1 đến 1.3 chồng lấn và flow lung tung. Phân bố lại nội dung sang các bài, sửa trang và minh họa cho đồng bộ. Bài 1.1 trang 1 đến 24 giữ nguyên."
supersedes: [docs/plans/2026-12-28-mech-interp-clarity-rewrite.md]
---

# Goal

- Mỗi bài trả lời đúng một câu hỏi, và câu hỏi đó do trang cuối của bài trước để lại.
- Mỗi khái niệm chỉ được dạy ở một bài. Bài khác chỉ nhắc lại bằng hình đã quen.
- Các hình neo lồng nhau. Hình của bài sau là phần phóng to của hình bài trước.
- Bài 1.1 trang 1 đến 24 không đổi chữ nào, hình nào.

# Lineage

- Chỉ thay phần chương 1 của [plan viết lại khóa](2026-12-28-mech-interp-clarity-rewrite.md). Quy tắc viết trang, từ dùng, và việc chương 5, 6 của plan đó vẫn còn hiệu lực.
- Giữ quy tắc màu và in đậm của [plan mỗi trang một điểm nhấn](2026-12-27-learning-slide-focus.md).

# Hiện trạng

Ba subagent đọc độc lập: một đóng vai người học xem ảnh chụp, một lập bản đồ khái niệm, một thiết kế flow. Các điểm nhiều báo cáo cùng nêu, hoặc đã đối chiếu với code:

1. **Dạy hai lần, ngược độ khó.** 1.1 trang 33 đến 41 tính một head bằng số thật. 1.3 trang 4 đến 13 dạy lại đúng các bước đó bằng ví dụ ba số.
2. **Dùng trước khi giới thiệu.** 1.1 trang 25 "nhắc lại" ví dụ 3 head chưa hề xuất hiện. Trang 42 dùng chuẩn hóa và ma trận từ điển, trong khi bài 1.7 mới dạy.
3. **Hình residual stream vẽ sai.** Trang 29 và 41 cho Attention và MLP cộng vào cùng một dấu cộng. GPT-2 cộng Attention xong, MLP mới đọc rồi cộng tiếp.
4. **W_O nói hai kiểu.** Trang 26, 27 nói cả lớp dùng chung. Trang 32, 40 vẽ mỗi head một W_O. Không trang nào nói W_O lớn gồm 12 phần, mỗi head một phần 64 × 768.
5. **Cùng một mô hình, nhiều hình.** Lớp là cột ở trang 29 nhưng là hàng ở trang 30 đến 32, 36, 46. Attention và MLP có màu khác với các bài sau.
6. **Lỗi hình.** Trang 41 có nét đứt chạy xuyên chữ "MLP". Trang 38, 39 cao quá, nút Tiếp theo rơi khỏi màn hình 1280 × 900.

# Decisions

## Khung mới của chương 1

| Bài | Câu hỏi | Hình neo |
|---|---|---|
| 1.1 Vì sao cần mở mô hình | Sao không chỉ nhìn output | Đường vector của "Oliver" (trang 24) |
| 1.2 GPT-2 đọc một câu như thế nào | "Oliver" qua những bộ phận nào để ra "Window" | Hình 12 cột, tức đường ở 1.1 với các lớp mở ra |
| 1.3 Bên trong một attention head | Head 7.10 tìm "Window" và mang về bằng cách nào | Hộp bốn ma trận, phóng to một ô của hình 12 cột |
| 1.4 Tính tay một attention head (mới) | Vì sao điểm cao rơi đúng vào "Window" | Bảng tính tay, trải cái hộp ở 1.3 thành bảng |
| 1.5 MLP, 1.6 Hướng, 1.7 Residual stream, 1.8 Logit, 1.9 Feature và circuit, 1.10 Lab | như cũ, lùi một số | như cũ |

**Số thật trước, tính tay sau.** 1.2 kết ở việc chọn head 7.10, nên 1.3 phóng to đúng head đó. 1.4 không định nghĩa lại từng bước, chỉ trả lời điều số thật không cho thấy là vì sao query khớp key, và thử bỏ từng việc. Cái giá là query, key, value vẫn xuất hiện hai lần, và phải đổi số các bài sau.

## Hình dùng chung

- **Hình 12 cột** có một bản duy nhất, mỗi lớp hai dấu cộng, Attention trước rồi MLP. Lớp luôn theo chiều ngang, head theo chiều dọc. Màu theo bản đồ GPT-2 đang dùng ở các bài sau, Attention xanh lá, MLP cam.
- **Hộp bốn ma trận** có bản thấp hơn để mọi trang vừa 1280 × 900. Mũi tên nối tới đúng ma trận đang sáng.
- Query vàng, key hồng, value xanh ngọc ở mọi bài. Tên ma trận dùng chỉ số dưới. Head đếm từ 0 và gọi là "head 7.10" sau khi 1.2 giới thiệu cách gọi.
- Từ 1.2 đến 1.4 dùng "chữ". Trang 2 của 1.2 nói mỗi chữ trong prompt này là một token.
- Mỗi chữ lặp trong prompt được ghi rõ là chữ nào, để "went" và "Oliver" không mang hai bộ số.

## Bài 1.1, 27 trang

| # | Tiêu đề | Câu dẫn | Hình |
|---|---|---|---|
| 1–24 | giữ nguyên | giữ nguyên | giữ nguyên |
| 25 | Mechanistic Interpretability | giữ | `why-name` |
| 26 | Đã biết và chưa biết | Ta đã thấy vector của chữ "Oliver" đổi sau mỗi bước, và cuối đường GPT-2 đoán "Window". Còn **bộ phận nào đã đổi nó** thì chưa biết. | Hình trang 24, các hộp lớp có dấu ? |
| 27 | Nguồn | giữ | `why-sources` |

## Bài 1.2, 17 trang

| # | Tiêu đề | Câu dẫn | Hình |
|---|---|---|---|
| 1 | Đường đi của chữ "Oliver" | Bài này đi theo chữ "Oliver" đứng cuối prompt, từ input tới output. Hình dưới là cả con đường, mỗi trang sau sẽ **mở thêm một chặng**. | 12 cột, các lớp còn đóng |
| 2 | Câu được cắt thành token | GPT-2 cắt câu thành các đơn vị gọi là **token**, rồi thay mỗi token bằng số thứ tự của nó trong từ điển. Trong prompt này, mỗi chữ là một token. | sửa `rd-tokens` |
| 3 | Từ số thứ tự ra vector | Số thứ tự cho biết phải lấy **hàng nào** trong bảng embedding. Hàng đó có 768 số, và đó là vector đầu tiên của chữ "Oliver". | `rd-embed` |
| 4 | Thêm thông tin vị trí | Prompt có ba chữ "Oliver", lấy cùng một hàng nên ra cùng một vector. GPT-2 cộng thêm **vector vị trí** để ba chữ này khác nhau. | sửa `rd-position` |
| 5 | Residual stream | Từ đây, vector chạy một mạch qua 12 lớp tới output, và mỗi lớp cộng thêm một phần vào nó. Con đường này gọi là **residual stream**. | 12 cột, đường ngang sáng |
| 6 | Mỗi lớp có hai khối | Mở một lớp ra, ta gặp hai khối, Attention trước rồi tới MLP. Khối nào cũng **đọc vector trên đường rồi cộng** phần của mình vào. | sửa `why-layer-stack` |
| 7 | Chữ nào cũng có đường riêng | Không chỉ chữ cuối, chữ nào cũng có **một residual stream riêng** qua đủ 12 lớp. Cuối đường nào, GPT-2 cũng đoán chữ kế tiếp. | `rd-map` |
| 8 | Thông tin nằm ở chữ khác | Lúc đầu, vector của chữ "Oliver" cuối chỉ nói về chính nó. Muốn đoán "Window", nó phải **nhận thông tin từ đường của chữ khác**. | `ah-question` từ 1.3 |
| 9 | Chỉ Attention nhìn sang chữ khác | Trong hai khối, chỉ **Attention** mang được thông tin từ đường này sang đường khác. MLP tính tiếp trên vector của riêng từng chữ. | `rc-lanes` từ bài residual stream |
| 10 | Mỗi head có ba ma trận | Khối Attention gồm nhiều head. Trong ví dụ nhỏ ở bài Multi-Head của chương Transformer, mỗi head có **ba ma trận của riêng nó**. | `why-weights-head` |
| 11 | Thêm một ma trận W_O | Kết quả của ba head được ghép lại rồi nhân với **W_O**. Ma trận này gồm ba phần, mỗi head dùng một phần. | `why-weights-wo` |
| 12 | Một lớp có 12 head | GPT-2 small cũng vậy, nhưng khối Attention của mỗi lớp có **12 head**. Ma trận của mỗi head cũng lớn hơn nhiều so với ví dụ nhỏ. | `why-layer-heads` |
| 13 | Xếp 12 head chồng lên nhau | Xếp 12 head của một lớp chồng lên nhau thành **một cột**. Cả 12 cùng đọc residual stream, rồi 12 kết quả được cộng trở lại. | `why-layer-stack` |
| 14 | 144 attention head | Lặp lại cột đó cho 12 lớp, ta có cả con đường của chữ "Oliver" với **144 attention head**. Mỗi head tự chọn nhìn lại chữ nào trong prompt. | 12 cột, mở hết |
| 15 | Head nào nhìn vào "Window" | Tô đậm những head nhìn nhiều vào hai chữ "Window". Đậm nhất là head 10 của lớp 7, gọi tắt là **head 7.10**, cả lớp và head đều đếm từ 0. | 12 cột, tô theo mức chú ý đã đo |
| 16 | Đã biết và chưa biết | Ta đã biết chữ "Oliver" qua những đâu, và head 7.10 nhìn vào "Window". Còn **bên trong ô này tính gì** thì chưa biết. | 12 cột mờ, ô 7.10 kéo ra hộp trống |
| 17 | Nguồn | giữ | `rd-sources` |

## Bài 1.3, 14 trang

| # | Tiêu đề | Câu dẫn | Hình |
|---|---|---|---|
| 1 | Phóng to head 7.10 | Bên trong ô vừa chọn là bốn ma trận, chia làm hai việc. **Hai ma trận chọn chữ để nhìn**, hai ma trận còn lại mang thông tin về. | sửa `why-head-zoom` |
| 2 | Query của chữ "Oliver" | Ta bắt đầu từ chữ "Oliver" đứng cuối prompt. Vector của nó nhân với W_Q ra **query** gồm 64 số, cho biết chữ này đang tìm gì. | `why-head-query` |
| 3 | Key của các chữ đứng trước | Vector của từng chữ đứng trước nhân với W_K. Mỗi chữ nhận một **key** gồm 64 số, để query của "Oliver" so với nó. | `why-head-key` |
| 4 | Điểm chú ý | Nhân query của "Oliver" với key của từng chữ, ta được **điểm chú ý**. Hai chữ "Window" có điểm cao nhất, các chữ khác thấp hơn hẳn. | `why-head-choose` |
| 5 | Từ điểm ra mức chú ý | Softmax đổi các điểm thành **mức chú ý**, là những số từ 0 đến 1 và cả prompt cộng lại bằng 1. Hai chữ "Window" nhận 0.96. | sửa `why-head-choose`, gộp ý của `why-look` |
| 6 | Value của các chữ đứng trước | Chọn xong chữ để nhìn, head sang việc thứ hai. Vector của từng chữ đứng trước nhân với W_V ra **value**, là thông tin chữ đó gửi đi. | `why-head-value` |
| 7 | Trộn value theo mức chú ý | Mỗi value được nhân với **mức chú ý** của chữ đó, rồi tất cả cộng lại thành một vector. Chữ được nhìn nhiều thì góp nhiều. | `why-head-mix`, bản thấp |
| 8 | Chỉ còn hai chữ "Window" | Mức chú ý của các chữ khác gần bằng 0, nên chúng hầu như không góp gì. Vector vừa trộn **gần như chỉ mang thông tin của "Window"**. | `why-head-only`, bản thấp |
| 9 | Nhân với ma trận W_O | Vector vừa trộn có 64 số, chưa cộng được vào residual stream có 768 số. Phần W_O của head này **đổi nó thành 768 số**. | `why-head-out` |
| 10 | Cộng vào residual stream | Quay lại con đường của chữ "Oliver". Head 7.10 **cộng 768 số này** vào vector trên đường, rồi vector mới chạy tiếp tới các lớp sau. | sửa `why-head-bring` |
| 11 | Trọn một head | Đọc từ trái sang phải là trọn việc của head 7.10. Nó chọn "Window" bằng query và key, rồi mang thông tin về bằng value và W_O. | vẽ mới, bốn ma trận cùng sáng |
| 12 | Output sai, head vẫn nhìn đúng | Ở bài 1.1 có prompt làm GPT-2 đoán nhầm "Bridge". Cũng ở prompt đó, head 7.10 **vẫn nhìn đúng "Window"**, điều mà output không cho ta biết. | `why-look-wrong` |
| 13 | Đã biết và chưa biết | Ta đã tính xong head 7.10, và điểm cao rơi đúng vào "Window". Nhưng nhìn 64 số thì **không thấy vì sao lại khớp**. | vẽ mới, query cạnh key của "Window" |
| 14 | Nguồn | Các số trong bài được đo ở head 7.10 của GPT-2 small. Cách chia head thành hai việc lấy từ các nguồn sau. | `ah-sources` |

## Bài 1.4, 13 trang

| # | Tiêu đề | Câu dẫn | Hình |
|---|---|---|---|
| 1 | Cả head trong một bảng | Trải phép tính của head 7.10 thành một bảng, mỗi chữ một hàng. Bước nào cũng có số, nhưng **không số nào có tên**, nên khó thấy vì sao nó chọn "Window". | sửa `ah-real-board` |
| 2 | Thay bằng ba số có tên | Ta giữ nguyên bảng, chỉ thay mỗi vector bằng **ba số có tên**. Chúng cho biết vector mang bao nhiêu "Oliver", "Window" và "went". | `ah-board`, gộp `ah-toy` |
| 3 | "Oliver" đang tìm gì | Trong ví dụ này, ta chọn W_Q sao cho chữ "Oliver" tìm một cái họ. Số đầu của query bằng 2, nghĩa là **"tôi đang tìm một cái họ"**. | `ah-query` |
| 4 | "Window" cho biết nó là gì | W_K làm cho key dùng cùng cách đặt tên với query. Số đầu trong key của "Window" cũng bằng 2, nghĩa là **"tôi là một cái họ"**. | `ah-key` |
| 5 | Khớp thì điểm cao | Query và key của "Window" có số lớn ở **cùng một chỗ**, nên nhân ra 4. Các chữ khác ra 0, vì vậy "Window" nhận 0.85 mức chú ý. | `ah-score`, gộp `ah-softmax` |
| 6 | Key và value khác nhau ở đâu | Key và value của "Window" tính từ cùng một vector nhưng nói hai chuyện. Key để **được tìm thấy**, value để **được mang về**. | `ah-key-value`, gộp `ah-value` |
| 7 | Phần mang về gần như toàn "Window" | Nhân mỗi value với mức chú ý rồi cộng bốn hàng lại. Vì "Window" được nhìn nhiều nhất, kết quả **gần như toàn là "Window"**. | `ah-sum`, gộp `ah-mix` |
| 8 | "Oliver" giờ mang "Window" | Cộng phần mang về vào vector của chữ "Oliver" cuối. Ô "Window" từ 0 thành 1.70, nên chữ này giờ **mang thông tin về họ của mình**. | `ah-write`, gộp `ah-out` |
| 9 | Nếu nhìn mọi chữ như nhau | Để kiểm xem việc chọn có cần không, ta cho head nhìn bốn chữ như nhau. "Window" chỉ còn 0.50 và **bị "Oliver" lấn át**. | `ah-no-choice` |
| 10 | Nếu nhìn mà không mang về | Giờ giữ việc chọn và bỏ việc mang về. Head vẫn nhìn đúng "Window", nhưng vector của "Oliver" **y như lúc đầu**. | `ah-no-carry` |
| 11 | Không nhìn được chữ đứng sau | Khi đọc "Window", head **không được nhìn hai chữ đứng sau**. Lúc train, GPT-2 phải đoán chữ kế tiếp nên không được xem trước đáp án. | `ah-mask` |
| 12 | Đã biết và chưa biết | Một head chỉ mang về thứ đã có ở chữ khác. Ngay sau nó còn khối MLP, và ta chưa biết **khối này thêm được gì**. | sửa `ah-known`, ghi rõ ví dụ đã cho sẵn "Window" là họ, head thật nhận ra bằng cách khác (chương 3) |
| 13 | Nguồn | Bảng ở trang đầu được đo trên GPT-2 small, các bảng sau do khóa học đặt ra. Cách tính của attention lấy từ các nguồn sau. | `ah-sources` |

## Bài nhận nội dung

- **1.7 Residual stream:** bỏ `rc-read-write` và trang giới thiệu tên vì 1.2 đã dạy, chuyển `rc-lanes` đi. Thêm một trang nhắc lại bằng hình 12 cột: phần lớp 4 cộng vào vẫn còn trên đường khi tới lớp 7.
- **1.8 Logit:** nhận ba trang đo riêng head 7.10, đặt sau `rc-credit`, theo thứ tự lý do trước, phép đo sau: `why-head-push` nêu câu hỏi, `why-head-score` tính +1.02, `why-head-total` cộng cả 144 head.

## Trang bỏ hẳn

| Trang | Đã có ở đâu |
|---|---|
| `why-heads`, `ah-twelve`, `ah-name` | 1.2 trang 13 đến 15 |
| `why-look` | 1.3 trang 5. Lab đang dùng hình này nên id và hình vẫn giữ trong code |
| `why-head-opposite` | bài 2.7 mở đầu bằng đúng chuyện này |
| `why-off` | bài 4.1 kể đầy đủ hơn. Hàng "tắt năm head ngẫu nhiên" chuyển sang đó nếu bài chưa có |
| `why-known`, `rd-known`, `ah-recap`, `ah-real` | thay bằng trang kết mới của từng bài |
| `rd-768`, `rd-layers`, `rd-two-blocks`, `rd-shape` | 1.2 trang 6, 7, 9 và bài 1.7 |
| `rd-logit`, `rd-softmax`, `rd-every` | bài 1.8 và 1.2 trang 7 |

# Risks

- **Đổi số bài.** Khoảng 40 chỗ ghi "bài 1.x". "Bài 1.3" không thay máy móc được, vì có chỗ nói về bảng tính tay (thành 1.4), có chỗ nói về phép tính của head (giữ 1.3), có chỗ nói cách gọi tên (thành 1.2). Phải đọc từng chỗ.
- **Code dùng chéo.** `ContextVisuals`, `BlockVisuals`, `QkOvVisuals`, `LensVisuals` và lab 1.9 lấy hình hoặc số từ ba bài này. Chỉ xóa hình sau khi grep không còn nơi dùng.
- **Số liệu.** Số nào lên hình mới thì đo lại trên GPT-2 small, kể cả số do subagent báo. Không lấy lại từ báo cáo.
- **Thay đổi chưa commit của người dùng** ở `0.1-why-deep-learning.vi.mdx` không được chạm vào.

# Implementation outline

1. Kiểm bản đang có (kiểu, test, build), rồi commit riêng hai phần: bài Multi-Head của chương Transformer, và bài 1.1 hiện tại. Đây là mốc để quay lại.
2. Làm hình dùng chung trong `StreamMap.tsx` và `HeadBox.tsx`. Đo lại số.
3. Ba subagent viết song song, mỗi người một bài và một file hình riêng: 1.2 (`ReadingVisuals`), 1.3 (`HeadBoxVisuals` mới), 1.4 (`HeadVisuals`). Phần kết của 1.1 đi cùng 1.2.
4. Sửa 1.7 và 1.8, đổi tên file, mục lục, số bài và mọi chỗ trỏ ngược.
5. Xóa hình và trang không còn nơi dùng.
6. Một subagent mới, chưa biết plan, đọc 1.1 trang 20 tới hết 1.4 bằng ảnh chụp. Sửa theo báo cáo.
7. Kiểm lần cuối, cập nhật `wiki/log.md` và `wiki/concepts/` nếu số bài được nhắc, rồi commit. Không push.

# Verification

- Mỗi trang của 1.1 đến 1.4, 1.7, 1.8 được xem bằng ảnh chụp 1280 × 900: không chữ đè, không chữ bị cắt, nút Tiếp theo nằm trong màn hình.
- 24 trang đầu của 1.1 so ảnh trước và sau, không khác.
- `npm run verify` qua hết. Không còn "bài 1.x" trỏ sai và không còn slide không ai dùng.
- Không khái niệm nào trong bảng khung xuất hiện trước bài dạy nó, trừ các nhãn hình ở 1.1 trang 24 đã được giữ nguyên.

# Execution log

- 2026-12-29: Tạo plan từ ba báo cáo của subagent. Người dùng duyệt.
- 2026-12-29: Commit hai mốc trước khi viết lại. Đo lại mọi số của head 7.10 trên GPT-2 small, khớp với số đang có trong bài.
- 2026-12-29: Vẽ `StreamMap.tsx` và `HeadBox.tsx`. Ba subagent viết 1.2 (kèm phần kết 1.1), 1.3 và 1.4. Tôi đổi số bài, sửa 1.7, 1.8, các chỗ trỏ ngược và xóa hình không còn dùng.
- 2026-12-29: Một subagent chưa biết plan đọc thử bằng ảnh chụp. Đã sửa các mâu thuẫn họ tìm ra.

# Khác với plan

- 1.8 nhận bốn trang thay vì ba. Trang "Token được tăng nhiều nhất" được tách riêng để mỗi trang một ý. Id mới là `lo-head-*`.
- 1.3 trang 3 và 6 đổi "các chữ đứng trước" thành "từng chữ", vì chữ "Oliver" cuối cũng nhìn chính nó.
- Tiêu đề có "W_O" đổi thành "Thêm ma trận thứ tư" và "Từ 64 số về 768 số", vì tiêu đề không hiện được chỉ số dưới.
- Phần đo head 7.10 ở 1.8 gọi là "logit" thay cho "điểm", để không lẫn với điểm chú ý ở 1.3.
- `ah-question` và `rc-lanes` được vẽ lại thành `rd-other-word` và `rd-lanes`, cùng hình với trang 7 của 1.2.
- Hàng "tắt năm head ngẫu nhiên" không cần chuyển, vì bài 4.1 đã có.

# Sửa sau khi xong, theo góp ý của người dùng

- 1.2 từ 17 lên 22 trang. Thêm trang chốt "Bộ phận đầu tiên ta tìm được" (`rd-first-step`, chỉ có chữ) sau trang về Attention. Thêm bốn trang trước "Head nào nhìn vào Window" để tính mức chú ý của head 7.10: `rd-score-one`, `rd-score-all`, `rd-softmax`, `rd-measure`.
- 1.3 từ 14 lên 21 trang. Thêm trang "Shape của bốn ma trận" (`hb-shape`) sau trang 1, rồi trang "Cách kiểm tra một head" (`hb-plan`) nêu ba bước trước khi tính. Hình có vector cột ở từng chỗ trên đường, ô chưa tính ghi `??`, và `hb-route` dùng lại hình đó với các ô đã điền. Hai trang `hb-best` và `hb-worst` nêu hai kết quả có thể xảy ra, `hb-push` cho biết head 7.10 rơi vào trường hợp tốt. "Điểm chú ý" và "Từ điểm ra mức chú ý" gộp thành một trang nhắc lại (`hb-look`), vì phép tính đã làm ở 1.2.
- Trang cuối của 1.2 (`rd-inside`) không hỏi "bên trong ô tính gì" nữa mà hỏi head 7.10 góp bao nhiêu vào output, vì output là tổng của embedding, mọi head và mọi MLP. 1.3 mở đầu bằng câu hỏi đó và trả lời bằng bốn trang `hb-route` (nhắc lại đường từ input tới output), `hb-gain`, `hb-push` (cùng một hình bảng unembedding), `hb-share`: 1.02 trong 15.98 điểm. 1.8 còn 17 trang, bỏ `lo-head-push` vì đã chuyển sang 1.3, chỉ giải thích từng bước tính ra 1.02.
- `hb-known` ở cuối 1.3 bỏ hai bảng 64 số. Trang này giờ hỏi head 7.10 chọn "Window" theo quy tắc nào, và đưa ba quy tắc cùng khớp với prompt. 1.4 dựng một head tính tay theo quy tắc "tìm một cái họ", 2.2 đo ra quy tắc thật là chữ đứng ngay sau "Oliver".

# Kết quả kiểm

- Mỗi trang của 1.1 đến 1.5, 1.7, 1.8 được mở ở 1280 × 900 và đo tự động: không chữ đè, không chữ tràn hình, nút nằm trong màn hình.
- Khung bài của 24 trang đầu bài 1.1 chỉ khác số trang.
- `tsc`, 198 test, build và kiểm số liệu catalog đều qua. Mọi slide đều có bài dùng.
