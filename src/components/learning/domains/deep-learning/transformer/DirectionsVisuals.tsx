// Lesson 1.5.24: where to start doing research (AIO2026 section 3.9 and table 1)
import { B, Box, Chain, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from './kit';

type Mark = [number, string, ToneName];
function Timeline({ items }: { items: Mark[] }) {
  return (
    <Fig h={items.length * 50 + 10} label="Các mốc theo năm, từ trên xuống dưới">
      <path d={`M 250 14 V ${items.length * 50 - 6}`} stroke="#B8C4D4" strokeWidth="3" />
      {items.map(([year, text, tone], i) => (
        <g key={year}>
          <T x={222} y={36 + i * 50} anchor="end" size={18} weight={800} color={DEEP_BLUE}>{year}</T>
          <circle cx="250" cy={30 + i * 50} r="8" fill={TONES[tone].stroke} />
          <T x={278} y={36 + i * 50} anchor="start" size={16} weight={600}>{text}</T>
        </g>
      ))}
    </Fig>
  );
}

function Open() {
  const items: Array<[string, string, string, ToneName]> = [
    ['Context dài không dùng hết', 'Mô hình nhận được 1 triệu token', 'nhưng vẫn bỏ sót thông tin bên trong', 'blue'],
    ['Trạng thái cố định hay quên', 'Kiến trúc lai rẻ hơn nhiều', 'nhưng tra lại chi tiết còn kém', 'violet'],
    ['RL khi không có đáp án', 'Toán và code chấm điểm được', 'còn viết văn hay tư vấn thì khó chấm', 'orange'],
  ];
  return (
    <Fig h={306} label="Ba bài toán còn mở">
      {items.map(([t, a, b, tone], i) => (
        <g key={t}>
          <Box x={60} y={10 + i * 100} w={310} h={80} t={t} tone={tone} strong size={16} />
          <T x={400} y={44 + i * 100} anchor="start" size={16} weight={600}>{a}</T>
          <T x={400} y={70 + i * 100} anchor="start" size={16} weight={700} color={TONES[tone].text}>{b}</T>
        </g>
      ))}
    </Fig>
  );
}

function Recipe() {
  return (
    <Fig h={300} label="Chọn một bài toán, tái lập kết quả ở quy mô nhỏ, tìm chỗ sai rồi thử sửa">
      <Chain x={110} y={8} w={330} h={50} gap={28} size={16} items={[['Chọn một bài toán mở', 'sky'], ['Tái lập một bài báo ở quy mô nhỏ', 'green'], ['Tìm chỗ phương pháp hỏng', 'orange'], ['Thử một thay đổi nhỏ', 'blue']]} />
      {['trong bảng ở các slide trước', 'dùng mô hình đã công bố', 'thử input dài hơn, bit thấp hơn, dữ liệu khác', 'so với kết quả vừa tái lập'].map((t, i) => <T key={t} x={466} y={39 + i * 78} anchor="start" size={15} weight={600} color={MUTED}>{t}</T>)}
    </Fig>
  );
}

function Trends() {
  const rows: Array<[string, string, string, ToneName]> = [
    ['Giảm chi phí tính và bộ nhớ', 'từ MLA, MoE tới sparse attention', '', 'green'],
    ['Các nhánh hòa vào nhau', 'kiến trúc được thiết kế cùng cách phục vụ', '', 'violet'],
    ['Transformer không bị thay hẳn', 'nó được kết hợp với các lớp khác', '', 'blue'],
  ];
  return (
    <Fig h={260} label="Ba xu hướng chung">
      {rows.map(([t, a, , tone], i) => (
        <g key={t}>
          <Box x={60} y={8 + i * 84} w={330} h={64} t={t} tone={tone} strong size={16} />
          <T x={420} y={46 + i * 84} anchor="start" size={16} weight={600}>{a}</T>
        </g>
      ))}
    </Fig>
  );
}

export const DIRECTIONS_SLIDES = {
  'dr-time-early': slide(<>Các mốc chính từ 2017 đến 2022.</>, <Timeline items={[
    [2017, 'Transformer', 'blue'], [2018, 'GPT và BERT, hai cách dùng hai nửa của Transformer', 'sky'],
    [2020, 'Scaling laws, GPT-3 với 175 tỉ tham số, Vision Transformer', 'orange'], [2021, 'CLIP nối ảnh với text, LoRA giảm chi phí tinh chỉnh', 'green'],
    [2022, 'Chinchilla, FlashAttention, InstructGPT', 'violet'],
  ]} />),
  'dr-time-late': slide(<>Các mốc chính từ 2023 đến 2026.</>, <Timeline items={[
    [2023, 'LLaVA, DPO, Mamba', 'green'], [2024, 'MLA trong DeepSeek-V2, Mixtral, o1', 'orange'],
    [2025, 'DeepSeek-R1, Native Sparse Attention, Qwen3-Next, Kimi Linear', 'violet'], [2026, 'DeepSeek-V4, Mamba-3', 'blue'],
  ]} />),
  'dr-map': slide(<>AIO2026 chia nghiên cứu về Transformer thành <B>tám nhánh</B>. Bạn đã gặp cả tám trong các node trước.</>, (
    <Table head={['Nhánh', 'Câu hỏi chính', 'Xem ở bài']} rows={[
      ['Thiết kế block', 'Làm attention rẻ và nhìn xa hơn', 'Thiết kế bên trong block'], ['Mixture of Experts', 'Nhiều tham số mà mỗi từ chỉ dùng một ít', 'Mixture of Experts'],
      ['Scaling', 'Dùng bao nhiêu tham số và dữ liệu', 'Scaling và pre-training'], ['Post-training', 'Dạy mô hình làm theo yêu cầu và suy luận', 'Post-training và reasoning'],
      ['Inference', 'Chạy nhanh và tốn ít bộ nhớ', 'Inference và serving'], ['Vision và multimodal', 'Đưa ảnh và âm thanh vào', 'Vision và multimodal'],
      ['Hiểu Transformer', 'Bên trong mô hình đang làm gì', 'Hiểu Transformer'], ['Kiến trúc thay thế', 'Thay attention bằng thứ rẻ hơn', 'Kiến trúc thay thế và lai'],
    ]} />
  )),
  'dr-cheap': slide(<>Không phải nghiên cứu nào cũng cần cụm GPU lớn. Vài công trình có ảnh hưởng đã làm trên <B>mô hình có sẵn</B>.</>, (
    <Table head={['Công trình', 'Đã làm gì', 'Vì sao rẻ']} rows={[
      ['StreamingLLM', 'Phát hiện attention sink', 'Quan sát mô hình đã công bố'],
      ['Wanda', 'Cắt bỏ trọng số', 'Không cần train lại'],
      ['Lost in the Middle', 'Đổi vị trí câu trả lời trong input', 'Chỉ cần chạy mô hình'],
      ['DPO', 'Viết lại mục tiêu của RLHF', 'Không cần reward model và vòng lặp RL'],
    ]} />
  )),
  'dr-table-a': slide(<>Theo AIO2026, mỗi nhánh có <B>một bài toán mở</B> và một chỗ để bắt đầu. Đây là bốn nhánh đầu.</>, (
    <Table size={13.5} head={['Nhánh', 'Bài toán mở', 'Bắt đầu từ', 'Tài nguyên']} rows={[
      ['Thiết kế block', 'Nén KV cache mà không mất thông tin, dùng được context dài thật', 'Thử YaRN trên mô hình nhỏ, đánh giá bằng RULER', 'Trung bình'],
      ['Mixture of Experts', 'Chọn expert ổn định khi có rất nhiều expert', 'Phân tích cách chọn expert của một MoE nhỏ', 'Trung bình đến cao'],
      ['Scaling', 'Diffusion LM so với đoán từng từ, optimizer thay AdamW', 'Đo scaling ở quy mô nhỏ, so Muon với AdamW', 'Cao'],
      ['Post-training', 'RL cho tác vụ không có đáp án, suy luận ngắn hơn', 'GRPO, DPO, LoRA trên mô hình dưới 2 tỉ tham số', 'Thấp đến trung bình'],
    ]} />
  )),
  'dr-table-b': slide(<>Bốn nhánh còn lại. <B>Thấp</B> nghĩa là một GPU phổ thông và mô hình đã công bố, <B>Cao</B> là cần cụm GPU.</>, (
    <Table size={13.5} head={['Nhánh', 'Bài toán mở', 'Bắt đầu từ', 'Tài nguyên']} rows={[
      ['Inference', 'Bỏ token khỏi KV cache mà không làm hỏng các bước sau', 'Tái lập StreamingLLM, SnapKV hoặc Wanda', <B key="1">Thấp</B>],
      ['Vision và multimodal', 'Giảm số token của ảnh, vừa hiểu vừa tạo ảnh', 'Train một lớp nối nhỏ kiểu LLaVA', 'Trung bình'],
      ['Hiểu Transformer', 'Lời giải có trung thực không, vì sao không dùng hết context', 'Tìm induction head, lặp lại Lost in the Middle', <B key="2">Thấp</B>],
      ['Kiến trúc thay thế', 'Tra lại chính xác với trạng thái cố định, tỉ lệ lớp attention', 'Train mô hình lai nhỏ trên bài tra cứu tổng hợp', 'Trung bình'],
    ]} />
  )),
  'dr-open': slide(<><B>Ba bài toán</B> đáng chú ý nhất theo AIO2026.</>, <Open />),
  'dr-recipe': slide(<>Một cách bắt đầu vừa sức là <B>tái lập trước, cải tiến sau</B>.</>, <Recipe />),
  'dr-trends': slide(<>Nhìn cả tám nhánh, có thể thấy <B>ba xu hướng</B>.</>, <Trends />),
  'dr-sources': slide(<>Các nhận định trong node này là của tài liệu AIO2026.</>, <Sources items={[
    ['AIO2026, Module 6', 'Mục 3.9 và bảng các hướng nghiên cứu'], ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Brown và cộng sự, 2020', 'GPT-3'], ['Hoffmann và cộng sự, 2022', 'Chinchilla'],
    ['Rafailov và cộng sự, 2023', 'DPO'], ['Hsieh và cộng sự, 2024', 'RULER'],
  ]} />),
};
