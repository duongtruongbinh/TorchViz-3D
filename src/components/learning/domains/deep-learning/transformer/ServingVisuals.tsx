// Lesson 1.5.20: inference and serving (AIO2026 section 3.5)
import { Arrow, B, Bars, Box, DEEP_BLUE, Down, Fig, Grid, MUTED, slide, Sources, T, Table, Tokens, TONES, Vec, type ToneName } from './kit';
import { quantize } from './researchNumbers';
import { ENC_R, show } from './transformerNumbers';

function Memory() {
  const rows = [['SRAM', '20 MB', '19 TB mỗi giây', 170, 'green'], ['HBM', '40 GB', '1.5 TB mỗi giây', 340, 'sky'], ['RAM của máy', 'hơn 1 TB', '12.8 GB mỗi giây', 510, 'gray']] as const;
  return (
    <Fig h={250} label="Bộ nhớ càng gần nhân tính toán thì càng nhỏ và càng nhanh">
      {rows.map(([t, size, speed, w, tone], i) => (
        <g key={t}>
          <Box x={340 - w / 2} y={14 + i * 76} w={w} h={62} t={t} sub={size} tone={tone} strong={i === 0} size={16} />
          <T x={640} y={51 + i * 76} anchor="start" size={16} weight={700} color={i === 0 ? TONES.green.text : MUTED}>{speed}</T>
        </g>
      ))}
    </Fig>
  );
}

function Tiles() {
  return (
    <Fig h={264} label="FlashAttention tính ma trận chú ý theo từng ô nhỏ vừa SRAM">
      <Grid x={150} y={34} rows={6} cols={6} cw={32} ch={32} gap={3} cell={(i, j) => ({ fill: i < 2 && j >= 2 && j < 4 ? '#7FB27A' : i < 2 && j < 2 ? '#CFE3CC' : '#EEF2F7' })} />
      <T x={254} y={22} size={15} weight={700}>ma trận n × n</T>
      <Arrow pts={[[298, 68], [530, 68]]} color={TONES.green.stroke} width={3} />
      <Box x={536} y={40} w={220} h={56} t="tính trong SRAM" tone="green" strong size={16} />
      <Down x={646} y1={100} y2={134} />
      <Box x={536} y={138} w={220} h={50} t="cộng vào kết quả" tone="sky" />
      <T x={646} y={216} size={14.5} weight={600} color={MUTED}>rồi bỏ ô đó, sang ô tiếp theo</T>
    </Fig>
  );
}

const REQ: ToneName[] = ['green', 'violet', 'orange'];
function Paged({ paged }: { paged: boolean }) {
  const cells = paged ? [0, 1, 0, 2, 1, 0, 2, 2, 0, 1, -1, -1, -1, -1, -1, -1] : [0, 0, 0, 0, -2, -2, -2, 1, 1, 1, -2, -2, 2, 2, 2, -2];
  return (
    <Fig h={206} label={paged ? 'Bộ nhớ chia thành khối nhỏ, yêu cầu nào cần thì lấy thêm' : 'Mỗi yêu cầu giữ sẵn một vùng lớn, phần lớn bỏ trống'}>
      <Grid x={98} y={20} rows={2} cols={8} cw={82} ch={52} gap={8}
        cell={(i, j) => { const r = cells[i * 8 + j]; return r >= 0 ? { t: `yêu cầu ${r + 1}`, fill: TONES[REQ[r]].fill, color: TONES[REQ[r]].text } : r === -2 ? { t: 'bỏ trống', fill: TONES.red.fill, color: TONES.red.text } : { t: 'còn trống', fill: '#F8FAFC', color: '#94A3B8' }; }} size={11.5} />
      <T x={450} y={174} size={15} weight={600} color={MUTED}>{paged ? 'ô còn lại dành cho yêu cầu mới' : 'giữ chỗ trước cho câu trả lời dài nhất có thể'}</T>
    </Fig>
  );
}

