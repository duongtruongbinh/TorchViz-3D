// Lesson 1.5.23: alternative and hybrid architectures (AIO2026 section 3.8)
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from './kit';
import { attentionOrder } from './researchNumbers';
import { thousands } from './tokenization';

function CacheVsState() {
  return (
    <Fig h={286} label="KV cache dài thêm theo từng từ, còn state thì giữ nguyên kích thước">
      <T x={235} y={26} size={17} weight={800} color={DEEP_BLUE}>Attention</T>
      <T x={665} y={26} size={17} weight={800} color={TONES.violet.text}>Trạng thái cố định</T>
      {[2, 4, 6, 8].map((n, r) => (
        <g key={n}>
          <T x={450} y={68 + r * 54} size={14.5} weight={700} color={MUTED}>{`${n} từ`}</T>
          {Array.from({ length: n }).map((_, i) => <rect key={i} x={70 + i * 40} y={46 + r * 54} width="34" height="34" rx="8" fill={TONES.blue.fill} stroke={TONES.blue.stroke} strokeWidth="1.6" />)}
          <rect x="610" y={46 + r * 54} width="110" height="34" rx="9" fill={TONES.violet.fill} stroke={TONES.violet.stroke} strokeWidth="2.4" />
        </g>
      ))}
      <T x={235} y={274} size={14.5} weight={600} color={MUTED}>nhớ đủ mọi từ, càng lúc càng tốn</T>
      <T x={665} y={274} size={14.5} weight={600} color={MUTED}>luôn tốn như nhau, phải quên bớt</T>
    </Fig>
  );
}

const ORDER = attentionOrder(1000, 64);
function Reorder() {
  const M = ({ x, y, w, h, t, tone }: { x: number; y: number; w: number; h: number; t: string; tone: ToneName }) => (
    <g><rect x={x} y={y} width={w} height={h} rx="10" fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth="1.8" /><T x={x + w / 2} y={y + h / 2 + 6} size={16} weight={800} color={TONES[tone].text}>{t}</T></g>
  );
  return (
    <Fig h={350} label="Nhân Query với Key trước cho bảng rất lớn, nhân Key với Value trước cho bảng rất nhỏ">
      {[
        { x: 30, t: 'Nhân Q với K trước', ops: ORDER.quadratic, big: true },
        { x: 490, t: 'Nhân K với V trước', ops: ORDER.linear, big: false },
      ].map((p) => (
        <g key={p.t}>
          <T x={p.x + 190} y={26} size={16.5} weight={800}>{p.t}</T>
          {p.big ? <><M x={p.x + 70} y={46} w={42} h={120} t="Q" tone="orange" /><T x={p.x + 134} y={112} size={20}>×</T><M x={p.x + 156} y={85} w={120} h={42} t="Kᵀ" tone="sky" /></>
            : <><M x={p.x + 90} y={85} w={120} h={42} t="Kᵀ" tone="sky" /><T x={p.x + 232} y={112} size={20}>×</T><M x={p.x + 254} y={46} w={42} h={120} t="V" tone="green" /></>}
          <Down x={p.x + 190} y1={172} y2={198} />
          {p.big ? <M x={p.x + 130} y={202} w={120} h={92} t="n × n" tone="red" /> : <M x={p.x + 169} y={222} w={42} h={42} t="" tone="green" />}
          {!p.big && <T x={p.x + 224} y={249} anchor="start" size={16} weight={800} color={TONES.green.text}>d × d</T>}
          <T x={p.x + 190} y={330} size={16} weight={800} color={p.big ? TONES.red.text : TONES.green.text}>{`${thousands(p.ops)} phép nhân`}</T>
        </g>
      ))}
    </Fig>
  );
}

