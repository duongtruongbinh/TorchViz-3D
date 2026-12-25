// Vocabulary
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, Frame, Grid, MUTED, slide, T, TONES, type ToneName } from './kit';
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
    <Fig h={214} label="Từ Je được tra trong từ vựng và đổi thành số 1">
      <VocabList x={80} y={22} items={FR_VOCAB} title="Từ vựng" tone="sky" />
      <Box x={560} y={24} w={180} h={42} t="Je" tone="green" size={17} />
      <Down x={650} y1={70} y2={104} />
      <T x={666} y={92} anchor="start" size={14.5} color={MUTED}>tra bảng</T>
      <Box x={560} y={108} w={180} h={42} t={FR_VOCAB.indexOf('Je')} tone="gray" size={17} strong />
    </Fig>
  );
}

function Shared() {
  // Rows are 34 high and 42 apart, the first one starts at y = 38. <EOS> belongs to both languages.
  const top = (row: number) => 38 + row * 42;
  const eos = SHARED.indexOf('<EOS>');
  const span = (from: number, to: number) => ({ y1: top(from), y2: top(to) + 34, mid: (top(from) + top(to) + 34) / 2 });
  const fr = span(0, eos);
  const en = span(eos, SHARED.length - 1);
  return (
    <Fig h={376} label="Một từ vựng chung, bốn hàng đầu là token tiếng Pháp, năm hàng cuối là token tiếng Anh, EOS dùng cho cả hai">
      <VocabList x={335} y={22} items={SHARED} title="Từ vựng chung" tone="sky" />
      <path d={`M 322 ${fr.y1} H 306 V ${fr.y2} H 322`} fill="none" stroke={DEEP_BLUE} strokeWidth="2.6" />
      <path d={`M 578 ${en.y1} H 594 V ${en.y2} H 578`} fill="none" stroke={DEEP_BLUE} strokeWidth="2.6" />
      <Box x={110} y={fr.mid - 25} w={180} h={50} t="Tiếng Pháp" tone="enc" size={17} />
      <Box x={610} y={en.mid - 25} w={180} h={50} t="Tiếng Anh" tone="dec" size={17} />
    </Fig>
  );
}

function SizeTrade() {
  const col = (cx: number, title: string, pieces: string[], vocab: string[], note: string, tone: ToneName) => {
    const w = pieces.length === 1 ? 118 : 38;
    const x = cx - (pieces.length * (w + 6) - 6) / 2;
    return (
      <g>
        <T x={cx} y={24} size={17} weight={800} color={TONES[tone].text}>{title}</T>
        {pieces.map((p, i) => <Box key={i} x={x + i * (w + 6)} y={44} w={w} h={34} t={p} tone={tone} rx={10} />)}
        <T x={cx} y={100} size={14.5} weight={700} color={TONES[tone].text}>{pieces.length} token</T>
        {vocab.map((t, i) => (t === '…'
          ? <T key={i} x={cx} y={150 + i * 32} size={18} color={MUTED}>⋮</T>
          : <Box key={i} x={cx - 70} y={130 + i * 32} w={140} h={28} t={t} tone="plain" rx={8} size={14} />))}
        <T x={cx} y={130 + vocab.length * 32 + 20} size={14.5} weight={700} color={TONES[tone].text}>{note}</T>
      </g>
    );
  };
  return (
    <Fig h={416} label="Tách theo chữ cái thì từ vựng có 26 dòng và student thành 7 token, tách theo từ thì student là 1 token nhưng từ vựng cần mỗi từ một dòng">
      <T x={150} y={66} size={15} anchor="end">Từ "student"</T>
      <T x={150} y={150} size={15} anchor="end">Từ vựng</T>
      {col(345, 'Tách theo chữ cái', [...'student'], ['a', 'b', '…', 'z'], '26 dòng là đủ', 'sky')}
      {col(690, 'Tách theo từ', ['student'], ['a', '…', 'student', 'students', 'study', '…', 'zoo'], 'mỗi từ cần một dòng', 'orange')}
    </Fig>
  );
}