function Prefix() {
  return (
    <Fig h={262} label="Ba yêu cầu có chung phần hướng dẫn hệ thống nên dùng lại cache của phần đó">
      <Box x={240} y={8} w={420} h={52} t="Hướng dẫn chung cho mọi cuộc trò chuyện" tone="green" strong />
      <T x={680} y={40} anchor="start" size={14.5} weight={700} color={TONES.green.text}>tính một lần</T>
      {['Dịch câu này', 'Viết email', 'Giải bài toán'].map((t, i) => (
        <g key={t}>
          <Arrow pts={[[450, 64], [180 + i * 270, 128]]} color={TONES.green.stroke} />
          <Box x={80 + i * 270} y={132} w={200} h={46} t={t} tone="sky" />
          <Down x={180 + i * 270} y1={182} y2={206} />
          <Box x={105 + i * 270} y={210} w={150} h={42} t="trả lời" tone="plain" />
        </g>
      ))}
    </Fig>
  );
}

function Split() {
  return (
    <Fig h={250} label="Nhóm GPU prefill chuyển KV cache sang nhóm GPU decode">
      <Box x={300} y={6} w={300} h={42} t="Yêu cầu mới" tone="plain" />
      <Down x={450} y1={52} y2={78} />
      <Box x={250} y={82} w={400} h={50} t="GPU chuyên prefill" tone="orange" strong size={16} />
      <Down x={450} y1={136} y2={172} />
      <T x={466} y={160} anchor="start" color={DEEP_BLUE}>chuyển KV cache</T>
      <Box x={250} y={176} w={400} h={50} t="GPU chuyên decode" tone="sky" strong size={16} />
    </Fig>
  );
}

const KEEP = { window: (i: number) => i > 11, stream: (i: number) => i < 4 || i > 11, h2o: (i: number) => i > 11 || i === 2 || i === 6 || i === 9 };
function Evict() {
  const rows = [['Cửa sổ', KEEP.window, 'mất các token đầu'], ['StreamingLLM', KEEP.stream, 'giữ vài token đầu'], ['H2O', KEEP.h2o, 'giữ token được chú ý nhiều']] as const;
  return (
    <Fig h={214} label="Ba cách chọn token để giữ lại trong cache">
      {rows.map(([t, keep, note], r) => (
        <g key={t}>
          <T x={150} y={50 + r * 62} anchor="end" size={15.5} weight={800}>{t}</T>
          {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={166 + i * 30} y={28 + r * 62} width="25" height="34" rx="7" fill={keep(i) ? (i > 11 ? '#6C9BCB' : '#F0A04B') : '#EEF2F7'} />)}
          <T x={664} y={50 + r * 62} anchor="start" size={14.5} weight={600} color={r ? TONES.orange.text : MUTED}>{note}</T>
        </g>
      ))}
      <T x={586} y={16} size={14.5} weight={600} color={DEEP_BLUE}>4 token gần nhất</T>
    </Fig>
  );
}

const W = ENC_R[0];
const Q4 = quantize(W, 4);
function Quant() {
  const cx = 450;
  const v = (y: number, vals: ReadonlyArray<string>, tone: ToneName, strong?: boolean) => <Vec x={cx - 140} y={y} v={vals} tone={tone} pitch={68} strong={strong} />;
  return (
    <Fig h={262} label="Đổi bốn số thành số nguyên 4 bit rồi đổi ngược lại">
      <T x={290} y={36} anchor="end" weight={800}>Số gốc</T>
      {v(8, W.map((x) => show(x)), 'green')}
      <Down x={cx} y1={54} y2={98} />
      <T x={466} y={82} anchor="start" color={MUTED}>{`chia ${show(Q4.scale)} rồi làm tròn`}</T>
      <T x={290} y={130} anchor="end" weight={800}>Lưu bằng 4 bit</T>
      {v(102, Q4.ints.map((x) => show(x, 0)), 'orange', true)}
      <Down x={cx} y1={148} y2={192} />
      <T x={466} y={176} anchor="start" color={MUTED}>{`nhân lại ${show(Q4.scale)}`}</T>
      <T x={290} y={224} anchor="end" weight={800}>Khi dùng</T>
      {v(196, Q4.back.map((x) => show(x)), 'blue')}
      <T x={620} y={224} anchor="start" size={14.5} weight={600} color={MUTED}>gần đúng số gốc</T>
    </Fig>
  );
}