function StateUpdate({ gate }: { gate?: boolean }) {
  return (
    <Fig h={gate ? 306 : 250} label="Trạng thái mới bằng trạng thái cũ cộng thông tin của từ mới">
      <Box x={150} y={8} w={260} h={50} t="Trạng thái cũ" tone="violet" size={16} />
      <Box x={490} y={8} w={260} h={50} t="Từ mới" tone="green" size={16} />
      {gate && <Down x={280} y1={62} y2={88} />}
      <Down x={620} y1={62} y2={88} />
      <Box x={490} y={92} w={260} h={50} t="Key và Value của nó" tone="sky" />
      {gate && <Box x={150} y={92} w={260} h={50} t="nhân 0.9, quên bớt 10%" tone="orange" strong />}
      <Arrow pts={[[620, 146], [620, gate ? 226 : 172], [474, gate ? 226 : 172]]} />
      {!gate && <Arrow pts={[[280, 62], [280, 172], [426, 172]]} />}
      {gate && <Arrow pts={[[280, 146], [280, 226], [426, 226]]} />}
      <circle cx="450" cy={gate ? 226 : 172} r="18" fill="#fff" stroke={DEEP_BLUE} strokeWidth="2.6" />
      <T x={450} y={gate ? 233 : 179} size={22} weight={800} color={DEEP_BLUE}>+</T>
      <Arrow pts={[[450, gate ? 245 : 191], [450, gate ? 256 : 200]]} head={false} />
      <Box x={320} y={gate ? 256 : 200} w={260} h={46} t="Trạng thái mới" tone="violet" strong size={16} />
    </Fig>
  );
}

function Delta() {
  return (
    <Fig h={330} label="Cộng thêm thì ra 8, delta rule xóa giá trị cũ rồi ghi giá trị mới nên ra 5">
      {[
        { x: 90, t: 'Chỉ cộng thêm', step: 'cộng 5', out: '8', tone: 'red' as ToneName, note: 'sai, lẫn cả cũ và mới' },
        { x: 530, t: 'Delta rule', step: 'cộng 5 − 3 = 2', out: '5', tone: 'green' as ToneName, note: 'đúng giá trị mới' },
      ].map((p) => (
        <g key={p.t}>
          <T x={p.x + 140} y={24} size={17} weight={800}>{p.t}</T>
          <Box x={p.x + 50} y={40} w={180} h={48} t="đang nhớ 3" tone="violet" size={16} />
          <Down x={p.x + 140} y1={92} y2={118} />
          <Box x={p.x + 20} y={122} w={240} h={48} t={p.step} tone="orange" size={16} />
          <Down x={p.x + 140} y1={174} y2={200} />
          <Box x={p.x + 80} y={204} w={120} h={56} t={p.out} tone={p.tone} strong size={22} />
          <T x={p.x + 140} y={288} size={15} weight={700} color={TONES[p.tone].text}>{p.note}</T>
        </g>
      ))}
      <T x={450} y={318} size={14.5} weight={600} color={MUTED}>cùng một Key, giá trị vừa đổi từ 3 thành 5</T>
    </Fig>
  );
}

function Selective() {
  const items = [['Ngày', 0.2], ['mai', 0.9], ['thì', 0.05], ['Lan', 0.95], ['sẽ', 0.15], ['bay', 0.85]] as const;
  return (
    <Fig h={280} label="Mỗi từ có một mức ghi vào trạng thái, từ quan trọng ghi nhiều">
      {items.map(([t, g], i) => (
        <g key={t}>
          <Box x={93 + i * 121} y={8} w={109} h={42} t={t} tone={g > 0.5 ? 'sky' : 'gray'} />
          <path d={`M ${147.5 + i * 121} 56 V 130`} stroke={g > 0.5 ? DEEP_BLUE : '#B8C4D4'} strokeWidth={2 + g * 14} />
          <T x={147.5 + i * 121} y={156} size={15} weight={800} color={g > 0.5 ? DEEP_BLUE : MUTED}>{g.toFixed(2)}</T>
        </g>
      ))}
      <Down x={450} y1={168} y2={194} />
      <Box x={250} y={198} w={400} h={52} t="Trạng thái, kích thước không đổi" tone="violet" strong size={16} />
    </Fig>
  );
}

