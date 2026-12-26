// The Weight Tying lesson: one matrix with a row per vocabulary entry, used at both ends of the model.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, Grid, MUTED, slide, T, Table, type ToneName, TONES, Vec } from './kit';
import { BASE_MODEL, millions } from './tokenization';
import { argmax, DEC_EMB, DEC_INPUT, DEC_OUT, EN_VOCAB, matmul, show, showRows, transpose } from './transformerNumbers';

const { vocab: V, d: D } = BASE_MODEL;

/** The three places where a matrix has one row (or column) per vocabulary entry. */
function ThreeMatrices({ tied }: { tied?: boolean }) {
  const items = [
    { cx: 170, t: 'Embedding của Encoder', tone: 'green' as const },
    { cx: 450, t: 'Embedding của Decoder', tone: 'sky' as const },
    { cx: 730, t: 'Lớp Linear cuối', tone: 'violet' as const },
  ];
  const tone = (t: ToneName): ToneName => (tied ? 'blue' : t);
  return (
    <Fig h={tied ? 330 : 270} label="Ba ma trận có kích thước theo từ vựng">
      {items.map((m) => (
        <g key={m.t}>
          <T x={m.cx} y={24} size={15.5} weight={800} color={TONES[tone(m.tone)].text}>{m.t}</T>
          <Grid x={m.cx - 61} y={62} rows={6} cols={4} cw={28} ch={22} gap={4} cell={() => ({ fill: tied ? '#A9C3E3' : TONES[m.tone].fill })} />
          <T x={m.cx} y={52} size={14} weight={600} color={MUTED}>512</T>
          <T x={m.cx - 74} y={144} anchor="end" size={14} weight={600} color={MUTED}>37 000</T>
          <T x={m.cx} y={244} size={15} weight={800}>{tied ? 'E' : `${millions(V * D)} số`}</T>
        </g>
      ))}
      {tied && <Arrow pts={[[262, 138], [312, 138]]} color={DEEP_BLUE} head={false} dash="5 5" />}
      {tied && <Arrow pts={[[542, 138], [592, 138]]} color={DEEP_BLUE} head={false} dash="5 5" />}
      {tied && <T x={450} y={304} size={17} weight={800} color={DEEP_BLUE}>{`${millions(3 * V * D)} số giảm còn ${millions(V * D)} số`}</T>}
    </Fig>
  );
}

// The Decoder after reading "<EOS> I am a", scored against its own embedding matrix.
const E = EN_VOCAB.map((t) => DEC_EMB[DEC_INPUT.indexOf(t)]);
const OUT = DEC_OUT[DEC_INPUT.indexOf('a')];
const SCORES = matmul([OUT], transpose(E))[0];
const BEST = argmax(SCORES);

/** The same table read in two directions: from a word to its row, from a vector to the closest row. */
function TwoWays() {
  const table = (x: number, all: boolean) => (
    <Grid x={x} y={62} rows={5} cols={4} cw={30} ch={26} gap={4} rowLabels={EN_VOCAB} cell={(i) => ({ fill: i === BEST ? '#A9C3E3' : all ? '#DCE8F5' : '#F1F5F9' })} />
  );
  return (
    <Fig h={250} label="Embedding lấy hàng student để đổi từ thành vector. Lớp Linear cuối so vector với mọi hàng để tìm ra từ student">
      <T x={212} y={22} size={17} weight={800}>Embedding</T>
      <Box x={6} y={151} w={84} h={36} t="student" tone="sky" />
      <Arrow pts={[[94, 169], [118, 169]]} />
      {table(194, false)}
      <Arrow pts={[[332, 169], [354, 169]]} />
      <Box x={358} y={151} w={76} h={36} t="vector" tone="gray" />
      <path d="M 452 14 V 236" stroke="#E2E8F0" strokeWidth="2" />
      <T x={682} y={22} size={17} weight={800}>Lớp Linear cuối</T>
      <Box x={474} y={118} w={76} h={36} t="vector" tone="gray" />
      <Arrow pts={[[554, 136], [580, 136]]} />
      {table(646, true)}
      <Arrow pts={[[784, 169], [806, 169]]} />
      <Box x={810} y={151} w={84} h={36} t="student" tone="sky" />
      <T x={260} y={236} color={MUTED} weight={600}>lấy đúng một hàng</T>
      <T x={682} y={236} color={MUTED} weight={600}>so với mọi hàng</T>
    </Fig>
  );
}

