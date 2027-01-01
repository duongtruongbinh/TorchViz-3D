---
title: "Phần mới trong Learning Lab: Jev, mô hình chỉ chọn đáp án"
status: implemented
created: 2026-12-31
updated: 2027-01-01
author: Claude Code
task: "Lên kế hoạch viết về Jev. Người dùng góp ý hai lần: Jev đứng riêng, không nối vào bài GPT-3; và là một phần lớn ngang hàng với Machine Learning, Deep Learning, không nằm trong Research Papers."
supersedes: []
---

# Goal

Một phần mới trong Learning Lab, ngang hàng với Machine Learning và Deep Learning, trả lời một câu hỏi: **khi chỉ cần chọn một trong vài đáp án, mô hình có cần viết chữ không?**

Học xong, người học:

- nói được Jev nhận gì, trả gì, và khác một LLM viết chữ ở đâu;
- tự lấy được xác suất của từng đáp án từ một LLM mở, chỉ với một lần chạy;
- biết khi nào tin được xác suất đó, và tự chỉnh cho nó sát thực tế hơn;
- dựng được luật "chắc thì nhận, không chắc thì chuyển" và tự chọn ngưỡng;
- chỉ ra được ba chỗ cách này hỏng.

# Lineage

- Chủ đề mới, không nối tiếp plan nào và không phụ thuộc vào [plan bài GPT-3](2026-12-31-gpt3-retrospective-lesson.md).
- Cách dựng một phần mới theo [plan khóa Mechanistic Interpretability](2026-12-26-llm-mechanistic-interpretability-course.md). Cách dẫn bài theo [plan 2026-12-29](2026-12-29-mech-interp-later-nodes-question-first.md), màu và chữ đậm theo [plan 2026-12-27](2026-12-27-learning-slide-focus.md), lab theo [plan code lab](2026-12-25-transformer-code-labs.md).

**Các bản trước của plan này:** bản đầu đặt Jev ở 1.5.54, sau hai lab của bài GPT-3. Bản hai đặt ở Research Papers 1.8. Người dùng bác cả hai: Jev là một phần riêng như Machine Learning, Deep Learning.

# Vị trí

Một domain mới tên **Jev**, id `jev`, đứng ngay sau LLM Mechanistic Interpretability. Có icon và màu riêng, và hiện trên Learning Home như các phần khác.

Người học chỉ cần biết LLM viết từng token. Softmax và temperature được nhắc lại ngay khi dùng, có dẫn về bài gốc trong chương Transformer.

# Những gì đã kiểm

## Jev là gì

| Điều | Nguồn | Loại |
|---|---|---|
| TypeSafe AI ra mắt ngày 15/9/2026 | Bài ra mắt | Hãng công bố |
| Nhận một đoạn thông tin và câu hỏi, trả xác suất cho từng đáp án, không viết chữ | Bài ra mắt, tài liệu | Hãng công bố |
| Bốn loại câu hỏi: Choice (tối đa 255 đáp án), Score (thang 2 đến 10 mức), Noul (có hay không), Box (vị trí trong ảnh) | Tài liệu | Hãng công bố |
| Train bằng cách hãng gọi là RLCD, học tăng cường để xác suất sát thực tế | Bài ra mắt | Hãng công bố, không có chi tiết |

## Kết quả đo

