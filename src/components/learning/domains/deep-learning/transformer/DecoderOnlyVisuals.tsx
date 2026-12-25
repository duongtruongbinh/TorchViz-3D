// Lesson 1.5.15: decoder-only models, the KV cache and the two bottlenecks (AIO2026 section 1.3)
import { Arrow, B, Box, Chain, DEEP_BLUE, Down, Fig, Frame, Grid, MUTED, slide, Sources, T, Table, Tokens, TONES } from './kit';
import { kvGigabytes, kvPerToken, LLAMA3_8B } from './researchNumbers';
import { thousands } from './tokenization';

const WORDS = ['Hôm', 'nay', 'trời', 'rất', 'đẹp'];
const L = LLAMA3_8B;
const PER_TOKEN = L.layers * kvPerToken(L.kvHeads, L.headDim);

function DropEncoder() {
  const gone = (x: number, y: number) => <T x={x} y={y} size={16} weight={800} color={TONES.red.text}>bỏ</T>;
  return (
    <Fig h={306} label="Bỏ Encoder và Encoder-Decoder Attention, chỉ còn khối có Masked Self-Attention và MLP">
      <g opacity="0.45">
        <Frame x={20} y={6} w={210} h={292} t="Encoder" tone="enc" dash />
        <Chain x={45} y={62} w={160} h={44} gap={30} items={[['Self-Attention', 'green'], ['MLP', 'orange']]} />
      </g>
      {gone(125, 236)}
      <Frame x={260} y={6} w={250} h={292} t="Decoder" tone="dec" />
      <Chain x={272} y={62} w={192} h={44} gap={30} items={[['Masked Self-Attention', 'blue']]} size={14} />
      <Down x={368} y1={110} y2={133} width={2} />
      <Box x={280} y={136} w={176} h={44} t="Encoder-Decoder" sub="Attention" tone="green" dash op={0.45} size={14} />
      {gone(482, 164)}
      <Down x={368} y1={184} y2={207} width={2} />
      <Box x={280} y={210} w={176} h={44} t="MLP" tone="orange" />
      <Frame x={610} y={6} w={260} h={292} t="Decoder-only" tone="dec" />
      <Chain x={630} y={76} w={220} h={52} gap={40} items={[['Masked Self-Attention', 'blue'], ['MLP', 'orange']]} />
      <T x={740} y={262} size={14.5} weight={600} color={MUTED}>lặp lại nhiều khối</T>
    </Fig>
  );
}

function Loop() {
  return (
    <Fig h={254} label="Mỗi lượt đoán một từ rồi nối vào câu">
      {[2, 3, 4].map((n, r) => {
        const cx = 150 + r * 300;
        const w = 60;
        const left = cx - (n * (w + 6) - 6) / 2;
        return (
          <g key={n}>
            <T x={cx} y={22} size={16} weight={800} color={DEEP_BLUE}>{`Lượt ${r + 1}`}</T>
            <Tokens x={left} y={42} items={WORDS.slice(0, n)} w={w} gap={6} tones={WORDS.slice(0, n).map((_, i) => (r > 0 && i === n - 1 ? 'green' : undefined))} />
            <Down x={cx} y1={80} y2={106} />
            <Box x={cx - 110} y={110} w={220} h={46} t="Decoder-only" tone="dec" size={16} />
            <Down x={cx} y1={160} y2={186} />
            <Box x={cx - 48} y={190} w={96} h={42} t={WORDS[n]} tone="green" strong size={16} />
          </g>
        );
      })}
    </Fig>
  );
}

/** Which K and V are computed in which round. */
function Work({ cache }: { cache: boolean }) {
  return (
    <Fig h={246} label={cache ? 'Có KV cache, mỗi lượt chỉ tính K và V của từ mới' : 'Không có cache, K và V của các từ cũ bị tính lại ở mọi lượt'}>
      <Grid x={210} y={40} rows={4} cols={4} cw={112} ch={42} gap={7} rowLabels={['Lượt 1', 'Lượt 2', 'Lượt 3', 'Lượt 4']} colLabels={WORDS.slice(0, 4)}
        cell={(i, j) => (j > i ? { fill: '#F8FAFC' } : j === i ? { t: 'tính K, V', fill: TONES.green.fill, color: TONES.green.text } : cache ? { t: 'đã lưu', fill: TONES.blue.fill, color: DEEP_BLUE } : { t: 'tính lại', fill: TONES.red.fill, color: TONES.red.text })} />
    </Fig>
  );
}

