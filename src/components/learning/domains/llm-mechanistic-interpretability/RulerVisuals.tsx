// Chapter 1, what a vector holds (1.6): the vector a neuron reads with is drawn as a ruler, and words are laid on it.
// Every number was measured on GPT-2 small, layer 10, with the prompt "My friend Oliver Window" plus one word.
import { Arrow, B, Box, DEEP_BLUE, Fig, MUTED, Plus, slide, T, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Note, num, SENTENCE, SentenceRow, sentenceParts, tokenX } from './shared';

const MEASURED = 'Đo trên GPT-2 small, lớp 10';
const START = SENTENCE.slice(0, 4);

/** What neurons 2287 and 653 read from each word, before GELU. */
const READS = {
  went: [3.72, 0.86], go: [2.79, -0.49], walked: [2.52, 0.75], flew: [2.18, 1.02], moved: [1.78, 0.88], traveled: [2.88, 1.28], travel: [0.76, -1.06],
  ate: [-1.45, 0.8], eat: [-1.42, -0.54], slept: [-0.98, 0.84], wrote: [-1.84, 1.27], table: [-0.74, -1.47],
} as const satisfies Record<string, readonly [number, number]>;
type Word = keyof typeof READS;

// ── The two rulers. Ruler 2287 sits at the same place on every page that shows it. ──

const [LEFT, RIGHT, RULER_H] = [170, 880, 44];
const X = (v: number) => LEFT + (v + 2.3) * 107;
const RULERS = {
  2287: { y: 170, k: 0, tone: 'amber', what: 'đo di chuyển' },
  653: { y: 330, k: 1, tone: 'violet', what: 'đo quá khứ' },
} as const;
type Neuron = keyof typeof RULERS;

/** Ruler of one neuron with its name on the left. `ask` hides what it measures. */
const Ruler = ({ n, dim, ask }: { n: Neuron; dim?: boolean; ask?: boolean }) => {
  const { y, tone, what } = RULERS[n];
  const { fill, stroke, text } = TONES[tone];
  return (
    <g>
      <g opacity={dim ? 0.35 : 1}>
        <rect x={22} y={y - 6} width={134} height={56} rx={13} fill={fill} stroke={stroke} strokeWidth={1.8} />
        <T x={89} y={y + 17} size={15.5} weight={800} color={text}>{`neuron ${n}`}</T>
        <T x={89} y={y + 38} size={14.5} weight={ask ? 800 : 600} color={ask ? DEEP_BLUE : text}>{ask ? 'đo ??' : what}</T>
        <rect x={LEFT} y={y} width={RIGHT - LEFT} height={RULER_H} rx={7} fill="#F4F6F9" />
        <path d={`M ${X(0)} ${y} H ${RIGHT - 7} a 7 7 0 0 1 7 7 v ${RULER_H - 14} a 7 7 0 0 1 -7 7 H ${X(0)} z`} fill={fill} />
        <rect x={LEFT} y={y} width={RIGHT - LEFT} height={RULER_H} rx={7} fill="none" stroke={stroke} strokeWidth={2} />
        {Array.from({ length: 65 }, (_, i) => i - 22).map((k) => <path key={k} d={`M ${X(k / 10)} ${y + 1} v ${k % 10 === 0 ? 16 : k % 5 === 0 ? 11 : 6}`} stroke={stroke} strokeWidth={k % 10 === 0 ? 1.8 : 1.1} />)}
        {[-2, -1, 0, 1, 2, 3, 4].map((v) => <T key={v} x={X(v)} y={y + 35} size={14.5} weight={v ? 600 : 800} color={text}>{num(v)}</T>)}
        <path d={`M ${X(0)} ${y - 9} V ${y + 20}`} stroke={text} strokeWidth={3} />
      </g>
      {!dim && <T x={350} y={y + 65} size={14.5} color={MUTED}>neuron tắt</T>}
      {!dim && <T x={648} y={y + 65} size={14.5} weight={700} color={text}>neuron bật</T>}
    </g>
  );
};