| Điều | Số | Nguồn |
|---|---|---|
| Nhanh hơn, rẻ hơn LLM lớn | 193.6 lần và 444.6 lần | Hãng tự đo |
| Nhanh hơn GPT-6 Astra (trung vị) | 194 lần khi hỏi 32 câu cùng lúc, 47 lần khi hỏi từng câu | Vals AI, độc lập |
| Khi làm giám khảo: giá và thời gian | Rẻ hơn GPT-6 277 lần, trung vị 0.15 giây | arXiv 2609.26550 |
| Mức chắc chắn có đi cùng độ đúng không | Dưới 0.6 thì đúng 55.1% (214 câu), bằng 1 thì đúng 97.8% (2332 câu) | arXiv 2609.26550 |
| Chắc thì nhận, không chắc thì chuyển cho GPT-6 | Chuyển 31% của 1610 cặp, đúng hơn GPT-6 0.9 điểm, tốn 41% chi phí | arXiv 2609.26550 |
| Câu phải tính hoặc suy luận | Kém GPT-6 từ 7 đến 28 điểm | arXiv 2609.26550 |
| Đảo thứ tự đáp án | Mất 27.0 đến 27.8% số câu vốn đúng; hỏi lại y nguyên thì mất 8.8 đến 9.2% | arXiv 2610.35826, 1700 câu khó |
| Xác suất lệch ở một số loại dữ liệu | ECE trung vị 0.028, nhưng Emotion 0.279 | arXiv 2609.37647 |
| LLM mở đọc xác suất của chữ cái A, B, C | Gemma 4 31B không train thêm 79.6, Jev 80.1; train thêm LoRA được 89.0 | arXiv 2610.17205, bộ đo do chính nhóm tác giả làm |

## Chỗ chưa chắc, các bài phải nói rõ

- Hãng **không công bố** kiến trúc, kích thước, dữ liệu train và weights của Jev. Trang "đọc xác suất từ LLM" mô tả cách các nhóm khác làm lại, **không** nói Jev làm như vậy bên trong.
- Phần lớn bài đo dùng bản 1.13. Tài liệu của hãng nay ghi 1.14.
- Các paper đều là preprint. Số "193.6 lần" và "444.6 lần" chỉ ghi kèm chữ "hãng tự đo".
- Con số 27% đo trên câu hỏi trình độ sau đại học và luật. Với câu dễ hơn thì thấp hơn (MMLU-Pro: 8.7 đến 10.2%).

# Hình neo

Một tin nhắn của khách, đi suốt cả phần:

```
"Giày giao trễ hai tuần, lại sai cỡ.     Đổi trả      ??
 Thẻ của tôi còn bị trừ hai lần 120 đô.  Giao hàng    ??
 Bên bạn tính xử lý sao?"                Thanh toán   ??
 Tin này thuộc phòng nào?
```

Đây là ví dụ trong tài liệu của Jev (trang Choice), có sẵn câu trả lời thật của jev-1.14.0: 0.35, 0.11, 0.54.

**Đổi so với lúc duyệt:** plan được duyệt dùng tin nhắn "Order #4411" của arXiv 2610.17205. Khi viết mới thấy các số 0.933, 0.001, 0.066 của tin đó là của Jeff-1.0-Large, một mô hình **đã train thêm**, không phải của Jev hay của LLM nguyên bản. Tin nhắn mới có số của chính Jev, và một tin mơ hồ thì thấy rõ vì sao cần chia xác suất. Tin #4411 chỉ còn dùng ở bài 3.2, ghi rõ là số của Jeff.

# Các chương và bài

Năm chương, 18 bài: 14 bài lý thuyết và 4 lab. Mỗi bài lý thuyết khoảng 6 đến 10 trang, mỗi trang một ý. Bài trước để lại một câu hỏi, bài sau mở bằng câu hỏi đó.

## Chương 1. Jev là gì

| Bài | Câu hỏi | Trả lời bằng |
|---|---|---|
| 1.1 Chọn đáp án có cần viết chữ không | Một tin nhắn, ba phòng, chọn một. Jev làm gì khác LLM? | Input và output của Jev. Hai trường hợp: đáp án nằm sẵn trong chữ, và phải tính mới ra |
| 1.2 Bên trong Jev và các bản làm lại (thêm ở Bản sửa 1) | Bên trong Jev có phải là một LLM không? | TypeSafe nói gì, vì sao không biết bên trong vẫn dùng được, và các nhóm khác đã làm lại thế nào |
| 1.3 Bốn kiểu câu hỏi của Jev | Hỏi được những gì ngoài chọn một? | Choice, Score, Noul, Box, mỗi kiểu một ví dụ thật từ tài liệu |

## Chương 2. Lấy xác suất từ một LLM