function CacheRead() {
  const xs = [0, 1, 2, 3].map((i) => 160 + i * 150);
  return (
    <Fig h={300} label="Query của từ mới nhìn vào toàn bộ Key và Value đã lưu">
      <Frame x={136} y={6} w={470} h={126} t="KV cache" tone="blue" size={16} />
      {xs.slice(0, 3).map((x, i) => (
        <g key={x}>
          <Box x={x} y={44} w={124} h={32} t={`K của "${WORDS[i]}"`} tone="sky" size={14} />
          <Box x={x} y={84} w={124} h={32} t={`V của "${WORDS[i]}"`} tone="violet" size={14} />
        </g>
      ))}
      <Box x={xs[3] + 20} y={44} w={134} h={32} t={`K của "${WORDS[3]}"`} tone="green" size={14} strong />
      <Box x={xs[3] + 20} y={84} w={134} h={32} t={`V của "${WORDS[3]}"`} tone="green" size={14} strong />
      <T x={xs[3] + 87} y={28} size={14.5} weight={800} color={TONES.green.text}>mới tính</T>
      {xs.map((x, i) => <Arrow key={x} pts={[[450, 220], [x + (i === 3 ? 87 : 62), 140]]} color={DEEP_BLUE} />)}
      <Box x={350} y={222} w={200} h={46} t={`Query của "${WORDS[3]}"`} tone="orange" strong />
    </Fig>
  );
}

function Phases() {
  return (
    <Fig h={306} label="Prefill xử lý cả câu lệnh một lần, decode sinh từng token">
      <Frame x={20} y={6} w={410} h={294} t="Prefill" tone="enc" />
      <Tokens x={46} y={56} items={WORDS.slice(0, 4)} w={82} />
      {[0, 1, 2, 3].map((i) => <Down key={i} x={87 + i * 92} y1={94} y2={122} />)}
      <Box x={46} y={126} w={358} h={48} t="một lượt cho cả đoạn đầu vào" tone="blue" />
      <Down x={225} y1={178} y2={206} />
      <Box x={125} y={210} w={200} h={42} t="KV cache đầy" tone="sky" />
      <T x={225} y={282} size={14.5} weight={600} color={MUTED}>tốn phép tính</T>
      <Frame x={470} y={6} w={410} h={294} t="Decode" tone="dec" />
      {['đẹp', ',', 'nên', 'tôi'].map((t, i) => (
        <g key={t}>
          <Box x={496 + i * 92} y={126} w={82} h={48} t={`lượt ${i + 1}`} tone="blue" size={14.5} />
          <Down x={537 + i * 92} y1={178} y2={206} />
          <Box x={496 + i * 92} y={210} w={82} h={42} t={t} tone="green" />
        </g>
      ))}
      <T x={675} y={282} size={14.5} weight={600} color={MUTED}>tốn thời gian đọc bộ nhớ</T>
    </Fig>
  );
}

function CacheSize() {
  const all = kvGigabytes({ ...L, kvHeads: L.heads, tokens: 8192, bytes: 2 });
  const gb = kvGigabytes({ ...L, tokens: 8192, bytes: 2 });
  return (
    <>
      <Table head={['Llama 3 8B', 'Phép tính', 'Kết quả']} hl={2} rows={[
        ['Mỗi token, một lớp', `2 (K và V) × ${L.kvHeads} head × ${L.headDim}`, `${thousands(kvPerToken(L.kvHeads, L.headDim))} số`],
        ['Mỗi token, mọi lớp', `× ${L.layers} lớp`, `${thousands(PER_TOKEN)} số`],
        ['Đoạn văn 8192 token', '× 8192 token × 2 byte', <B key="b">{`${gb.toFixed(2)} GB`}</B>],
      ]} />
      <p className="mt-4 text-center text-[#64748B]" style={{ fontSize: '15px' }}>{`Nếu cả ${L.heads} head đều có K, V riêng, con số cuối là ${all.toFixed(2)} GB.`}</p>
    </>
  );
}