type PinProps = { w: Word; n: Neuron; tone?: ToneName; up?: 0 | 1; dx?: number; bw?: number; op?: number };
/** A word pinned on a ruler at the number the neuron reads from it. `up` lifts the label one row, `dx` moves it aside. */
const Pin = ({ w, n, tone = 'orange', up = 0, dx = 0, bw = 58, op }: PinProps) => {
  const { y, k } = RULERS[n];
  const [v, x, top] = [READS[w][k], X(READS[w][k]), y - 60 - up * 52];
  const { stroke, text } = TONES[tone];
  return (
    <g opacity={op}>
      <path d={`M ${x} ${top + 44} V ${y}`} stroke={stroke} strokeWidth={2} />
      <Box x={x + dx - bw / 2} y={top} w={bw} h={44} rx={10} tone={tone} />
      <T x={x + dx} y={top + 19} size={15.5} weight={800} color={text}>{w}</T>
      <T x={x + dx} y={top + 37} size={14.5} weight={600} color={text}>{num(v, 2)}</T>
      <circle cx={x} cy={y + 1} r={6} fill={stroke} stroke="#FFFFFF" strokeWidth={2} />
    </g>
  );
};

/** The prompt with its last word lit, and a line from that word down the left edge to every `to` (y, end x). */
const Prompt = ({ last, tone = 'blue', to }: { last: string; tone?: ToneName; to: ReadonlyArray<readonly [number, number]> }) => {
  const row = sentenceParts([...START, last]);
  const x = row.tokenX(4);
  return (
    <g>
      <row.SentenceRow y={6} tones={{ 4: tone }} />
      {to.map(([y, end]) => <Arrow key={y} pts={[[x, 41], [x, 50], [4, 50], [4, y], [end, y]]} width={1.8} />)}
    </g>
  );
};
const RAIL = { 2287: [192, 21], 653: [352, 21] } as const;