| Bài | Câu hỏi | Trả lời bằng |
|---|---|---|
| 2.1 Xác suất đã có sẵn sau prompt | LLM có phải viết xong mới biết đáp án không? | Đọc điểm của A, B, C sau một lần chạy trên hình neo, chia lại cho tổng bằng 1. Số tự đo trên LLM mở |
| 2.2 Lab đọc xác suất của đáp án | Nhanh hơn viết ra bao nhiêu, có đúng bằng không? | Tự đo trên AG News |
| 2.3 Train một LLM để chọn giỏi hơn | LLM mở có theo kịp Jev không? | 79.6 so với 80.1; train thêm LoRA được 89.0. Phần nào của Jev chưa ai biết |

## Chương 3. Xác suất có đáng tin không

| Bài | Câu hỏi | Trả lời bằng |
|---|---|---|
| 3.1 Nói 0.93 thì đúng bao nhiêu | 0.93 nghĩa là gì? | 100 lần nói 0.93 nên đúng khoảng 93. Tính ECE bằng tay trên vài nhóm |
| 3.2 Làm dịu xác suất bằng temperature | Mô hình nói quá chắc thì sửa sao? | Tin #4411 của Jeff-1.0-Large, chia cho 1.52: 0.933 còn 0.842, đáp án không đổi |
| 3.3 Lab đo và chỉnh xác suất | Có hiệu quả trên dữ liệu thật không? | ECE trước và sau, đo trên phần dữ liệu chưa dùng để chỉnh |

## Chương 4. Dùng Jev trong hệ thống

| Bài | Câu hỏi | Trả lời bằng |
|---|---|---|
| 4.1 Chắc thì nhận, không chắc thì chuyển | Câu Jev không chắc có hay sai hơn không? | 55.1% so với 97.8%. Chuyển 31% thì đúng hơn GPT-6 0.9 điểm, tốn 41% chi phí |
| 4.2 Chọn ngưỡng | Ngưỡng 0.9 lấy ở đâu ra? | Thử trên khoảng 100 câu có đáp án. Tính cả phần may rủi: nguy cơ mất hơn hai điểm giảm từ khoảng 45% xuống 5% |
| 4.3 Nhanh và rẻ đến đâu | Hãng nói 193.6 lần, đo lại được bao nhiêu? | Số hãng tự đo cạnh số đo độc lập: 194 lần, 47 lần, 277 lần rẻ hơn, và mỗi số đo trong điều kiện nào |
| 4.4 Lab chuyển câu khó cho mô hình lớn | Tự dựng thì có lợi không? | Độ đúng theo tỉ lệ chuyển, so với chuyển ngẫu nhiên |

## Chương 5. Khi nào không nên dùng

| Bài | Câu hỏi | Trả lời bằng |
|---|---|---|
| 5.1 Câu phải tính mới ra | Không viết ra thì mất gì? | Kém GPT-6 7 đến 28 điểm. Việc nhiều bước: ALFWorld 35%, Qwen 54.5% (arXiv 2609.37647) |
| 5.2 Đảo thứ tự đáp án | Cùng câu hỏi, đổi chỗ A và C thì sao? | Mất 27.0 đến 27.8% câu vốn đúng, hỏi lại y nguyên thì 8.8 đến 9.2% |
| 5.3 Lab đảo thứ tự đáp án | Mô hình nhỏ có bị không, lấy trung bình có đỡ không? | Số câu đổi đáp án, trước và sau khi lấy trung bình |
| 5.4 Khi xác suất cũng sai | Có lúc nào nó sai mà vẫn rất chắc không? | ECE trung vị 0.028, riêng Emotion 0.279 |
| 5.5 Dùng Jev, LLM mở hay LLM viết chữ | Gặp một việc mới thì chọn gì? | Điền đủ hình neo và trả lời câu hỏi của cả phần |

# Lab

**Dữ liệu thật, không train.** Qwen2.5-0.5B-Instruct và Llama-3.2-1B-Instruct, AG News (tin tức, 4 chủ đề). Cả ba đã có trong máy. Không gọi API của Jev: cần tài khoản trả tiền và gửi dữ liệu ra ngoài. Mỗi lab ghi rõ đây là cách làm lại, không phải Jev.

Bốn lab dùng chung một hàm đọc xác suất ở lab 2.2, lab sau chép lại đúng hàm đó.