function Quadratic() {
  return (
    <Fig h={262} label="Độ dài tăng gấp đôi thì số ô trong ma trận chú ý tăng gấp bốn">
      {[4, 8, 16].map((n, k) => {
        const side = [44, 92, 188][k];
        const cx = [170, 430, 720][k];
        const c = side / n;
        return (
          <g key={n}>
            {Array.from({ length: n * n }).map((_, i) => <rect key={i} x={cx - side / 2 + (i % n) * c} y={196 - side + Math.floor(i / n) * c} width={c - 1.4} height={c - 1.4} rx="2" fill={i % n > Math.floor(i / n) ? '#E8EEF6' : '#6C9BCB'} />)}
            <T x={cx} y={222} size={16} weight={800}>{`${n} token`}</T>
            <T x={cx} y={246} size={14.5} weight={600} color={MUTED}>{`${n * n} ô`}</T>
          </g>
        );
      })}
    </Fig>
  );
}

export const DECODER_ONLY_SLIDES = {
  'do-drop': slide(<>Hầu hết mô hình ngôn ngữ lớn ngày nay bỏ Encoder và chỉ giữ Decoder. Chúng được gọi là mô hình <B>decoder-only</B>.</>, <DropEncoder />),
  'do-loop': slide(<>Mô hình chỉ làm một việc là đoán <B>từ kế tiếp</B>, nối vào câu, rồi đoán tiếp.</>, <Loop />),
  'do-waste': slide(<>Nhờ Causal Mask, K và V của các từ cũ không bao giờ đổi. Vậy mà ta đang <B>tính lại chúng</B> ở mọi lượt.</>, <Work cache={false} />),
  'do-cache': slide(<><B>KV cache</B> lưu lại K và V đã tính. Mỗi lượt chỉ còn phải tính cho từ mới.</>, <Work cache />),
  'do-read': slide(<>Từ mới dùng Query của mình để nhìn vào <B>toàn bộ cache</B>. Query của các từ cũ không cần nữa.</>, <CacheRead />),
  'do-phases': slide(<>Vì vậy mô hình chạy theo hai pha. <B>Prefill</B> đọc cả đoạn đầu vào, còn <B>decode</B> sinh từng token.</>, <Phases />),
  'do-size': slide(<>Bottleneck thứ nhất là <B>bộ nhớ của KV cache</B>. Nó tăng đều theo số token, số lớp và số head.</>, <CacheSize />),
  'do-n2': slide(<>Bottleneck thứ hai là <B>số phép tính của attention</B>. Câu dài gấp đôi thì số ô cần tính tăng gấp bốn.</>, <Quadratic />),
  'do-next': slide(<>Phần lớn nghiên cứu ở các node sau nhắm vào <B>hai bottleneck</B> này.</>, (
    <Table head={['Bottleneck', 'Hướng giải quyết', 'Xem ở node']} rows={[
      ['KV cache quá lớn', 'Dùng chung hoặc nén K, V', 'Thiết kế bên trong block'],
      ['KV cache quá lớn', 'Quản lý, bỏ bớt, giảm số bit', 'Inference và serving'],
      ['Attention tăng theo bình phương', 'Chỉ nhìn một phần các token', 'Thiết kế bên trong block'],
      ['Cả hai', 'Thay attention bằng trạng thái cố định', 'Kiến trúc thay thế và lai'],
    ]} />
  )),
  'do-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Shazeer, 2019', 'Fast Transformer Decoding, chỉ ra decode bị giới hạn bởi tốc độ đọc K, V'],
    ['Llama Team, 2024', 'The Llama 3 Herd of Models, số lớp và số head của bản 8B'],
    ['AIO2026, Module 6', 'Mục 1.3, decoder-only và hai bottleneck'],
  ]} />),
};