function Recall() {
  return (
    <Fig h={262} label="Attention tra lại được mọi số, trạng thái cố định bị lẫn khi có quá nhiều thứ phải nhớ">
      <Box x={120} y={6} w={660} h={46} t="Danh bạ rất dài, rồi hỏi số điện thoại của một người" tone="plain" />
      <Down x={250} y1={56} y2={84} />
      <Down x={650} y1={56} y2={84} />
      <Box x={110} y={88} w={280} h={56} t="Attention" sub="còn giữ từng dòng" tone="blue" size={16} />
      <Box x={510} y={88} w={280} h={56} t="Trạng thái cố định" sub="mọi dòng trộn vào một chỗ" tone="violet" size={16} />
      <Down x={250} y1={148} y2={176} />
      <Down x={650} y1={148} y2={176} />
      <Box x={150} y={180} w={200} h={50} t="tra đúng số" tone="green" strong size={16} />
      <Box x={550} y={180} w={200} h={50} t="dễ trả lời sai" tone="red" strong size={16} />
    </Fig>
  );
}

function Hybrid() {
  const cols: Array<[string, string, number, number]> = [['Jamba', '7 Mamba, 1 attention', 8, 7], ['MiniMax-01', '7 linear, 1 attention', 8, 7], ['Qwen3-Next', '3 linear, 1 attention', 4, 3], ['Kimi Linear', '3 linear, 1 attention', 4, 3]];
  return (
    <Fig h={352} label="Chồng lớp của bốn mô hình lai, phần lớn là lớp rẻ, xen kẽ vài lớp attention đầy đủ">
      {cols.map(([t, note, period, light], c) => (
        <g key={t}>
          <T x={140 + c * 207} y={26} size={16} weight={800}>{t}</T>
          {Array.from({ length: 8 }).map((_, i) => { const full = i % period === light; return <rect key={i} x={70 + c * 207} y={42 + i * 33} width="140" height="26" rx="8" fill={full ? '#7FA8D1' : TONES.violet.fill} stroke={full ? DEEP_BLUE : TONES.violet.stroke} strokeWidth={full ? 2.4 : 1.3} />; })}
          <T x={140 + c * 207} y={334} size={14} weight={600} color={MUTED}>{note}</T>
        </g>
      ))}
    </Fig>
  );
}