**Chạy thử trước khi viết lab.** Chưa đo gì cả, nên phần trên là dự định. Chạy khi các lần train khác trên máy đã xong để không tranh CPU. Phép đo nào không cho khác biệt rõ thì đổi dữ liệu hoặc bỏ lab, và báo lại. Rủi ro lớn nhất là lab 4.4: nếu mô hình 1B không hơn hẳn mô hình 0.5B thì chuyển câu không có ích.

# File sẽ đổi

- Mới: `src/content/learning/jev/` (18 file MDX và `table-of-contents.ts`), `src/components/learning/domains/jev/` (component `JevVisual`, các bảng slide, `mdxComponents.ts`). Hình dùng lại `transformer/kit.tsx`, không viết bộ mới.
- Sửa để đăng ký phần mới: `src/core/learning/types.ts`, `src/content/learning/index.ts`, `src/content/learning/mdxComponents.ts`, `learningMdxRegistry.tsx`, `domainPresentation.ts`.
- Sửa test và tài liệu: `learningCatalog.test.ts` (20 phần, số bài, thứ tự), test số liệu và test chạy lab cho phần này, `wiki/concepts/learning-lab.md`, `wiki/log.md`, `wiki/reference/catalog-stats.md`.
- Không đụng: `0.1-why-deep-learning.vi.mdx`, hai file PDF trong `docs/reference/`, mọi file của bài GPT-3.

# Thứ tự

1. Tạo nhánh `feat/jev-course` từ main, trong một git worktree riêng để không lẫn với phần GPT-3 đang làm dở.
2. Đăng ký phần mới, viết **chương 1** (2 bài). Dừng để người dùng xem cách trình bày.
3. Chạy thử cả bốn lab, ghi số vào plan này.
4. Viết chương 2 đến 5 theo góp ý ở bước 2. Bài chưa viết xong thì không hiện là đã có.
5. Kiểm tra, cập nhật wiki, ghi lại thay đổi.

Các paper mới đọc phần chính. Trước khi viết 2.3, 4.2 và 5.1 phải đọc kỹ phần tương ứng của arXiv 2610.17205, 2609.26550 và 2609.37647.

Nhánh này và nhánh GPT-3 cùng sửa số đếm bài, nên nhánh merge sau phải sửa lại vài dòng đó. Commit và push chỉ khi được đồng ý.

# Đã làm

**2026-12-31, chương 1.** Bài 1.1 và 1.2, mỗi bài 14 trang. Plan ghi khoảng 6 đến 10 trang; hai bài dài hơn vì mỗi trang chỉ giữ một ý. Đã đăng ký phần Jev trên trang chính, 15 bài còn lại hiện là chưa có nội dung. Tài liệu của Jev có sẵn câu trả lời thật cho cả bốn kiểu câu hỏi nên không phải nghĩ ra ví dụ. Những gì là minh họa (câu trả lời của LLM ở trang 2 và 3, phép tính tiền hoàn ở trang 10) đều ghi rõ trên hình.

# Bản sửa 1: dẫn vào Jev từ chỗ phải chọn

Người dùng xem chương 1 rồi hỏi lần lượt: Jev có phải là đổi output của LLM không, bên trong có phải là LLM không, không biết bên trong sao vẫn nhiều người dùng, đã ai build lại chưa, và Jev có phải là một decision gate đặt trước hoặc sau LLM không. Yêu cầu: dựng lại flow dẫn vào Jev, nói rõ chưa biết TypeSafe build gì bên trong, nhưng nhiều bên đã triển khai theo kiểu Jev. Thứ tự mới đi theo đúng các câu hỏi đó.

**Bài 1.1, 14 trang.** Mở bằng một ứng dụng có LLM viết trả lời khách, trước và sau LLM có hai chỗ chương trình phải chọn. Xem kỹ chỗ thứ nhất bằng tin nhắn neo, rồi tới Jev. Trang Jev là gì hiện luôn xác suất, không để `??`, theo yêu cầu của người dùng. Cuối bài điền lại cả hai chỗ: Jev chọn, LLM vẫn viết. Câu hỏi để lại: bên trong Jev có phải là một LLM không.

