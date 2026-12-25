// Lesson 1.5.11: Vocabulary
import { Arrow, B, Bars, Box, DEEP_BLUE, Down, Fig, Frame, Grid, MUTED, slide, T, TONES, type ToneName } from './kit';
import { BASE_MODEL, millions, thousands } from './tokenization';
import { EN_VOCAB, FR_VOCAB } from './transformerNumbers';

const SHARED = [...FR_VOCAB, ...EN_VOCAB.filter((t) => t !== '<EOS>')];
const { vocab: V, d: D } = BASE_MODEL;

function VocabList({ x, y, items, title, tone, w = 230 }: { x: number; y: number; items: ReadonlyArray<string>; title: string; tone: ToneName; w?: number }) {
  return (
    <g>
      <T x={x + w / 2} y={y} size={16} weight={800} color={TONES[tone].text}>{title}</T>
      {items.map((t, i) => (
        <g key={t}>
          <Box x={x} y={y + 16 + i * 42} w={50} h={34} t={i} tone="gray" />
          <Box x={x + 58} y={y + 16 + i * 42} w={w - 58} h={34} t={t} tone={t === '<EOS>' ? 'orange' : tone} />
        </g>
      ))}
    </g>
  );
}

function Lookup() {
  return (
    <Fig h={250} label="Từ được đổi thành số thứ tự trong từ vựng, rồi số thứ tự chọn ra một vector">
      <VocabList x={80} y={22} items={FR_VOCAB} title="Từ vựng" tone="sky" />
      <Box x={560} y={24} w={180} h={42} t="Je" tone="green" size={17} />
      <Down x={650} y1={70} y2={104} />
      <T x={666} y={92} anchor="start" size={14.5} color={MUTED}>tra bảng</T>
      <Box x={560} y={108} w={180} h={42} t={FR_VOCAB.indexOf('Je')} tone="gray" size={17} strong />
      <Down x={650} y1={154} y2={188} />
      <T x={666} y={176} anchor="start" size={14.5} color={MUTED}>lấy hàng 1 của ma trận E</T>
      <Box x={560} y={192} w={180} h={42} t="Token Embedding" tone="green" />
    </Fig>
  );
}

function Shared() {
  return (
    <Fig h={396} label="Một từ vựng chung cho cả hai ngôn ngữ, Encoder và Decoder dùng cùng một bảng">
      <VocabList x={335} y={22} items={SHARED} title="Từ vựng chung" tone="sky" />
      <Box x={40} y={180} w={180} h={50} t="Encoder" tone="enc" size={17} />
      <Box x={680} y={180} w={180} h={50} t="Decoder" tone="dec" size={17} />
      <Arrow pts={[[325, 205], [226, 205]]} color={DEEP_BLUE} />
      <Arrow pts={[[575, 205], [674, 205]]} color={DEEP_BLUE} />
    </Fig>
  );
}

function SizeTrade() {
  const col = (cx: number, title: string, pieces: string[], rows: number, tone: ToneName) => (
    <g>
      <T x={cx} y={24} size={17} weight={800} color={TONES[tone].text}>{title}</T>
      {pieces.map((p, i) => <Box key={i} x={cx - (pieces.length * 44 - 6) / 2 + i * 44 - (pieces.length === 1 ? 40 : 0)} y={44} w={pieces.length === 1 ? 118 : 38} h={34} t={p} tone={tone} rx={10} />)}
      <T x={cx} y={104} size={14.5} weight={600} color={MUTED}>{pieces.length === 1 ? '1 token' : `${pieces.length} token`}</T>
      <rect x={cx - 60} y={126} width="120" height={rows} rx="10" fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth="1.8" />
      <T x={cx} y={126 + rows + 24} size={14.5} weight={600} color={MUTED}>{rows > 60 ? 'ma trận E rất cao' : 'ma trận E nhỏ'}</T>
    </g>
  );
  return (
    <Fig h={310} label="Từ vựng nhỏ thì câu dài hơn, từ vựng lớn thì ma trận embedding lớn hơn">
      {col(240, 'Từ vựng nhỏ', [...'student'], 34, 'sky')}
      {col(660, 'Từ vựng lớn', ['student'], 150, 'orange')}
    </Fig>
  );
}

const SIZES: ReadonlyArray<readonly [string, number]> = [['BERT base', 30522], ['T5 small', 32128], ['Transformer 2017', V], ['GPT-2', 50257], ['Llama 3', 128256]];
const RealSizes = () => (
  <Fig h={218} label="Kích thước từ vựng của các mô hình thật">
    <Bars x={90} y={14} items={SIZES} full={128256} labelW={170} w={480} fmt={(v) => (v === V ? 'khoảng 37 000' : thousands(v))} />
  </Fig>
);