function Speculative() {
  const draft = ['trời', 'rất', 'nắng', 'và'];
  return (
    <Fig h={300} label="Mô hình nhỏ đoán trước bốn từ, mô hình lớn kiểm tra một lần">
      <Box x={60} y={12} w={200} h={46} t="Mô hình nhỏ" tone="amber" />
      <T x={160} y={80} size={14.5} weight={600} color={MUTED}>đoán nhanh từng từ</T>
      <Tokens x={330} y={18} items={draft} w={116} gap={12} />
      {draft.map((t, i) => <Down key={t} x={388 + i * 128} y1={56} y2={104} />)}
      <rect x="310" y="108" width="544" height="50" rx="13" fill={TONES.blue.fill} stroke={TONES.blue.stroke} strokeWidth="2.6" />
      <T x={582} y={139} size={16} weight={800} color={DEEP_BLUE}>Mô hình lớn kiểm tra cả bốn trong một lượt</T>
      {draft.map((t, i) => <Down key={t} x={388 + i * 128} y1={162} y2={196} />)}
      {[['trời', 'green', 'nhận'], ['rất', 'green', 'nhận'], ['đẹp', 'orange', 'sửa lại'], ['·', 'gray', 'bỏ']].map(([t, tone, note], i) => (
        <g key={note + i} opacity={i === 3 ? 0.5 : 1}>
          <Box x={330 + i * 128} y={200} w={116} h={40} t={t} tone={tone as ToneName} strong={i < 3} />
          <T x={388 + i * 128} y={264} size={14.5} weight={700} color={TONES[tone as ToneName].text}>{note}</T>
        </g>
      ))}
      <T x={160} y={226} size={15.5} weight={800} color={TONES.green.text}>được 3 từ</T>
      <T x={160} y={250} size={14.5} weight={600} color={MUTED}>sau một lượt của mô hình lớn</T>
    </Fig>
  );
}