**Bài 1.2 mới, `jev-inside-and-rebuilds`, 13 trang.** Hai khả năng về bên trong; TypeSafe nói gì; một gợi ý trong tài liệu; kiểm từ bên ngoài; cái giá của hộp kín; đọc xác suất từ một LLM; kết quả; chỗ Jev vẫn hơn; bốn hướng làm lại; điền lại hình hai khả năng; ba cách lấy một lựa chọn; câu hỏi cho bài sau; nguồn.

**Bài bốn kiểu câu hỏi** thành 1.3. Trang cuối đổi câu hỏi, vì 1.2 đã nói có thể đọc xác suất từ LLM. Bài 2.3 giữ phần cách train, không lặp lại phần kết quả.

Những điều kiểm thêm:

| Điều | Nguồn |
|---|---|
| "Jev is neither small nor an LLM". Dữ liệu train: "We make all the data ourselves" | Hỏi đáp ở cuối bài ra mắt của TypeSafe |
| RLCD được vẽ là cách thứ ba để train tiếp một mô hình ngôn ngữ có sẵn, cạnh RLHF và RLVR. Không xác nhận Jev bắt đầu từ mô hình nào | Tài liệu, trang AI primer |
| Khuyên người dùng tự làm bộ đo cho việc của mình | Hỏi đáp ở cuối bài ra mắt |
| Gemma 4 31B không train thêm 79.6, Jev 80.1, train thêm trên 261 561 câu 89.0. Đây là điểm gộp độ đúng và độ khớp xác suất, 79.6 đã chỉnh temperature (trước đó 72.9), để dành cho bài 2.3. Bài 1.2 dùng tỉ lệ đúng: bảy bộ chọn đáp án, Gemma 4 31B 88.4, Jev 88.0; sáu bộ kiến thức, 88.2 và 92.9 | arXiv 2610.17205v2 |
| Một bảng xếp hạng công khai có khoảng 150 mô hình kiểu Jev, xem ngày 23/10/2026. Clef của Cloudflare, Nimble của Bespoke Labs | arXiv 2611.15592 |
| Đọc thẳng từ LLM, không train | AnyJev, Nokia, arXiv 2610.00831 |
| Bắt đầu từ encoder 380 triệu tham số | UltraBERT-JEV, arXiv 2611.17867 |
| Chọn từ âm thanh | Qwen-Audio-Jev (Alibaba) và Optio-Audio-Jev (Idiap), arXiv 2612.04027 |

# Bản sửa 2: dựng lại cả khóa, mỗi bài một lab

Người dùng yêu cầu (2026-12-31): "redesign và bổ sung lại toàn bộ bài Jev. Nhờ các subagent hỗ trợ. Phải thật hay, ấn tượng, chỉn chu, đi vào trọng tâm. Thảo luận và demo cách nó thay thế LLM, các bài toán classification hoặc đưa ra quyết định, mỗi bài 1 lab demo", và giao tự phân việc, tự thực hiện trong hai tiếng họ đi vắng. Bản này thay cho danh sách bài ở trên. Commit và push vẫn phải hỏi.

**Trọng tâm mới:** ở đâu trong một chương trình đang gọi LLM có thể thay bằng một lần chọn, được gì, và mất gì.

Bốn chương, 9 bài, mỗi bài đi kèm một lab, tổng 18 mục.

| Mục | Bài | Lab đi kèm | File hình |
|---|---|---|---|
| 1.1, 1.2 | Chọn đáp án mà không viết chữ | Hỏi một tin nhắn: viết ra so với chọn | `ChooseVisuals` |
| 1.3, 1.4 | Bên trong Jev và các bản làm lại | Đọc xác suất từ một LLM mở | `InsideVisuals` |
| 1.5, 1.6 | Bốn kiểu câu hỏi của Jev | Tự viết Choice, Noul, Score | `QuestionTypeVisuals` |
| 2.1, 2.2 | Thay LLM trong bài toán phân loại | Ba cách phân loại tin nhắn thật | `ClassifyVisuals` |
| 2.3, 2.4 | Thay LLM khi agent phải quyết định | Chọn công cụ cho agent | `AgentVisuals` |
| 3.1, 3.2 | Nói 0.93 thì đúng bao nhiêu | Đo và chỉnh xác suất | `CalibrationVisuals` |
| 3.3, 3.4 | Chắc thì nhận, không chắc thì chuyển | Chuyển câu khó cho cách mạnh hơn | `EscalateVisuals` |
| 4.1, 4.2 | Ba chỗ Jev chọn sai | Làm cho nó chọn sai | `LimitsVisuals` |
| 4.3, 4.4 | Ráp cả hệ thống | Một trợ lý chạy từ đầu đến cuối | `SystemVisuals` |