/** Question of the lesson: one neuron, two last words, two results. */
const AskFig = () => (
  <Fig h={270} label="Cùng neuron 2287. Vector của went đọc ra 3.72, neuron bật. Vector của ate đọc ra −1.45, neuron tắt">
    {([['went', 'bật', 'orange', 0], ['ate', 'tắt', 'gray', 1]] as const).map(([w, state, tone, i]) => {
      const row = sentenceParts([...START, w]);
      const y = 62 + i * 122;
      return (
        <g key={w}>
          <g transform={`translate(${288 - row.tokenX(4)} 0)`}><row.SentenceRow y={y - 17} tones={{ 4: tone }} /></g>
          <Arrow pts={[[316, y], [344, y]]} />
          <rect x={348} y={y - 44} width={176} height={88} rx={14} fill={i ? '#F8FAFC' : TONES.orange.fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
          <T x={436} y={y - 19} size={15} weight={700} color={TONES[tone].text}>{`vector của "${w}"`}</T>
          {i === 0 ? <Box x={367} y={y - 6} w={138} h={36} rx={12} t="có gì ??" tone="blue" size={15.5} dash /> : [0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={367 + k * 23.4} y={y - 2} width={20} height={28} rx={5} fill="#E2E8F0" />)}
          <Arrow pts={[[526, y], [562, y]]} />
          <Arrow pts={[[698, y], [736, y]]} />
          <Box x={742} y={y - 23} w={94} h={46} t={num(READS[w][0], 2)} tone={tone} size={21} strong />
          <T x={850} y={y + 6} size={17} weight={800} anchor="start" color={TONES[tone].text}>{state}</T>
        </g>
      );
    })}
    <Box x={566} y={18} w={130} h={210} rx={16} t="neuron 2287" sub="cùng trọng số" tone="amber" size={16.5} />
    <Note y={262}>{MEASURED}</Note>
  </Fig>
);

/** First three of the 768 products, the sum, and where the sum lands on the ruler. */
const PRODUCTS = {
  went: { v: ['−0.36', '−0.27', '0.16'], p: ['0.00', '0.10', '−0.03'], tone: 'orange', note: 'Nhân từng cặp rồi cộng lại gọi là tích vô hướng. Hằng số −0.13 là của riêng neuron này' },
  ate: { v: ['−0.21', '0.04', '−0.10'], p: ['0.00', '−0.02', '0.02'], tone: 'blue', note: 'Các số trong hình đã làm tròn' },
} as const;
const ProductFig = ({ w }: { w: keyof typeof PRODUCTS }) => {
  const { v, p, tone, note } = PRODUCTS[w];
  const [r, x] = [READS[w][0], X(READS[w][0])];
  return (
    <Fig h={436} label={`Nhân từng cặp số của vector để đọc và vector của ${w} rồi cộng lại, được ${num(r, 2)}, nên ${w} nằm ở vạch ${num(r, 2)} trên thước`}>
      <Prompt last={w} tone={tone} to={[[326, 160]]} />
      <Ruler n={2287} ask />
      {w === 'ate' && <Pin w="went" n={2287} op={0.4} />}
      <Pin w={w} n={2287} tone={tone} />
      <Arrow pts={[[89, 224], [89, 274], [160, 274]]} color={TONES.amber.stroke} width={1.8} />
      {([['vector để đọc', ['0.00', '−0.36', '−0.19'], 'amber', 256], [`vector của "${w}"`, v, tone, 308], ['nhân từng cặp', p, 'plain', 362]] as const).map(([t, cells, k, y]) => (
        <g key={t}>
          <T x={308} y={y + 23} size={15.5} anchor="end" weight={700} color={TONES[k].text}>{t}</T>
          {cells.map((c, i) => <Box key={i} x={322 + i * 74} y={y} w={66} h={36} rx={10} t={c} tone={k} size={15.5} />)}
          <T x={558} y={y + 22} size={17} color={MUTED}>…</T>
        </g>
      ))}
      {([['×', 305], ['=', 358]] as const).map(([t, y]) => [0, 1, 2].map((i) => <T key={t + i} x={355 + i * 74} y={y} size={15} color={MUTED}>{t}</T>))}
      <Arrow pts={[[578, 380], [762, 380]]} width={2.4} />
      <T x={668} y={370} size={14.5} color={MUTED}>cộng đủ 768 số</T>
      <T x={668} y={401} size={14.5} color={MUTED}>và hằng số −0.13</T>
      <Box x={768} y={357} w={92} h={46} t={num(r, 2)} tone={tone} size={21} strong />
      <Arrow pts={w === 'went' ? [[x, 355], [x, 218]] : [[814, 355], [814, 246], [x, 246], [x, 218]]} color={TONES[tone].stroke} width={2.6} />
      <Note y={430}>{`${note}. ${MEASURED}`}</Note>
    </Fig>
  );
};

/** Eight words on ruler 2287. First the reader looks for what each side has in common, then the answer is filled in. */
const ManyFig = ({ known }: { known?: boolean }) => (
  <Fig h={342} label="Trên thước của neuron 2287, went, walked, flew, moved nằm bên phải vạch 0. table, slept, ate, wrote nằm bên trái">
    <Prompt last="chữ thử" to={[RAIL[2287]]} />
    <Ruler n={2287} ask={!known} />
    {([['went'], ['walked', 0, 10, 70], ['flew', 1], ['moved', 0, -12, 70]] as const).map(([w, up, dx, bw]) => <Pin key={w} w={w} n={2287} up={up} dx={dx} bw={bw} tone={known ? 'orange' : 'gray'} />)}
    {([['ate', 0], ['wrote', 1], ['slept', 1], ['table', 0]] as const).map(([w, up]) => <Pin key={w} w={w} n={2287} up={up} dx={w === 'table' ? 10 : 0} tone="gray" />)}
    <Box x={186} y={256} w={220} h={40} t={known ? 'không di chuyển' : 'có điểm gì chung ??'} tone={known ? 'gray' : 'blue'} size={16} dash={!known} />
    <Box x={520} y={256} w={256} h={40} t={known ? 'động từ di chuyển' : 'có điểm gì chung ??'} tone={known ? 'orange' : 'blue'} size={16} dash={!known} />
    <Note y={332}>{MEASURED}</Note>
  </Fig>
);

/** Both rulers under the prompt. The pins say what the page is about. */
const BothFig = ({ last, tone, dim, ask, note = MEASURED, label, children }: { last: string; tone?: ToneName; dim?: boolean; ask?: boolean; note?: string; label: string; children: React.ReactNode }) => (
  <Fig h={426} label={label}>
    <Prompt last={last} tone={tone} to={dim ? [RAIL[653]] : [RAIL[653], RAIL[2287]]} />
    <Ruler n={2287} dim={dim} />
    <Ruler n={653} ask={ask} />
    {children}
    <Note y={422}>{note}</Note>
  </Fig>
);
/** The label of a word slides from where "went" was to where the new word is. */
const Slid = ({ n, to }: { n: Neuron; to: Word }) => {
  const { y, k } = RULERS[n];
  const [a, b] = [X(READS.went[k]), X(READS[to][k])];
  const near = a - b < 60;
  return (
    <g>
      <Pin w="went" n={n} tone="gray" op={0.55} dx={near ? 28 : 0} />
      <Pin w={to} n={n} tone="blue" dx={near ? -34 : 0} />
      {!near && <Arrow pts={[[a - 33, y - 38], [b + 33, y - 38]]} color={DEEP_BLUE} width={2.6} />}
    </g>
  );
};

// ── Two physical rulers meeting at a corner ──

const C = [84, 260] as const;
const [FROM, TO, TALL] = [250, 425, 120];
/** Point `d` along a ruler that is turned `deg` from the floor. */
const along = (deg: number, d: number) => [C[0] + d * Math.cos((deg * Math.PI) / 180), C[1] - d * Math.sin((deg * Math.PI) / 180)] as const;

const Stick = ({ len, tone, deg = 0, dash }: { len: number; tone: ToneName; deg?: number; dash?: boolean }) => {
  const { fill, stroke } = TONES[tone];
  const s = deg ? -1 : 1;
  return (
    <g transform={`rotate(${-deg} ${C[0]} ${C[1]})`}>
      <rect x={C[0]} y={deg ? C[1] - 32 : C[1]} width={len} height={32} rx={5} fill={dash ? '#FFFFFF' : fill} stroke={stroke} strokeWidth={2} strokeDasharray={dash ? '7 5' : undefined} />
      {Array.from({ length: Math.floor(len / 10) - 1 }, (_, i) => i + 1).map((i) => <path key={i} d={`M ${C[0] + i * 10} ${C[1]} v ${s * (i % 5 ? 7 : 14)}`} stroke={stroke} strokeWidth={i % 5 ? 1.1 : 1.7} />)}
    </g>
  );
};
const Arc = ({ deg, r }: { deg: number; r: number }) => <path d={`M ${C[0] + r} ${C[1]} A ${r} ${r} 0 0 0 ${along(deg, r).join(' ')}`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.6} />;

const Kid = ({ x, op }: { x: number; op?: number }) => (
  <g opacity={op} transform={`translate(${x} ${C[1]})`} strokeLinecap="round">
    <path d="M -7 -36 V -5 M 7 -36 V -5" stroke="#475569" strokeWidth={9} />
    <path d="M -9 -3 h -6 M 9 -3 h 6" stroke="#334155" strokeWidth={6} />
    <path d="M -14 -72 L -25 -46 M 14 -72 L 25 -46" stroke="#F2C9A5" strokeWidth={7} />
    <path d="M -15 -70 q 0 -10 10 -10 h 10 q 10 0 10 10 l 3 38 h -36 z" fill="#6C9BCB" />
    <circle cy={-99} r={19} fill="#F7D9BC" />
    <path d="M -20 -99 a 20 21 0 0 1 40 0 q -9 -10 -17 -10 q -10 0 -23 10 z" fill="#5B4636" />
    <circle cx={-6} cy={-95} r={2} fill="#334155" />
    <circle cx={8} cy={-95} r={2} fill="#334155" />
    <path d="M -3 -88 q 4 4 8 0" stroke="#B45309" strokeWidth={1.8} fill="none" />
  </g>
);

const Result = ({ y, t, says, tone, color }: { y: number; t: string; says: string; tone: ToneName; color: ToneName }) => (
  <g>
    <Box x={644} y={y} w={244} h={70} rx={14} />
    <rect x={653} y={y + 13} width={5} height={46} rx={2.5} fill={TONES[tone].stroke} />
    <T x={670} y={y + 28} size={15} weight={700} anchor="start" color={TONES[tone].text}>{t}</T>
    <T x={670} y={y + 54} size={18} weight={800} anchor="start" color={TONES[color].text}>{says}</T>
  </g>
);

const AngleAskFig = () => (
  <Fig h={322} label="Hướng của neuron 653 có thể vuông góc với hướng của neuron 2287, hoặc nằm gần trùng với nó">
    <Stick len={450} tone="amber" />
    <Arrow pts={[[540, C[1] + 16], [606, C[1] + 16]]} color={TONES.amber.stroke} width={4} />
    <Stick len={180} tone="violet" deg={90} dash />
    <Arrow pts={[[C[0] - 16, 74], [C[0] - 16, 18]]} color={TONES.violet.stroke} width={4} />
    <Stick len={370} tone="violet" deg={30} dash />
    <Arrow pts={[375, 435].map((d) => [along(30, d)[0] - 8, along(30, d)[1] - 14] as const)} color={TONES.violet.stroke} width={4} />
    <Arc deg={90} r={104} />
    <Box x={118} y={84} w={126} h={36} rx={12} t="neuron 653 ??" tone="blue" size={15.5} dash />
    <T x={404} y={314} size={15.5} weight={700} color={TONES.amber.text}>neuron 2287, hướng "di chuyển"</T>
    <T x={92} y={40} size={15.5} weight={700} anchor="start" color={TONES.violet.text}>nếu vuông góc</T>
    <T x={284} y={58} size={15.5} weight={700} color={TONES.violet.text}>nếu gần trùng nhau</T>
    {(['vuông góc', 'gần trùng nhau'] as const).map((t, i) => (
      <g key={t}>
        <Box x={644} y={62 + i * 96} w={244} h={76} rx={14} tone="blue" dash />
        <T x={766} y={92 + i * 96} size={15.5} weight={700}>{`hai hướng ${t}`}</T>
        <T x={766} y={119 + i * 96} size={17} weight={800} color={DEEP_BLUE}>có lẫn không ??</T>
      </g>
    ))}
  </Fig>
);

/** Something moves along the floor ruler. The dashed lines show where it lands on the other ruler, before and after. */
const StageFig = ({ deg, len, names, results, verdict, tone, mover, children, label, note }: {
  deg: number; len: number; names: readonly [string, string]; results: readonly [string, string]; verdict: string; tone: ToneName; mover: (x: number, op?: number) => React.ReactNode; children?: React.ReactNode; label: string; note?: string;
}) => {
  const a = (deg * Math.PI) / 180;
  const feet = [FROM, TO].map((d) => d * Math.cos(a) + TALL * Math.sin(a));
  return (
    <Fig h={note ? 346 : 322} label={label}>
      <Stick len={520} tone="amber" />
      <Stick len={len} tone="violet" deg={deg} />
      <rect x={C[0] + FROM} y={C[1] + 1} width={TO - FROM} height={13} fill={TONES.orange.stroke} opacity={0.55} />
      {feet[1] - feet[0] > 20 && <path d={`M ${feet[0]} -7 H ${feet[1]}`} transform={`translate(${C[0]} ${C[1]}) rotate(${-deg})`} stroke={TONES.red.stroke} strokeWidth={13} opacity={0.55} />}
      {[FROM, TO].map((d, i) => <path key={d} d={`M ${C[0] + d} ${C[1] - TALL} L ${along(deg, feet[i]).join(' ')}`} stroke={TONES.violet.stroke} strokeWidth={2} strokeDasharray="6 5" />)}
      {feet[1] - feet[0] > 20 && feet.map((f) => <path key={f} d="M -11 0 V 11 H 0" transform={`translate(${along(deg, f).join(' ')}) rotate(${-deg})`} fill="none" stroke={TONES.violet.stroke} strokeWidth={1.8} />)}
      {mover(C[0] + FROM, 0.42)}
      {mover(C[0] + TO)}
      {feet.map((f) => <circle key={f} cx={along(deg, f)[0]} cy={along(deg, f)[1]} r={6} fill={TONES.violet.text} stroke="#FFFFFF" strokeWidth={2} />)}
      {[FROM, TO].map((d) => <circle key={d} cx={C[0] + d} cy={C[1]} r={6} fill={TONES.amber.text} stroke="#FFFFFF" strokeWidth={2} />)}
      <T x={404} y={314} size={15.5} weight={700} color={TONES.amber.text}>{names[0]}</T>
      {children}
      <Result y={24} t={names[0]} says={results[0]} tone="amber" color="orange" />
      <Result y={108} t={names[1]} says={results[1]} tone="violet" color={tone} />
      <Box x={644} y={196} w={244} h={46} t={verdict} tone={tone} size={16.5} strong />
      {note && <Note y={340}>{note}</Note>}
    </Fig>
  );
};
const kid = (x: number, op?: number) => (
  <g>
    <Kid x={x} op={op} />
    {!op && <Arrow pts={[[C[0] + FROM + 34, C[1] - 52], [C[0] + TO - 34, C[1] - 52]]} color={DEEP_BLUE} width={3} />}
  </g>
);
const chip = (x: number, op?: number) => (
  <g>
    <path d={`M ${x} ${C[1] - TALL + 34} V ${C[1]}`} stroke={TONES.amber.stroke} strokeWidth={2} strokeDasharray="6 5" opacity={op} />
    <rect x={x - 37} y={C[1] - TALL} width={74} height={34} rx={12} fill="#FFFFFF" />
    <Box x={x - 37} y={C[1] - TALL} w={74} h={34} t="vector" tone="blue" strong op={op} />
    {!op && <Arrow pts={[[C[0] + FROM + 43, C[1] - TALL + 17], [C[0] + TO - 43, C[1] - TALL + 17]]} color={DEEP_BLUE} width={3} />}
  </g>
);
const FLOOR_NAMES = ['thước trên sàn', 'thước chiều cao'] as const;

/** Edge of a ruler with a name on it, for a vector that plays the part of the ruler. */
const MiniRuler = ({ x, y, w, tone, t, sub }: { x: number; y: number; w: number; tone: ToneName; t: string; sub: string }) => (
  <g>
    <Box x={x} y={y} w={w} h={62} rx={7} tone={tone} />
    {Array.from({ length: Math.floor(w / 10) - 1 }, (_, i) => i + 1).map((i) => <path key={i} d={`M ${x + i * 10} ${y + 1} v ${i % 5 ? 6 : 11}`} stroke={TONES[tone].stroke} strokeWidth={i % 5 ? 1 : 1.6} />)}
    <T x={x + w / 2} y={y + 33} size={15.5} weight={800} color={TONES[tone].text}>{t}</T>
    <T x={x + w / 2} y={y + 52} size={14.5} weight={600} color={TONES[tone].text}>{sub}</T>
  </g>
);

const SameFig = () => (
  <Fig h={318} label="Ba phép đo ở các bài trước. Vector để đọc của neuron 2287 đo vector của went ra 3.72. Query của Oliver đo key của Window ra 5.74. Hàng Window của bảng unembedding đo phần ghi ra của head 7.10 ra 1.02">
    {([[204, 'cây thước, theo một hướng'], [502, 'vector được đo'], [680, 'đọc ra']] as const).map(([x, t]) => <T key={t} x={x} y={20} size={15} color={MUTED}>{t}</T>)}
    {([
      ['bài 1.5', 'amber', 'vector để đọc', 'của neuron 2287', 'vector', 'của "went"', '3.72', 'bật hay tắt'],
      ['bài 1.2', 'violet', 'query', 'của "Oliver" cuối prompt', 'key', 'của "Window"', '5.74', 'điểm chú ý'],
      ['bài 1.3', 'green', 'hàng "Window"', 'của bảng unembedding', 'phần ghi ra', 'của head 7.10', '1.02', 'điểm cho "Window"'],
    ] as const).map(([lesson, tone, a, a2, b, b2, v, out], i) => (
      <g key={lesson} transform={`translate(0 ${36 + i * 86})`}>
        <T x={4} y={36} size={15} anchor="start" color={MUTED}>{lesson}</T>
        <MiniRuler x={72} y={0} w={264} tone={tone} t={a} sub={a2} />
        <T x={374} y={38} size={22} weight={700} color={MUTED}>×</T>
        <Box x={412} y={2} w={180} h={58} t={b} sub={b2} tone="gray" size={15.5} />
        <T x={616} y={38} size={22} weight={700} color={MUTED}>=</T>
        <Box x={640} y={8} w={80} h={46} t={v} tone="blue" size={19} strong />
        <T x={734} y={37} size={15} anchor="start">{out}</T>
      </g>
    ))}
    <Note y={312}>Đo trên GPT-2 small. Số 3.72 đã cộng hằng số −0.13 của neuron</Note>
  </Fig>
);

/** Question for lesson 1.7: three layers write into the vector of "Window" before layer 7 measures it. */
const NextFig = () => {
  const y = 196;
  return (
    <Fig h={308} label="Head 4.11 ghi vào vector của Window ở lớp 4. Lớp 5 và lớp 6 ghi thêm. Lớp 7 đo lại thứ head 4.11 đã ghi, chưa biết ra bao nhiêu">
      <SentenceRow y={6} tones={{ 10: 'blue' }} fade />
      <Arrow pts={[[tokenX(10), 41], [tokenX(10), 54], [86, 54], [86, y - 28]]} width={2} />
      <path d={`M 160 ${y} H 716`} stroke="#94A3B8" strokeWidth={5} />
      <Box x={14} y={y - 26} w={146} h={52} t="vector" sub={'của "Window"'} tone="blue" size={15.5} />
      {([[246, 'lớp 4', 'green', 'head 4.11'], [398, 'lớp 5', 'gray', 'các khối'], [550, 'lớp 6', 'gray', 'các khối']] as const).map(([x, layer, tone, t]) => (
        <g key={layer}>
          <T x={x} y={90} size={15} weight={700} color={TONES[tone].text}>{layer}</T>
          <Box x={x - 58} y={100} w={116} h={42} t={t} tone={tone} size={15.5} />
          <Arrow pts={[[x, 144], [x, y - 14]]} color={TONES[tone].stroke} width={2.4} />
          <T x={x + 12} y={168} size={14.5} anchor="start" color={TONES[tone].text}>ghi thêm</T>
          <Plus x={x} y={y} />
        </g>
      ))}
      <T x={804} y={y - 42} size={15} weight={700} color={TONES.violet.text}>lớp 7</T>
      <MiniRuler x={718} y={y - 31} w={172} tone="violet" t="đo thứ head 4.11" sub="đã ghi" />
      <Arrow pts={[[804, y + 33], [804, y + 58]]} color={TONES.violet.stroke} width={2.4} />
      <Box x={764} y={y + 62} w={80} h={44} t="??" tone="blue" size={19} dash />
      <T x={748} y={y + 89} size={15.5} weight={700} anchor="end" color={DEEP_BLUE}>còn đọc được bao nhiêu</T>
    </Fig>
  );
};

export const RULER_SLIDES = {
  'dr-ask': slide(<>Ở bài 1.5, neuron 2287 đọc "went" ra 3.72 còn đọc "ate" ra −1.45. Vậy vector của "went" <B>có gì</B> mà vector của "ate" không có?</>, <AskFig />),
  'dr-went': slide(<>Hãy coi vector để đọc như <B>một cây thước</B>. Nhân từng cặp số rồi cộng lại thì được 3.72, nên "went" nằm ở vạch 3.72.</>, <ProductFig w="went" />),
  'dr-ate': slide(<>Đo "ate" bằng đúng cây thước đó thì được −1.45. Chữ này nằm <B>bên trái vạch 0</B>, tức là phía neuron tắt, còn "went" nằm phía bật.</>, <ProductFig w="ate" />),
  'dr-what': slide(<>Để biết cây thước này đo điều gì, ta <B>thay chữ cuối</B> của prompt rồi đo lại. Những chữ nằm cùng một bên có điểm gì chung?</>, <ManyFig />),
  'dr-move': slide(<>Bên phải toàn là động từ di chuyển, bên trái thì không. Vậy "went" khác "ate" ở chỗ nó chứa thông tin <B>di chuyển</B>.</>, <ManyFig known />),
  'dr-past': slide(<>"went" còn ở thì quá khứ. Neuron 653 có một cây thước khác để đo điều đó. Chữ <B>quá khứ</B> nằm bên phải, chữ hiện tại nằm bên trái.</>, (
    <BothFig last="chữ thử" dim note={`${MEASURED}. Thử 20 cặp động từ, thước này tách đúng 18 cặp`} label="Trên thước của neuron 653, went, ate, traveled nằm bên phải vạch 0. go, eat, travel nằm bên trái">
      {([['go', 1, 6], ['eat', 0, -14], ['travel', 1, -14]] as const).map(([w, up, dx]) => <Pin key={w} w={w} n={653} tone="gray" up={up} dx={dx} />)}
      {([['went', 1, 0, 58], ['ate', 0, -26, 58], ['traveled', 0, 14, 82]] as const).map(([w, up, dx, bw]) => <Pin key={w} w={w} n={653} tone="violet" up={up} dx={dx} bw={bw} />)}
    </BothFig>
  )),
  'dr-both': slide(<>Đặt "went" lên cả hai thước thì neuron nào cũng bật. Một vector <B>chứa cả hai thông tin</B>, mỗi thước đọc ra một thông tin.</>, (
    <BothFig last="went" tone="orange" label="went nằm ở 3.72 trên thước 2287 và 0.86 trên thước 653"><Pin w="went" n={2287} /><Pin w="went" n={653} tone="violet" /></BothFig>
  )),
  'dr-go': slide(<>Giờ chỉ đổi thì, từ "went" sang "go". <B>Neuron 653 tắt</B>. Neuron 2287 giảm còn 2.79 nhưng vẫn bật, vì "go" vẫn là di chuyển.</>, (
    <BothFig last="go" label="Đổi went thành go. Trên thước 2287 từ 3.72 xuống 2.79, vẫn bật. Trên thước 653 từ 0.86 xuống −0.49, tắt"><Slid n={2287} to="go" /><Slid n={653} to="go" /></BothFig>
  )),
  'dr-eat': slide(<>Đổi "went" sang "ate" thì vẫn là quá khứ, nhưng không còn di chuyển. Neuron 2287 tắt, còn số trên thước 653 <B>gần như đứng yên</B>.</>, (
    <BothFig last="ate" label="Đổi went thành ate. Trên thước 2287 từ 3.72 xuống −1.45, tắt. Trên thước 653 từ 0.86 xuống 0.80, vẫn bật"><Slid n={2287} to="ate" /><Slid n={653} to="ate" /></BothFig>
  )),
  'dr-angle': slide(<>Vector để đọc nào cũng chỉ về <B>một hướng</B>, và cây thước nằm dọc theo hướng đó. Hai hướng vuông góc hay gần trùng nhau thì có lẫn không?</>, <AngleAskFig />),
  'dr-best': slide(<>Thử với hai cây thước quen thuộc. Khi chúng <B>vuông góc</B>, em bé bước sang ngang thì số trên sàn tăng, còn chiều cao không đổi.</>, (
    <StageFig deg={90} len={236} names={FLOOR_NAMES} results={['tăng', 'không đổi']} verdict="không lẫn" tone="green" mover={kid} label="Thước chiều cao dựng vuông góc với thước trên sàn. Em bé bước ngang, số đo chiều cao không đổi">
      <T x={102} y={38} size={15.5} weight={700} anchor="start" color={TONES.violet.text}>thước chiều cao</T>
      <path d={`M ${C[0]} ${C[1] - 20} h 20 v 20`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.6} />
      <T x={C[0] + 30} y={C[1] - 26} size={15.5} weight={800} anchor="start" color={DEEP_BLUE}>vuông góc</T>
    </StageFig>
  )),
  'dr-worst': slide(<>Giờ đặt thước chiều cao <B>nghiêng về phía sàn</B>. Em bé chỉ bước sang ngang, không cao thêm, mà số đo chiều cao cũng tăng.</>, (
    <StageFig deg={30} len={462} names={FLOOR_NAMES} results={['tăng', 'cũng tăng']} verdict="bị lẫn" tone="red" mover={kid} label="Thước chiều cao đặt nghiêng 30 độ. Em bé bước ngang, số đo chiều cao cũng tăng">
      <T x={222} y={64} size={15.5} weight={700} color={TONES.violet.text}>thước chiều cao</T>
      <T x={222} y={84} size={15.5} weight={700} color={TONES.violet.text}>bị đặt nghiêng</T>
      <Arc deg={30} r={84} />
    </StageFig>
  )),
  'dr-measured': slide(<>Góc giữa hai hướng thật là <B>88.6 độ</B>, gần như vuông góc. Nếu vector dịch 100 bước theo hướng "di chuyển" thì thước "quá khứ" chỉ nhích khoảng 2 bước.</>, (
    <StageFig deg={88.6} len={236} names={['neuron 2287, di chuyển', 'neuron 653, quá khứ']} results={['dịch 100 bước', 'nhích khoảng 2 bước']} verdict="gần như không lẫn" tone="green" mover={chip} label="Hai hướng thật tạo thành góc 88.6 độ" note="Góc đo trên GPT-2 small, lớp 10. Số bước tính từ góc, vị trí của vector là minh họa">
      <T x={102} y={38} size={15.5} weight={700} anchor="start" color={TONES.violet.text}>neuron 653, quá khứ</T>
      <Arc deg={88.6} r={40} />
      <T x={C[0] + 46} y={C[1] - 30} size={18} weight={800} anchor="start" color={DEEP_BLUE}>88.6°</T>
    </StageFig>
  )),
  'dr-same': slide(<>Không chỉ neuron mới đo như vậy. Ở các bài trước, tích vô hướng nào cũng có một vector làm <B>cây thước</B> và một vector được đặt lên để đo.</>, <SameFig />),
  'dr-next': slide(<>Giờ ta biết cách đọc một vector. Nhưng lớp nào cũng <B>ghi thêm</B> vào nó, vậy thứ head 4.11 ghi ở lớp 4 thì tới lớp 7 còn đọc được không?</>, <NextFig />),
};