const GROW: ReadonlyArray<{ rows: number; added: readonly string[]; tokens: readonly string[] }> = [
  { rows: 26, added: [], tokens: [...'playing'] },
  { rows: 27, added: ['ing'], tokens: ['p', 'l', 'a', 'y', 'ing'] },
  { rows: 28, added: ['ing', 'play'], tokens: ['play', 'ing'] },
];

/** The vocabulary gains one row per step while the same word needs fewer tokens. */
function Grow() {
  const width = (t: string) => (t.length > 1 ? 66 : 38);
  return (
    <Fig h={262} label="Từ vựng 26 chữ cái tách playing thành 7 token, thêm ing còn 5 token, thêm play còn 2 token">
      <T x={150} y={22} size={16} weight={800} color={TONES.sky.text}>Từ vựng</T>
      <T x={600} y={22} size={16} weight={800} color={TONES.sky.text}>Từ "playing"</T>
      {GROW.map(({ rows, added, tokens }, i) => {
        const y = 44 + i * 78;
        let x = 455;
        return (
          <g key={rows}>
            <Box x={30} y={y} w={96} h={38} t="a … z" tone="gray" rx={10} />
            {added.map((t, k) => <Box key={t} x={134 + k * 74} y={y} w={66} h={38} t={t} tone={k === added.length - 1 ? 'orange' : 'gray'} rx={10} />)}
            <T x={300} y={y + 25} anchor="start" size={15} color={MUTED}>{rows} dòng</T>
            <Arrow pts={[[380, y + 19], [436, y + 19]]} />
            {tokens.map((t, k) => {
              const at = x;
              x += width(t) + 6;
              return <Box key={k} x={at} y={y} w={width(t)} h={38} t={t} tone={t === added[added.length - 1] ? 'orange' : 'sky'} rx={10} />;
            })}
            <T x={800} y={y + 25} anchor="start" size={15} color={MUTED}>{tokens.length} token</T>
          </g>
        );
      })}
    </Fig>
  );
}