**Mỗi bài lý thuyết** khoảng 9 đến 13 trang, có đúng một trang tương tác: người học kéo hoặc bấm để thấy số thật thay đổi. **Mỗi lab** khoảng 6 đến 8 trang: trang đầu là hình cho biết dữ liệu, mô hình và điều sẽ thấy, rồi code ngắn kèm output đã chạy thật, trang cuối nhận xét và giới hạn.

**Lab** dùng LLM mở Qwen2.5-0.5B-Instruct và 1.5B-Instruct, dữ liệu thật, chạy trên CPU. Không gọi API của Jev. Mọi lab dùng chung một hàm `choose`.

**Chia việc:** bảy subagent, mỗi subagent giữ riêng một hoặc hai cặp bài và lab (chương 1 chia hai). Phần khung, hàm chung, 4.3, 4.4, ráp nối và kiểm tra do phiên chính làm. Sau đó có một lượt đọc lại độc lập về số liệu và về độ dễ hiểu.

## Đã làm ở bản sửa 2

- **Bài:** 9 bài lý thuyết, 11 tới 15 trang một bài, mỗi bài có một trang kéo hoặc bấm. 9 lab ngay sau, tất cả đã có output chạy thật.
- **Kết quả chính của các lab** (Qwen2.5-0.5B-Instruct nếu không ghi khác):

| Lab | Kết quả |
|---|---|
| 1.2 (lab API, bản sửa 3) | Jev 1.16.0, 500 khách, 188677 token, 0.0079 đô: AUC 0.905, 33/50 khách điểm cao nhất đã rời đi. Logistic regression train trên 100 khách cũng 0.905; random forest train trên 2000 khách 0.986, 46/50. Output của Jev do người dùng chạy trên Colab ngày 2027-01-01. Chỉ hai cột khiếu nại và trạng thái (khiếu nại xếp trước, rồi tới tài khoản ngừng dùng) được 0.870. Nhóm chấm chỉ có 70 người rời đi nên AUC có thể lệch khoảng 0.05 |
| 1.4 | 158/200 bản tin xếp đúng mục |
| 1.6 | Score có tả từng mức: 1 sao 1.52, 5 sao 3.96. Chỉ ghi số mức: 2.10 và 2.43 |
| 2.2 | Chọn 79.0% không cần ví dụ. Mô hình bé train trên ví dụ vượt lên trong khoảng 100 tới 200 ví dụ mỗi mục |
| 2.4 | Chọn đúng công cụ 107/120. Khi không công cụ nào hợp thì chỉ nhận ra 15/40 |
| 3.2 | Nói từ 0.9 mà sai: 28/137 còn 4/70 sau khi chỉnh. ECE 0.204 còn 0.122 |
| 3.4 | Chuyển 30% thì từ 79.7% lên 92.3%, chuyển ngẫu nhiên chỉ 85.8% |
| 4.2 | Tính toán: chọn ngay 9/20, viết từng bước 19/20. Đảo thứ tự làm 70/100 câu đổi đáp án |
| 4.4 | 109/200 tin tự trả lời, 14 tin nhầm. Token phải viết từ 6367 còn 2897, ước tính từ 12 tin |