/** The three places where a matrix has one row (or column) per vocabulary entry. */
function ThreeMatrices({ tied, cost }: { tied?: boolean; cost?: boolean }) {
  const items = [
    { cx: 170, t: 'Embedding của Encoder', tone: 'green' as const },
    { cx: 450, t: 'Embedding của Decoder', tone: 'sky' as const },
    { cx: 730, t: 'Lớp Linear cuối', tone: 'violet' as const },
  ];
  const tone = (t: ToneName): ToneName => (tied ? 'blue' : t);
  return (
    <Fig h={cost ? 330 : 270} label="Ba ma trận có kích thước theo từ vựng">
      {items.map((m) => (
        <g key={m.t}>
          <T x={m.cx} y={24} size={15.5} weight={800} color={TONES[tone(m.tone)].text}>{m.t}</T>
          <Grid x={m.cx - 61} y={62} rows={6} cols={4} cw={28} ch={22} gap={4} cell={() => ({ fill: tied ? '#A9C3E3' : TONES[m.tone].fill })} />
          <T x={m.cx} y={52} size={14} weight={600} color={MUTED}>512</T>
          <T x={m.cx - 74} y={144} anchor="end" size={14} weight={600} color={MUTED}>37 000</T>
          <T x={m.cx} y={244} size={15} weight={800}>{tied ? 'E' : `${millions(V * D)} số`}</T>
        </g>
      ))}
      {tied && <Arrow pts={[[262, 138], [312, 138]]} color={DEEP_BLUE} head={false} dash="5 5" />}
      {tied && <Arrow pts={[[542, 138], [592, 138]]} color={DEEP_BLUE} head={false} dash="5 5" />}
      {cost && <T x={450} y={304} size={17} weight={800} color={DEEP_BLUE}>{`${millions(3 * V * D)} số giảm còn ${millions(V * D)} số`}</T>}
    </Fig>
  );
}

function TieHow() {
  return (
    <Fig h={330} label="Điểm của mỗi từ là tích vô hướng giữa vector cuối và hàng embedding của từ đó">
      <Box x={330} y={8} w={240} h={46} t="Vector cuối của Decoder" tone="blue" strong />
      {EN_VOCAB.map((t, i) => {
        const cx = 106 + i * 172;
        return (
          <g key={t}>
            <Arrow pts={[[450, 58], [cx, 112]]} />
            <Box x={cx - 74} y={116} w={148} h={54} t={t} sub={`hàng ${SHARED.indexOf(t)} của E`} tone={t === '<EOS>' ? 'orange' : 'sky'} />
            <Down x={cx} y1={174} y2={214} />
            <Box x={cx - 48} y={218} w={96} h={40} t={i === 2 ? 'cao nhất' : 'thấp'} tone={i === 2 ? 'green' : 'gray'} strong={i === 2} />
          </g>
        );
      })}
      <T x={450} y={300} size={15} weight={600} color={MUTED}>điểm = vector cuối · hàng của từ</T>
    </Fig>
  );
}

export const VOCABULARY_SLIDES = {
  'vc-lookup': slide(<><B>Từ vựng</B> (vocabulary) là danh sách mọi token mô hình biết. Mỗi token có một số thứ tự cố định.</>, <Lookup />),
  'vc-separate': slide(<>Trong ví dụ của ta, Encoder và Decoder có <B>hai từ vựng riêng</B>. "Je" không có trong bảng bên phải.</>, (
    <Fig h={266} label="Từ vựng của Encoder có 4 token, của Decoder có 5 token">
      <Frame x={130} y={4} w={290} h={256} tone="enc" />
      <Frame x={480} y={4} w={290} h={256} tone="dec" />
      <VocabList x={160} y={34} items={FR_VOCAB} title="Encoder" tone="sky" />
      <VocabList x={510} y={34} items={EN_VOCAB} title="Decoder" tone="violet" />
    </Fig>
  )),
  'vc-shared': slide(<>Transformer gốc gộp hai ngôn ngữ vào <B>một từ vựng chung</B>. Với ví dụ này, bảng chung có 8 token.</>, <Shared />),
  'vc-size': slide(<>Từ vựng nhỏ làm <B>câu dài ra</B>. Từ vựng lớn làm <B>ma trận embedding phình to</B>.</>, <SizeTrade />),
  'vc-real': slide(<>Các mô hình thật chọn mức ở giữa, từ <B>vài chục nghìn đến hơn một trăm nghìn</B> token.</>, <RealSizes />),
  'vc-three': slide(<>Kích thước từ vựng xuất hiện ở <B>ba ma trận</B>. Với 37 000 token và vector 512 số, mỗi ma trận có gần 19 triệu số.</>, <ThreeMatrices />),
  'vc-tie': slide(<>Khi dùng từ vựng chung, Transformer gốc cho cả ba nơi dùng <B>cùng một ma trận E</B>. Cách này gọi là <B>Weight Tying</B>.</>, <ThreeMatrices tied cost />),
  'vc-tie-how': slide(<>Lớp cuối dùng lại E bằng cách so vector cuối với <B>từng hàng của E</B>. Từ nào giống nhất thì được điểm cao nhất.</>, <TieHow />),
};