// Sizes and algorithms read from the published tokenizers and model configs.
const SIZES: ReadonlyArray<readonly [string, string, number]> = [
  ['BERT base', 'WordPiece', 30522], ['Llama 2', 'BPE', 32000], ['T5 small', 'Unigram', 32128], ['Transformer 2017', 'BPE', V],
  ['GPT-2', 'BPE', 50257], ['Llama 3', 'BPE', 128256], ['GPT-4o', 'BPE', 200019],
];
const RealSizes = () => (
  <Fig h={312} label="Thuật toán và vocab_size của bảy mô hình thật">
    <T x={170} y={18} anchor="end" size={14.5} color={MUTED}>Mô hình</T>
    <T x={190} y={18} anchor="start" size={14.5} color={MUTED}>Thuật toán</T>
    <T x={300} y={18} anchor="start" size={14.5} color={MUTED}>vocab_size</T>
    {SIZES.map(([name, algorithm, size], i) => (
      <g key={name}>
        <T x={170} y={55 + i * 40} anchor="end">{name}</T>
        <T x={190} y={55 + i * 40} anchor="start" size={14.5} weight={600} color={MUTED}>{algorithm}</T>
        <rect x={300} y={35 + i * 40} width={(440 * size) / 200019} height="30" rx="8" fill={DEEP_BLUE} opacity="0.75" />
        <T x={308 + (440 * size) / 200019} y={55 + i * 40} anchor="start">{size === V ? 'khoảng 37 000' : thousands(size)}</T>
      </g>
    ))}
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

// The GPT-4 split comes from running its tokenizer (tiktoken, cl100k_base); leading spaces are left out.
const SPLITS: ReadonlyArray<{ name: string; tokens: readonly string[]; tone: ToneName }> = [
  { name: 'GPT-4', tokens: ['Je', 'suis', 'ét', 'udiant'], tone: 'gray' },
  { name: 'Từ đây về sau', tokens: ['Je', 'suis', 'étudiant'], tone: 'green' },
];

function WordLevel() {
  return (
    <Fig h={220} label="GPT-4 tách Je suis étudiant thành bốn token, chương này tách thành ba token, mỗi từ một token">
      <Box x={330} y={4} w={270} h={42} t={'"Je suis étudiant"'} tone="plain" size={17} />
      <Down x={465} y1={52} y2={84} />
      {SPLITS.map(({ name, tokens, tone }, i) => {
        const y = 92 + i * 70;
        const w = (450 - (tokens.length - 1) * 8) / tokens.length;
        return (
          <g key={name}>
            <T x={215} y={y + 26} anchor="end" size={15.5} weight={800} color={TONES[tone].text}>{name}</T>
            {tokens.map((t, k2) => <Box key={t} x={240 + k2 * (w + 8)} y={y} w={w} h={40} t={t} tone={tone} strong={tone === 'green'} size={16} />)}
            <T x={712} y={y + 26} anchor="start" size={15} color={MUTED}>{tokens.length} token</T>
          </g>
        );
      })}
    </Fig>
  );
}

export const VOCABULARY_SLIDES = {
  'vc-word-level': slide(<>Ta đã biết câu được tách thành <B>token</B>, có thể là một từ hoặc một phần của từ. Để giữ đơn giản, từ đây ta coi <B>mỗi token là một từ</B>.</>, <WordLevel />),
  'vc-lookup': slide(<>Mỗi token trong từ vựng có một số thứ tự cố định, gọi là <B>Token ID</B>. Mô hình chỉ nhận các số này.</>, <Lookup />),
  'vc-separate': slide(<>Bài toán dịch có hai ngôn ngữ, nên ví dụ của ta dùng <B>hai từ vựng riêng</B>. "Je" không có trong bảng bên phải.</>, (
    <Fig h={266} label="Từ vựng tiếng Pháp có 4 token, tiếng Anh có 5 token">
      <Frame x={130} y={4} w={290} h={256} tone="enc" />
      <Frame x={480} y={4} w={290} h={256} tone="dec" />
      <VocabList x={160} y={34} items={FR_VOCAB} title="Tiếng Pháp" tone="sky" />
      <VocabList x={510} y={34} items={EN_VOCAB} title="Tiếng Anh" tone="violet" />
    </Fig>
  )),
  'vc-shared': slide(<>Transformer gốc gộp hai ngôn ngữ vào <B>một từ vựng chung</B>. Với ví dụ này, bảng chung có 8 token.</>, <Shared />),
  'vc-size': slide(<>Tách theo chữ cái thì từ vựng nhỏ, nhưng mỗi câu cần <B>nhiều token</B>. Tách theo từ thì ít token, nhưng <B>từ vựng rất lớn</B>.</>, <SizeTrade />),
  'vc-grow': slide(<>Một số thuật toán như <B>BPE</B> và <B>WordPiece</B> bắt đầu từ chữ cái rồi thêm dần các token dài hơn. Chúng dừng khi từ vựng đủ số dòng ta đặt trước.</>, <Grow />),
  'vc-real': slide(<>Số dòng đặt trước đó gọi là <B>vocab_size</B>. Không có con số đúng cho mọi trường hợp, nên mỗi mô hình <B>chọn một khác</B>.</>, <RealSizes />),
  'vc-three': slide(<>Kích thước từ vựng xuất hiện ở <B>ba ma trận</B>. Với 37 000 token và vector 512 số, mỗi ma trận có gần 19 triệu số.</>, <ThreeMatrices />),
  'vc-tie': slide(<>Khi dùng từ vựng chung, Transformer gốc cho cả ba nơi dùng <B>cùng một ma trận E</B>. Cách này gọi là <B>Weight Tying</B>.</>, <ThreeMatrices tied cost />),
  'vc-tie-how': slide(<>Lớp cuối dùng lại E bằng cách so vector cuối với <B>từng hàng của E</B>. Từ nào giống nhất thì được điểm cao nhất.</>, <TieHow />),
};