- **Soát số liệu:** hai lượt đọc độc lập, mở lại từng paper và trang tài liệu. Hầu hết số khớp. Các chỗ sửa là cách nói quá mức nguồn hoặc thiếu ngữ cảnh.
- **Soát độ dễ hiểu:** một lượt đọc như người mới, 17 góp ý, đã sửa hết và chụp lại trang.
- **Còn hạn chế:** không gọi Jev thật, số của Jev là số nguồn công bố. Vài thời gian chạy đo khi máy đang bận. Các paper đều là preprint, đo trên bản 1.13 và 1.14, trong khi bản mới nhất là 1.16.0.

# Bản sửa 3: rút gọn phần mở đầu

Góp ý của người dùng (2026-12-31): bài đầu hơi dài, cần tóm gọn để sang nhanh bài lý thuyết thứ hai; bỏ lab hỏi một tin nhắn vì không cần thiết; trang "Kiểm Jev từ bên ngoài" thiếu bối cảnh, chưa rõ bài toán là gì.

- Bài 1.1 từ 13 trang còn 7: hai chỗ phải chọn, LLM viết thừa, Jev là gì, trang bấm chạy để so (gộp số đo tốc độ), Jev lo hai lần chọn, câu hỏi bên trong Jev có phải LLM không (tách riêng theo góp ý sau), nguồn. Các ý bị bỏ (ngưỡng, việc hợp với Jev, chỗ đặt Jev) đã có ở 2.3, 3.3 và 4.3.
- Thay lab 1.2 cũ (hỏi một tin nhắn) bằng lab gọi API Jev thật cho một bài toán Data Science, theo đề xuất tiếp theo của người dùng: đăng ký, lấy key, gọi lần đầu, rồi đoán khách rời đi. Khóa vẫn là 18 mục.
  - Chọn churn, không chọn credit score: trên German Credit, Jev chỉ được AUC 0.581, CatBoost được 0.806 (arXiv 2612.09765, Bảng A.1).
  - Dữ liệu: Iranian Churn (UCI 563, CC BY 4.0), lấy từ một nhà mạng thật. Không dùng Telco Churn của IBM vì công ty trong đó là hư cấu. Bỏ 300 dòng trùng.
  - So với logistic regression train trên 20 tới 2000 khách đã có nhãn.
  - Cần API key của người dùng để có output thật. Trước đó các ô output của Jev để trống và test sẽ báo đỏ, không điền số đoán.
  - Theo góp ý 2027-01-01: phần lấy key thành hai trang có hình vẽ lại console, đăng ký rồi nạp tiền (Billing, Add credits), sau đó tạo key. Người dùng góp ý tiếp: giải thích cú pháp trước và tách nhỏ code, nên mỗi trang chỉ thêm một ý mới (khai báo, gửi và đọc, mở bảng, viết thành chữ, hỏi một khách, hỏi 500 khách). Lab từ 8 trang thành 12. Nguồn: ảnh giao diện của người dùng và https://help.typesafe.ai (không có credit miễn phí, số dư 0 thì không tạo được key, lỗi 402, credit không hoàn lại và hết hạn sau 12 tháng).
- Trang kiểm từ bên ngoài nói rõ bài toán: cửa hàng muốn giao việc chuyển tin cho Jev, nên cho nó làm lại 100 tin nhân viên đã chuyển rồi so từng dòng. Kèm số đo thật trên Banking77.

# Kiểm tra

- `npm run verify`, biome, so các slide cũ không đổi.
- Chạy nguyên văn code trên trang lab, so với số in trên trang.
- Chụp và xem từng trang ở hai chiều cao màn hình.
- Mỗi con số trên trang đối chiếu lại với nguồn.

# Nguồn

- TypeSafe AI, bài ra mắt: https://typesafe.ai/blog/introducing-system-one-models-and-jev
- Tài liệu Jev: https://docs.typesafe.ai/introduction
- Vals AI: https://www.vals.ai/blogs/independent-evaluation-of-jev
- JEV-as-a-Judge, Carnegie Mellon: https://arxiv.org/abs/2609.26550
- Selection bias, Tencent: https://arxiv.org/abs/2610.35826
- Đo trên 37 bộ dữ liệu, Đại học Bonn: https://arxiv.org/abs/2609.37647
- Releasing the Inner Jev, Harvard: https://arxiv.org/abs/2610.17205