export const SERVING_SLIDES = {
  'sv-goal': slide(<>Mô hình được train vài lần nhưng được dùng hàng tỉ lần. Khi phục vụ người dùng, ta quan tâm <B>ba con số</B>.</>, (
    <Table head={['Mục tiêu', 'Ý nghĩa', 'Bị giới hạn bởi']} rows={[
      ['Độ trễ', 'Người dùng phải chờ bao lâu', 'Phép tính ở prefill, tốc độ đọc bộ nhớ ở decode'],
      ['Thông lượng', 'Phục vụ được bao nhiêu yêu cầu cùng lúc', 'KV cache chiếm chỗ trên GPU'],
      ['Bộ nhớ', 'Mô hình có vừa GPU hay không', 'Số bit của trọng số và KV cache'],
    ]} />
  )),
  'sv-memory': slide(<>GPU tính rất nhanh nhưng phần lớn thời gian là <B>chờ dữ liệu</B>. Bộ nhớ nhanh nhất thì lại rất nhỏ.</>, <Memory />),
  'sv-flash': slide(<><B>FlashAttention</B> chia ma trận chú ý thành các ô vừa với SRAM. Kết quả giữ nguyên, chỉ <B>bớt việc đọc ghi</B>.</>, <Tiles />),
  'sv-waste': slide(<>KV cache thường được <B>giữ chỗ trước</B> cho cả câu trả lời. Phần chưa dùng tới bị bỏ phí.</>, <Paged paged={false} />),
  'sv-paged': slide(<><B>PagedAttention</B> trong vLLM chia bộ nhớ thành khối nhỏ và cấp dần, giống cách hệ điều hành quản lý bộ nhớ.</>, <Paged paged />),
  'sv-paged-num': slide(<>Trong bài báo của vLLM, phần bộ nhớ cache <B>thật sự được dùng</B> tăng từ chưa tới 40% lên 96.3%.</>, (
    <Fig h={150} label="Tỉ lệ bộ nhớ cache thật sự chứa dữ liệu"><Bars x={90} y={12} labelW={210} w={430} h={34} gap={12} full={100} best={2} items={[['Hệ thống cũ, thấp nhất', 20.4], ['Hệ thống cũ, cao nhất', 38.2], ['vLLM', 96.3]]} fmt={(v) => `${v}%`} /></Fig>
  )),
  'sv-prefix': slide(<>Nhiều yêu cầu bắt đầu bằng cùng một đoạn hướng dẫn. <B>RadixAttention</B> của SGLang dùng lại cache của phần chung.</>, <Prefix />),
  'sv-split': slide(<>Prefill và decode cần những thứ khác nhau. DistServe và Mooncake cho chúng chạy trên <B>các GPU riêng</B>.</>, <Split />),
  'sv-evict': slide(<>Khi cache đầy thì phải bỏ bớt token. Mỗi phương pháp có <B>cách chọn token để giữ</B> riêng.</>, <Evict />),
  'sv-stream': slide(<>Chỉ cần giữ thêm <B>4 token đầu tiên</B>, StreamingLLM tránh được sự sụp đổ của cửa sổ thường.</>, (
    <Table head={['Cách giữ cache', 'Perplexity, càng thấp càng tốt', 'Nhận xét']} hl={1} rows={[
      ['Giữ tất cả', '5641', 'Cache lớn mãi và vượt độ dài đã train'], ['Chỉ giữ cửa sổ gần', '5158', 'Hỏng khi token đầu bị bỏ'],
      ['Cửa sổ, tính lại từ đầu', '5.43', 'Tốt nhưng rất chậm'], ['StreamingLLM', <B key="b">5.40</B>, 'Tốt và nhanh'],
    ]} />
  )),
  'sv-quant': slide(<><B>Quantization</B> lưu mỗi số bằng ít bit hơn. Ở đây bốn số được đổi thành số nguyên từ −7 đến 7.</>, <Quant />),
  'sv-quant-table': slide(<>Khó nhất là giữ chất lượng khi còn rất ít bit. Mỗi phương pháp <B>bảo vệ một phần</B> khác nhau.</>, (
    <Table head={['Phương pháp', 'Làm gì', 'Ý chính']} rows={[
      ['GPTQ', 'Trọng số còn 3 đến 4 bit', 'Làm tròn từng cột rồi chỉnh các cột sau để bù sai số'],
      ['AWQ', 'Trọng số còn 3 đến 4 bit', 'Bảo vệ 1% trọng số quan trọng nhất'],
      ['KIVI', 'KV cache còn 2 bit', 'Key và Value được làm tròn theo hai chiều khác nhau'],
      ['Wanda', 'Bỏ hẳn 50% trọng số', 'Bỏ các trọng số có tích với đầu vào nhỏ nhất, không cần train lại'],
    ]} />
  )),
  'sv-spec': slide(<><B>Speculative Decoding</B> cho một mô hình nhỏ đoán trước vài từ. Mô hình lớn kiểm tra cả nhóm, nên kết quả <B>không đổi về phân phối</B>.</>, <Speculative />),
  'sv-spec-table': slide(<>Các phương pháp sau tìm cách <B>đoán trước tốt hơn</B>.</>, (
    <Table head={['Phương pháp', 'Phần đoán trước']} rows={[
      ['Speculative Decoding (2022)', 'Một mô hình nhỏ riêng'],
      ['Medusa (2024)', 'Thêm vài đầu ra ngay trên mô hình lớn'],
      ['EAGLE (2024)', 'Đoán vector ở gần lớp cuối trước, rồi mới ra từ'],
      ['EAGLE-3 (2025)', 'Đoán thẳng ra từ, dùng vector của nhiều lớp'],
      ['Multi-token prediction', 'Các đầu đoán nhiều từ đã train cùng mô hình, như Qwen3-Next'],
    ]} />
  )),
  'sv-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Dao và cộng sự, 2022', 'FlashAttention'], ['Kwon và cộng sự, 2023', 'vLLM và PagedAttention'],
    ['Zheng và cộng sự, 2023', 'SGLang, giới thiệu RadixAttention'], ['Zhong và cộng sự, 2024; Qin và cộng sự, 2024', 'DistServe và Mooncake'],
    ['Xiao và cộng sự, 2023', 'StreamingLLM'], ['Zhang và cộng sự, 2023', 'H2O'],
    ['Frantar và cộng sự, 2022; Lin và cộng sự, 2023', 'GPTQ và AWQ'], ['Liu và cộng sự, 2024; Sun và cộng sự, 2023', 'KIVI và Wanda'],
    ['Leviathan và cộng sự, 2022', 'Speculative Decoding'], ['Cai và cộng sự, 2024; Li và cộng sự, 2024, 2025', 'Medusa, EAGLE và EAGLE-3'],
  ]} />),
};