export const ALTERNATIVES_SLIDES = {
  'al-state': slide(<>KV cache dài thêm sau mỗi từ. Một nhóm kiến trúc khác nén mọi thứ đã đọc vào một <B>trạng thái có kích thước cố định</B>.</>, <CacheVsState />),
  'al-reorder': slide(<>Nếu bỏ softmax, ta được phép <B>đổi thứ tự nhân</B>. Bảng n × n biến mất. Số phép nhân tính cho cả hai lần nhân, với n = 1000 và d = 64.</>, <Reorder />),
  'al-recurrent': slide(<>Khi sinh từng từ, <B>linear attention</B> chỉ cần cộng thêm vào trạng thái. Nó hoạt động giống một RNN.</>, <StateUpdate />),
  'al-decay': slide(<>Cộng mãi thì trạng thái bị đầy. <B>RetNet</B> quên bớt theo tỉ lệ cố định, còn <B>GLA</B> để tỉ lệ này phụ thuộc vào từ đang đọc.</>, <StateUpdate gate />),
  'al-delta': slide(<>Một cách tốt hơn là <B>delta rule</B>. Trước khi ghi giá trị mới, nó trừ đi giá trị cũ của cùng một Key.</>, <Delta />),
  'al-mamba': slide(<><B>Mamba</B> đi từ hướng state space model. Mỗi từ tự quyết định sẽ ghi vào trạng thái <B>nhiều hay ít</B>. Các số chỉ để minh họa.</>, <Selective />),
  'al-ssm': slide(<>Các thế hệ của <B>state space model</B>.</>, (
    <Table head={['Mô hình', 'Điểm mới']} rows={[
      ['S4 (2021)', 'Cách cập nhật trạng thái giống nhau với mọi từ'],
      ['Mamba (2023)', 'Cách cập nhật phụ thuộc vào từ đang đọc'],
      ['Mamba-2 (2024)', 'Chỉ ra mối liên hệ với attention, chạy nhanh hơn trên GPU'],
      ['Mamba-3 (2026)', 'Trạng thái dùng số phức, chỉ cần một nửa kích thước để ngang Mamba-2'],
    ]} />
  )),
  'al-others': slide(<>Nhiều nhóm khác cũng dùng trạng thái cố định, mỗi nhóm có <B>cách cập nhật</B> riêng.</>, (
    <Table head={['Mô hình', 'Ý chính']} rows={[
      ['RWKV', 'Kiểu RNN, train song song được. Bản RWKV-7 dùng delta rule mở rộng'],
      ['xLSTM (2024)', 'Thêm cổng dạng mũ và bộ nhớ ma trận vào LSTM'],
      ['Gated DeltaNet (2024)', 'Kết hợp quên bớt với delta rule'],
      ['TTT (2024)', 'Trạng thái là một mô hình nhỏ, được train tiếp ngay khi đọc'],
      ['Titans (2024)', 'Một bộ nhớ dài hạn tiếp tục học trong lúc dùng'],
    ]} />
  )),
  'al-recall': slide(<>Điểm yếu chung là <B>tra lại chính xác</B>. Trạng thái cố định không thể giữ nguyên mọi chi tiết.</>, <Recall />),
  'al-hybrid': slide(<>Vì vậy nhiều mô hình chọn cách <B>lai</B>. Phần lớn là lớp rẻ, thỉnh thoảng có một lớp attention đầy đủ.</>, <Hybrid />),
  'al-ratio': slide(<>Cần bao nhiêu lớp attention đầy đủ vẫn là câu hỏi mở. Một nghiên cứu train 72 mô hình <B>khuyên dùng từ 3:1 đến 6:1</B>.</>, (
    <Table head={['Mô hình', 'Lớp rẻ', 'Lớp rẻ : lớp attention']} rows={[
      ['Jamba (2024)', 'Mamba', '7 : 1'], ['MiniMax-01 (2025)', 'Lightning Attention', '7 : 1'],
      ['Qwen3-Next (2025)', 'Gated DeltaNet', '3 : 1'], ['Kimi Linear (2025)', 'Kimi Delta Attention', '3 : 1'],
    ]} />
  )),
  'al-camps': slide(<>Hiện có <B>hai hướng</B> cùng giải quyết chi phí của context dài.</>, (
    <Table head={['', 'Lai với linear attention', 'Giữ softmax attention, nhưng thưa hơn']} rows={[
      ['Ví dụ', 'Qwen3-Next, Kimi Linear', 'DeepSeek-V3.2, DeepSeek-V4'],
      ['Cách làm', 'Thay phần lớn lớp bằng trạng thái cố định', 'Mỗi từ chỉ nhìn một số từ, và nén các từ cũ'],
      ['Kết quả công bố', 'Kimi Linear giảm tới 75% KV cache', 'V4-Pro ở 1 triệu token dùng 10% cache của V3.2'],
    ]} />
  )),
  'al-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Katharopoulos và cộng sự, 2020', 'Transformers are RNNs, linear attention'], ['Sun và cộng sự, 2023; Yang và cộng sự, 2023', 'RetNet và GLA'],
    ['Yang và cộng sự, 2024', 'DeltaNet và Gated DeltaNet'], ['Gu và cộng sự, 2021; Gu và Dao, 2023', 'S4 và Mamba'],
    ['Dao và Gu, 2024; Lahoti và cộng sự, 2026', 'Mamba-2 và Mamba-3'], ['Peng và cộng sự, 2023, 2025', 'RWKV và RWKV-7'],
    ['Beck và cộng sự, 2024; Sun và cộng sự, 2024', 'xLSTM và TTT'], ['Behrouz và cộng sự, 2024', 'Titans'],
    ['Lieber và cộng sự, 2024; MiniMax, 2025', 'Jamba và MiniMax-01'], ['Kimi Team, 2025; Wang và cộng sự, 2025', 'Kimi Linear và nghiên cứu về tỉ lệ lai'],
  ]} />),
};