/** Dot product of the last vector with every row of E. */
function Scores() {
  const rows = showRows(E);
  const y = (i: number) => 58 + i * 46;
  return (
    <Fig h={330} label={`Nhân vector cuối của Decoder với từng hàng của E, từ ${EN_VOCAB[BEST]} được điểm cao nhất là ${show(SCORES[BEST])}`}>
      <T x={122} y={128} weight={800}>Vector của Decoder</T>
      <Vec x={6} y={142} v={showRows([OUT])[0]} tone="gray" />
      <T x={270} y={172} size={24} weight={800}>·</T>
      <T x={500} y={30} size={17} weight={800} color={DEEP_BLUE}>E</T>
      {EN_VOCAB.map((t, i) => (
        <g key={t}>
          <T x={370} y={y(i) + 23} anchor="end" weight={i === BEST ? 800 : 600}>{t}</T>
          <Grid x={384} y={y(i)} rows={1} cols={4} cw={54} ch={36} gap={5} cell={(_, j) => ({ t: rows[i][j], fill: i === BEST ? '#A9C3E3' : TONES.sky.fill })} />
          <Arrow pts={[[624, y(i) + 18], [666, y(i) + 18]]} />
          <Box x={670} y={y(i)} w={92} h={36} t={show(SCORES[i])} tone={i === BEST ? 'blue' : 'gray'} size={16} strong={i === BEST} />
        </g>
      ))}
      <T x={716} y={30} size={17} weight={800}>Điểm</T>
      <T x={450} y={318} size={15} weight={600} color={MUTED}>{`"${EN_VOCAB[BEST]}": ${OUT.map((v, k) => `${show(v)} × ${show(E[BEST][k])}`).join(' + ').replace(/−([\d.]+) ×/g, '(−$1) ×').replace(/× −([\d.]+)/g, '× (−$1)')} ≈ ${show(SCORES[BEST])}`}</T>
    </Fig>
  );
}

// Press and Wolf, 2017, table 8, English to French: millions of parameters and test BLEU.
const PRESS = [['Không dùng chung', 168, 33.13], ['Hai ma trận của Decoder', 122, 33.26], ['Cả ba ma trận', 80, 33.46]] as const;
function Effect() {
  return (
    <Fig h={216} label={PRESS.map(([t, p, b]) => `${t}, ${p} triệu tham số, BLEU ${b}`).join('. ')}>
      <T x={250} y={22} anchor="start" size={15} weight={800}>Số tham số</T>
      <T x={820} y={22} size={15} weight={800}>BLEU</T>
      <Bars x={10} y={40} items={PRESS.map(([t, p]) => [t, p] as const)} full={168} labelW={240} w={420} h={34} gap={14} fmt={(v) => `${v} triệu`} best={2} />
      {PRESS.map(([t, , b], i) => <T key={t} x={820} y={63 + i * 48} size={17} weight={i === 2 ? 800 : 600}>{b.toFixed(2)}</T>)}
      <T x={450} y={206} size={14} weight={500} color={MUTED}>Mô hình dịch dùng RNN, bảng 8 của Press và Wolf, 2017. BLEU đo độ giống bản dịch mẫu, càng cao càng tốt</T>
    </Fig>
  );
}

/** vocab_size, hidden size and parameter count from the published configs. */
const WHO = [['GPT-2 small', 'có', 50257 * 768, 124439808], ['Llama 3.2 1B', 'có', 128256 * 2048, 1235814400], ['Llama 3 8B', 'không', 128256 * 4096, 8030261248]] as const;

export const WEIGHT_TYING_SLIDES = {
  'wt-three': slide(<>Kích thước từ vựng xuất hiện ở <B>ba ma trận</B>. Với 37 000 token và vector 512 số, mỗi ma trận có gần 19 triệu số.</>, <ThreeMatrices />),
  'wt-two-ways': slide(<>Embedding và lớp Linear cuối làm hai việc <B>ngược nhau</B>. Một bên đổi từ thành vector, bên kia tìm từ hợp nhất với vector. Cả hai đều cần một hàng số cho mỗi từ.</>, <TwoWays />),
  'wt-tie': slide(<>Vì vậy có thể dùng chung một bảng. Transformer gốc cho cả ba nơi dùng <B>cùng một ma trận E</B>, cách này gọi là <B>Weight Tying</B>.</>, <ThreeMatrices tied />),
  'wt-scores': slide(<>Lớp cuối nhân vector của Decoder với <B>từng hàng của E</B>. Trong ví dụ của ta, sau khi viết "I am a" thì <B>"{EN_VOCAB[BEST]}"</B> được điểm cao nhất.</>, <Scores />),
  'wt-effect': slide(<>Trong một thí nghiệm dịch Anh sang Pháp, dùng chung cả ba ma trận làm mô hình nhỏ đi <B>hơn một nửa</B> mà điểm dịch không giảm.</>, <Effect />),
  'wt-who': slide(<>Mô hình càng nhỏ thì ma trận này chiếm phần càng lớn, nên dùng chung càng <B>tiết kiệm</B>. Llama 3 8B thì để riêng hai ma trận.</>, (
    <Table head={['Mô hình', 'Dùng chung', 'Một ma trận', 'So với cả mô hình']} hl={3} rows={WHO.map(([t, tied, size, total]) => [t, tied, millions(size), `${((100 * size) / total).toFixed(1)}%`])} />
  )),
};
