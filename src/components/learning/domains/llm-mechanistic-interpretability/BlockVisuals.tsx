// Lesson 1.5: where "to" comes from when GPT-2 has read only "My friend Oliver Window went", with one MLP block worked out by hand on one board. The rows are neurons, the coloured columns are weights, and every page fills one more
// of the three empty columns. The numbers follow from M and NEURONS.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { MID, PITCH, ROW_H, ROW_Y, s0, SheetCell, Sign, StripTitle, StripVec } from './ToyHead';
import { Hot, ILLUSTRATIVE, Known, NamedVec, Note, num, SENTENCE, sentenceParts } from './shared';

/** What GPT-2 has read so far. The next word is still open. */
const READ = 4;
const { tokenX, SentenceRow } = sentenceParts([...SENTENCE.slice(0, READ + 1), '??']);
const Prompt = ({ y = 2 }: { y?: number }) => <SentenceRow y={y} tones={{ [READ]: 'gray', [READ + 1]: 'blue' }} />;
/** Words of the small example, and what each number of its vectors stands for. */
const TOY = ['Oliver', 'Window', 'went', '??'] as const;
const NAMES = ['Oliver', 'went', 'to'] as const;

/** The token "went", (0, 1, 0), after a head added (1, 0, 0) for the "Oliver" before it. */
const M = [1, 1, 0] as const;
const NEURONS = [
  { finds: 'tên và "went"', read: [1, 1, 0], bias: -1, write: [0, 0, 2] },
  { finds: 'chữ "to"', read: [0, 0, 1], bias: 0, write: [0, 0, -1] },
  { finds: 'tên, thiếu "went"', read: [1, -2, 0], bias: 0, write: [0, 0, -1] },
  { finds: 'chữ "went"', read: [0, 2, 0], bias: 0, write: [0, -0.5, 0] },
] as const;
const plain = (v: number) => num(v, v % 1 ? 1 : 0);
const total = (rows: ReadonlyArray<readonly number[]>) => [0, 1, 2].map((j) => rows.reduce((s, w) => s + w[j], 0));

type Board = {
  /** Tokens above the board, and which one is being read. Those after it are faded. */
  tokens: readonly string[]; at: number; vec: readonly string[]; vecName: string;
  rows: ReadonlyArray<{ name: string; finds: string; read: readonly string[]; bias: string; pre: string; act: string; write?: readonly string[]; wrote?: readonly string[] }>;
  sum?: readonly string[]; /** Nothing is written, the second job is taken away. */ mute?: boolean;
};
/** The toy MLP reading vector `v`. */
const toy = (v: readonly number[], at: number, mute?: boolean): Board & { out: readonly number[] } => {
  const pre = NEURONS.map((n) => v.reduce((s, a, i) => s + a * n.read[i], n.bias as number));
  const act = pre.map((p) => Math.max(0, p));
  const wrote = NEURONS.map((n, i) => n.write.map((w) => (w && act[i] && !mute ? w * act[i] : 0)));
  const out = total(wrote);
  return {
    tokens: TOY, at, mute, out, vec: s0(v), vecName: `vector của "${TOY[at]}"`, sum: mute ? undefined : out.map(plain),
    rows: NEURONS.map((n, i) => ({
      name: `neuron ${i + 1}`, finds: n.finds, read: s0(n.read), bias: num(n.bias), pre: num(pre[i]), act: num(act[i]),
      ...(mute ? {} : { write: n.write.map(plain), wrote: wrote[i].map(plain) }),
    })),
  };
};
const WENT = toy(M, 2);
const NEW = M.map((a, i) => a + WENT.out[i]);
/** Four of the 3 072 neurons in layer 11 of GPT-2 small, when it has read up to the first "went" of the running prompt. */
const REAL: Board = {
  tokens: TOY, at: 2, vec: ['−0.23', '…'], vecName: 'vector của "went"',
  rows: [
    { name: 'số 2172', finds: '?', read: ['−0.23', '…'], bias: '0.08', pre: '2.07', act: '2.03', write: ['−0.08', '…'], wrote: ['−0.15', '…'] },
    { name: 'số 611', finds: '?', read: ['0.07', '…'], bias: '0.19', pre: '4.93', act: '4.93', write: ['0.01', '…'], wrote: ['0.04', '…'] },
    { name: 'số 1', finds: '?', read: ['0.22', '…'], bias: '−0.16', pre: '−0.61', act: '−0.17', write: ['0.17', '…'], wrote: ['−0.03', '…'] },
    { name: 'số 553', finds: '?', read: ['−0.05', '…'], bias: '−0.24', pre: '1.04', act: '0.88', write: ['−0.06', '…'], wrote: ['−0.05', '…'] },
  ],
};

/** `step` is when the column is filled, 0 for weights. `with` lists the steps that use it, so it stays at full strength then. */
const COLS = [
  { k: 'read', t: 'để đọc', x: 208, w: 158, tone: 'amber', step: 0, with: [1] },
  { k: 'bias', t: 'hằng số', x: 374, w: 52, tone: 'amber', step: 0, with: [1] },
  { k: 'pre', t: 'tính ra', x: 442, w: 54, tone: 'gray', step: 1, with: [1, 2] },
  { k: 'act', t: 'độ bật', x: 508, w: 54, tone: 'blue', step: 2, with: [2, 3] },
  { k: 'write', t: 'để ghi', x: 604, w: 116, tone: 'teal', step: 0, with: [3] },
  { k: 'wrote', t: 'phần ghi ra', x: 736, w: 116, tone: 'orange', step: 3, with: [3] },
] as const satisfies ReadonlyArray<{ k: 'read' | 'bias' | 'pre' | 'act' | 'write' | 'wrote'; t: string; x: number; w: number; tone: ToneName; step: number; with: readonly number[] }>;
type Key = (typeof COLS)[number]['k'];
const JOBS = [['việc 1, đọc rồi quyết định bật', 208, 562, [1, 2]], ['việc 2, ghi', 604, 852, [3]]] as const;
const TOP = 62;

/** The board. `step` 0 shows only the weights, 1 to 3 fill the three empty columns. `quiet` fades what the current step does not use. */
function MlpBoard({ d = WENT, step, ring = [], sum, quiet = true, note = ILLUSTRATIVE, label, children }: { d?: Board; step: 0 | 1 | 2 | 3; ring?: ReadonlyArray<readonly [Key, number]>; sum?: boolean; quiet?: boolean; note?: string; label: string; children?: React.ReactNode }) {
  const h = TOP + (children ? 374 : sum ? 262 : 220) + 26;
  const cell = (v: string | readonly string[] | undefined) => (typeof v === 'string' ? [v] : v);
  return (
    <Fig h={h} label={label}>
      <g transform="translate(18 0)">
        <T x={194} y={42} size={15} anchor="end">{d.vecName}</T>
        {d === REAL ? null : NAMES.map((n, i) => <T key={n} x={212 + 50 * (i + 0.5)} y={12} size={12.5} weight={500} color={MUTED}>{n}</T>)}
        <SheetCell x={208} y={20} w={158} v={d.vec} tone="gray" />
        {d.tokens.map((t, i) => <Box key={i} x={442 + i * 86} y={20} w={78} h={ROW_H} rx={10} t={t} size={14.5} tone={i === d.at ? 'gray' : 'plain'} op={i > d.at ? 0.35 : 1} />)}
        <T x={481 + d.at * 86} y={12} size={13.5} color={MUTED}>đang đọc</T>
      </g>
      <g transform={`translate(0 ${TOP})`}>
        <g transform="translate(18 0)">
          {JOBS.map(([t, a, b, steps], k) => {
            const off = d.mute && k === 1;
            const on = !quiet || (!sum && steps.some((v) => v === step));
            return (
              <g key={t}>
                <T x={(a + b) / 2} y={18} size={15} weight={on ? 800 : 500} color={off ? DEEP_BLUE : on ? DARK_INK : MUTED}>{off ? 'đã bỏ việc 2' : t}</T>
                <path d={`M ${a} 31 V 25 H ${b} V 31`} fill="none" stroke={off ? DEEP_BLUE : on ? '#475569' : '#CBD5E1'} strokeWidth={1.8} strokeDasharray={off ? '6 5' : undefined} />
              </g>
            );
          })}
          <T x={146} y={47} size={14.5} weight={500} color={MUTED}>nó tìm</T>
          {d.rows.map((n, i) => (
            <g key={n.name}>
              <Box x={0} y={ROW_Y + i * PITCH} w={84} h={ROW_H} rx={10} t={n.name} size={14.5} tone="plain" />
              <T x={146} y={ROW_Y + i * PITCH + 22} size={14} weight={500} color={MUTED}>{n.finds}</T>
            </g>
          ))}
          {COLS.map((c) => {
            const gone = d.rows.every((n) => n[c.k] === undefined);
            const now = !quiet || (!sum && (c.with as readonly number[]).includes(step));
            return (
              <g key={c.k}>
                <T x={c.x + c.w / 2} y={47} size={14.5} weight={now && !gone && c.step <= step ? 800 : 500} color={now && !gone && c.step <= step ? TONES[c.tone].text : MUTED}>{c.t}</T>
                {d.rows.map((n, i) => {
                  const v = c.step <= step ? cell(n[c.k]) : undefined;
                  return <SheetCell key={n.name} x={c.x} y={ROW_Y + i * PITCH} w={c.w} v={v} tone={c.tone} op={now || !v ? 1 : 0.45} ring={ring.some(([k, r]) => k === c.k && r === i)} />;
                })}
              </g>
            );
          })}
          {sum && d.sum && (
            <g>
              <T x={722} y={ROW_Y + 4 * PITCH + 28} size={15} anchor="end" color={DARK_INK}>cộng bốn hàng</T>
              <SheetCell x={736} y={ROW_Y + 4 * PITCH + 6} w={116} v={d.sum} tone="orange" />
            </g>
          )}
        </g>
        {children && <rect x={12} y={266} width={876} height={104} rx={16} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.4} />}
        {children}
      </g>
      <Note y={h - 6}>{note}</Note>
    </Fig>
  );
}

const Cap = ({ x, children }: { x: number; children: string }) => <T x={x} y={MID + 38} size={14} weight={500} color={MUTED}>{children}</T>;
/** Vectors with a name over every number, in the strip. */
const NamedStrip = ({ items, p = 80 }: { items: ReadonlyArray<readonly [x: number, v: readonly string[], tone: ToneName, t: string]>; p?: number }) => (
  <g>
    {items.map(([x, v, tone, t]) => (
      <g key={t}>
        {NAMES.map((n, i) => <T key={n} x={x + 4 + p * (i + 0.5)} y={MID - 24} size={13.5} weight={500} color={MUTED}>{n}</T>)}
        <StripVec x={x} v={v} tone={tone} p={p} />
        <T x={x + (p * 3 + 8) / 2} y={MID + 40} size={14.5} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
  </g>
);

/** Two places "to" can come from. `open` says which of them the course has looked into already. */
const SourceFig = ({ open }: { open?: boolean }) => (
  <Fig h={286} label='GPT-2 mới đọc "My friend Oliver Window went", chưa có chữ to, mà đoán to với 45.1%. Điểm của to có thể đến từ các khối Attention hoặc các khối MLP'>
    <Prompt />
    <T x={tokenX(READ)} y={58} size={14} color={MUTED}>mới đọc tới đây</T>
    <Box x={130} y={92} w={290} h={60} t="12 khối Attention" sub={open ? 'đã mở ở bài 1.2 đến 1.4' : 'lấy thông tin từ năm chữ đã đọc'} tone="green" size={16} op={open ? 0.5 : 1} />
    <Box x={130} y={182} w={290} h={60} t="12 khối MLP" sub={open ? 'chưa mở, bài này sẽ mở' : 'chỉ tính trên vector của "went"'} tone="orange" size={16} strong={open} />
    <Arrow pts={[[424, 122], [530, 122], [530, 150], [592, 150]]} color={TONES.green.stroke} width={2.8} />
    <Arrow pts={[[424, 212], [530, 212], [530, 184], [592, 184]]} color={TONES.orange.stroke} width={2.8} />
    <T x={480} y={112} size={18} weight={800} color={DEEP_BLUE}>??</T>
    <T x={480} y={202} size={18} weight={800} color={DEEP_BLUE}>??</T>
    <Box x={598} y={132} w={190} h={70} t={'đoán "to"'} sub="45.1%" tone="blue" size={17} />
    <Note y={278}>Xác suất đo trên GPT-2 small</Note>
  </Fig>
);

/** The whole way of "went" with its 24 blocks drawn as two. Under each part, what it gives to "to". `done` fills in the measured shares. */
const RouteFig = ({ done }: { done?: boolean }) => {
  const [y, row] = [170, 262];
  const parts = [[150, '−0.07', 'pink'], [366, done ? '1.31' : '??', 'green'], [582, done ? '10.73' : '??', 'orange'], [838, '11.97', 'gray']] as const;
  return (
    <Fig h={356} label={`Vector của went qua embedding, 12 khối Attention, 12 khối MLP rồi unembedding. To được 11.97 điểm, embedding góp trừ 0.07, ${done ? 'Attention góp 1.31, MLP góp 10.73' : 'phần của Attention và MLP chưa biết'}`}>
      <Prompt />
      <Arrow pts={[[tokenX(READ), 38], [tokenX(READ), 50], [42, 50], [42, y - 24]]} width={2} />
      <Arrow pts={[[80, y], [792, y]]} color="#94A3B8" width={5} />
      <Box x={4} y={y - 20} w={78} h={40} rx={11} t="went" tone="gray" />
      <Box x={96} y={y - 24} w={108} h={48} t="Embedding" tone="pink" />
      {([[366, '12 khối Attention', 'green'], [582, '12 khối MLP', 'orange']] as const).map(([x, t, tone]) => (
        <g key={t}>
          <Box x={x - 82} y={78} w={164} h={48} t={t} tone={tone} strong={tone === 'orange'} />
          <Arrow pts={[[x - 34, y - 4], [x - 34, 129]]} width={2.2} />
          <Arrow pts={[[x + 34, 128], [x + 34, y - 15]]} color={TONES[tone].stroke} width={2.8} />
          <Plus x={x + 34} y={y} />
        </g>
      ))}
      <Box x={672} y={y - 24} w={112} h={48} t="Unembedding" tone="violet" size={14.5} />
      <Box x={798} y={y - 20} w={80} h={40} rx={11} t="to" tone="blue" />
      <T x={4} y={row - 14} anchor="start" size={14.5} color={MUTED}>điểm góp cho "to"</T>
      {parts.map(([x, v, tone], i) => {
        const ask = v === '??';
        const lit = ask || (done && i === 2);
        return (
          <g key={x}>
            <path d={`M ${i === 1 || i === 2 ? x + 34 : x} ${y + (i === 1 || i === 2 ? 14 : 26)} V ${row - 4}`} stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="4 4" />
            {i > 0 && <T x={[0, 258, 474, 710][i]} y={row + 31} size={22} color={MUTED}>{i === 3 ? '=' : '+'}</T>}
            <rect x={x - 48} y={row} width={96} height={46} rx={12} fill={ask ? '#FFFFFF' : TONES[tone].fill} stroke={lit ? DEEP_BLUE : 'none'} strokeWidth={2} strokeDasharray={ask ? '5 4' : undefined} />
            <T x={x} y={row + 31} size={20} weight={800} color={lit ? DEEP_BLUE : TONES[tone].text}>{v}</T>
          </g>
        );
      })}
      <Note y={346}>So với điểm trung bình của mọi chữ, chưa tính 6.25 là hằng số của mô hình. Đo trên GPT-2 small</Note>
    </Fig>
  );
};

const BeforeMlpFig = () => (
  <Fig h={214} label="Vector của went lúc đầu là (0, 1, 0). Một head cộng thêm (1, 0, 0), thành (1, 1, 0)">
    {TOY.map((t, i) => <Box key={i} x={262 + i * 96} y={6} w={86} h={36} t={t} size={15} tone={i === 2 ? 'gray' : i === 3 ? 'blue' : 'plain'} />)}
    <T x={654} y={30} size={14} anchor="start" color={MUTED}>đang đọc "went"</T>
    {([[24, [0, 1, 0], 'gray', 'vector lúc đầu', '"went"'], [318, [1, 0, 0], 'green', 'một head ghi thêm', 'tên'], [612, M, 'blue', 'vector trước khối MLP', 'tên và "went"']] as const).map(([x, v, tone, t, has]) => (
      <g key={t}>
        <NamedVec x={x} y={94} v={s0(v)} names={NAMES} tone={tone} pitch={82} />
        <T x={x + 127} y={160} size={15} color={TONES[tone].text}>{t}</T>
        <T x={x + 127} y={182} size={14} weight={500} color={MUTED}>{`có ${has}`}</T>
      </g>
    ))}
    <T x={296} y={120} size={22}>+</T>
    <T x={590} y={120} size={22}>=</T>
    <Note y={210}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const ShapeFig = () => (
  <Fig h={262} label="Vector 768 số được 3 072 neuron đọc, ra 3 072 số, qua hàm kích hoạt, rồi ghi lại 768 số">
    {([[92, 118, 'vector', '768 số', 'gray'], [330, 210, 'tính ra', '3 072 số', 'gray'], [530, 210, 'độ bật', '3 072 số', 'blue'], [768, 118, 'phần ghi ra', '768 số', 'orange']] as const).map(([x, h, t, n, tone]) => (
      <g key={t}>
        <rect x={x - 17} y={122 - h / 2} width={34} height={h} rx={9} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
        <T x={x + (x < 400 ? -26 : 26)} y={134} size={15} anchor={x < 400 ? 'end' : 'start'} color={TONES[tone].text}>{t}</T>
        <T x={x + (x < 400 ? -26 : 26)} y={154} size={15} weight={500} anchor={x < 400 ? 'end' : 'start'} color={MUTED}>{n}</T>
      </g>
    ))}
    {([[116, 306, 'đọc', 'amber'], [354, 506, 'hàm GELU', 'gray'], [554, 744, 'ghi', 'teal']] as const).map(([a, b, t, tone]) => (
      <g key={t}>
        <Arrow pts={[[a, 96], [b, 96]]} width={2.6} />
        <T x={(a + b) / 2} y={84} size={14.5} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
    <Note y={256}>GELU gần giống ReLU, chỉ khác là số hơi âm không về hẳn 0</Note>
  </Fig>
);

type Share = { word: string; mlp: number; attention: number };
/** What the two kinds of block give to a word: the two ways it could turn out, then the measured one, then next to another word. */
const SharesFig = ({ shares, digits = 2, note, says }: { shares: readonly Share[]; digits?: number; note: string; says?: string }) => {
  const [group, end] = [116, shares.length * 116];
  return (
    <Fig h={end + (says ? 90 : 28)} label={shares.map((s) => `Trong điểm của ${s.word}, MLP góp ${s.mlp}, Attention góp ${s.attention}`).join('. ')}>
      {shares.map(({ word, mlp, attention }, k) => (
        <g key={word} transform={`translate(0 ${k * group})`}>
          <T x={70} y={58} size={18} weight={800} color={DEEP_BLUE}>{`"${word}"`}</T>
          {([['12 khối MLP', mlp, 'orange'], ['12 khối Attention', attention, 'green']] as const).map(([t, v, tone], i) => {
            const most = v >= Math.max(mlp, attention);
            return (
              <g key={t}>
                <T x={270} y={36 + i * 46} size={16} anchor="end">{t}</T>
                <rect x={286} y={12 + i * 46} width={Math.max(3, v * 34)} height={36} rx={8} fill={TONES[tone].stroke} opacity={most ? 0.9 : 0.45} />
                <T x={302 + v * 34} y={36 + i * 46} size={most ? 20 : 17} anchor="start" weight={most ? 800 : 500} color={most ? TONES[tone].text : DARK_INK}>{num(v, digits)}</T>
              </g>
            );
          })}
        </g>
      ))}
      {says && <Box x={230} y={end + 4} w={440} h={44} t={says} tone="blue" size={16} strong />}
      <Note y={end + (says ? 80 : 18)}>{note}</Note>
    </Fig>
  );
};

export const MLP_SLIDES = {
  'ml-question': slide(<>Mới đọc tới "went", GPT-2 đã đoán đúng "to". Năm chữ đã đọc không có "to", nên không head nào lấy về được. Vậy chữ này <B>từ đâu ra</B>?</>, <SourceFig />),
  'ml-open': slide(<>Attention thì ta đã mở ở các bài trước và biết cách đo phần góp của nó. MLP thì chưa, nên bài này <B>mở khối MLP</B> trước, rồi đo cả hai bên.</>, <SourceFig open />),
  'ml-where': slide(<>Khối <B>MLP</B> đứng ngay sau khối Attention ở mỗi lớp. Nó nhận vector của từng token rồi tính tiếp, không nhìn sang token khác.</>, <GptMap on={['mlp']} end="đoán chữ" />),
  'ml-plan': slide(<>Cách trả lời giống bài 1.3. Output là tổng, nên ta xem một khối MLP cộng gì vào vector, rồi đo <B>phần của từng bên</B> trong 11.97 điểm của "to".</>, <RouteFig />),
  'ml-most': slide(<>Trường hợp thứ nhất, <B>MLP góp gần hết</B>. Khi đó muốn hiểu vì sao GPT-2 đoán "to" thì phải mở MLP, chỉ xem attention head là chưa đủ.</>, <SharesFig shares={[{ word: 'to', mlp: 11.5, attention: 0.5 }]} digits={1} says={'"to" chủ yếu nhờ MLP'} note={ILLUSTRATIVE} />),
  'ml-none': slide(<>Trường hợp thứ hai, <B>MLP góp gần 0</B>. Khi đó các head đã tự làm ra "to" bằng cách nào đó, và ta chưa cần mở MLP để hiểu chỗ này.</>, <SharesFig shares={[{ word: 'to', mlp: 0.5, attention: 11.5 }]} digits={1} says={'"to" chủ yếu nhờ Attention'} note={ILLUSTRATIVE} />),
  'ml-toy': slide(<>Trước hết xem một khối MLP tính gì. Để tính tay được, ta rút vector còn <B>ba số có tên</B>, cho biết nó mang bao nhiêu "Oliver", "went" và "to".</>, <BeforeMlpFig />),
  'ml-board': slide(<>MLP tí hon này có bốn <B>neuron</B>, mỗi neuron là một hàng. Neuron tìm một thứ trong vector, thấy thì ghi thêm vào. Ta sẽ điền ba cột còn trống.</>, <MlpBoard step={0} quiet={false} label="Bảng có bốn hàng là bốn neuron. Cột để đọc, hằng số và để ghi đã có số. Cột tính ra, độ bật và phần ghi ra còn trống" note={`Ba cột có sẵn số là trọng số, học được khi train. ${ILLUSTRATIVE}`} />),
  'ml-read': slide(<>Neuron lấy tích vô hướng của hàng <B>để đọc</B> với vector. Neuron 4 tìm "went", vector có "went", nên kết quả là số dương.</>, (
    <MlpBoard step={1} ring={[['read', 3], ['pre', 3]]} label="Cột tính ra là 1, 0, −1, 2. Hàng để đọc của neuron 4 (0, 2, 0) nhân vector (1, 1, 0) ra 2" note={`Hằng số của neuron 4 bằng 0 nên chưa có tác dụng gì. ${ILLUSTRATIVE}`}>
      <StripTitle />
      <StripVec x={196} v={s0(NEURONS[3].read)} tone="amber" />
      <Cap x={257}>để đọc</Cap>
      <Sign x={336}>·</Sign>
      <StripVec x={354} v={s0(M)} tone="gray" />
      <Cap x={415}>vector</Cap>
      <T x={492} y={MID + 6} size={17} anchor="start">= 0×1 + 2×1 + 0×0 =</T>
      <Box x={680} y={MID - 18} w={58} h={36} t="2" size={18} tone="gray" />
    </MlpBoard>
  )),
  'ml-both': slide(<>Neuron 1 cần thấy cả tên lẫn "went". Nhờ <B>hằng số −1</B>, chỉ có một trong hai thì chưa đủ để ra số dương.</>, (
    <MlpBoard step={1} ring={[['bias', 0], ['pre', 0]]} label="Neuron 1 có hằng số −1. Chỉ có tên hoặc chỉ có went thì ra 0, có cả hai thì ra 1">
      <StripTitle t="neuron 1 với ba vector" />
      {([['chỉ có tên', 1, 0], ['chỉ có "went"', 0, 1], ['có cả hai', 1, 1]] as const).map(([t, a, b], i) => (
        <g key={t}>
          <T x={170 + i * 280} y={MID + 38} size={14.5} weight={a && b ? 800 : 500} color={a && b ? DARK_INK : MUTED}>{t}</T>
          <T x={196 + i * 280} y={MID + 8} size={17} anchor="end">{`${a} + ${b} − 1 =`}</T>
          <Box x={208 + i * 280} y={MID - 16} w={50} h={34} t={num(a + b - 1)} size={17} tone={a && b ? 'blue' : 'plain'} />
        </g>
      ))}
    </MlpBoard>
  )),
  'ml-act': slide(<>Hàm kích hoạt đổi <B>số âm thành 0</B> và giữ nguyên số dương. Kết quả cho biết neuron bật bao nhiêu, và bằng 0 nghĩa là neuron tắt.</>, (
    <MlpBoard step={2} ring={[['pre', 2], ['act', 2]]} label="Cột độ bật là 1, 0, 0, 2. Neuron 3 tính ra −1 nên độ bật bằng 0" note={`Hàm này tên là ReLU. GPT-2 dùng một hàm gần giống, ta sẽ xem sau. ${ILLUSTRATIVE}`}>
      {([[2, 96], [3, 526]] as const).map(([i, x]) => (
        <g key={i}>
          <T x={x + 62} y={MID + 6} size={15} anchor="end">{`neuron ${i + 1}`}</T>
          <Box x={x + 78} y={MID - 18} w={56} h={36} t={WENT.rows[i].pre} size={17} tone="gray" />
          <Arrow pts={[[x + 142, MID], [x + 202, MID]]} width={2.2} />
          <Box x={x + 210} y={MID - 18} w={56} h={36} t={WENT.rows[i].act} size={17} tone="blue" />
          <Cap x={x + 172}>{i === 2 ? 'vector đã có "went", neuron 3 tắt' : 'vector có "went", neuron 4 bật'}</Cap>
        </g>
      ))}
    </MlpBoard>
  )),
  'ml-write': slide(<>Sang việc 2. Neuron bật bao nhiêu thì ghi bấy nhiêu lần vector <B>để ghi</B> của nó. Neuron tắt thì không ghi gì.</>, (
    <MlpBoard step={3} ring={[['act', 3], ['write', 3], ['wrote', 3]]} label="Cột phần ghi ra. Neuron 4 bật 2 nhân vector để ghi (0, −0.5, 0) ra (0, −1, 0)">
      <StripTitle />
      <Box x={226} y={MID - 18} w={56} h={36} t="2" size={17} tone="blue" />
      <Cap x={254}>độ bật</Cap>
      <Sign x={304}>×</Sign>
      <StripVec x={326} v={NEURONS[3].write.map(plain)} tone="teal" p={44} />
      <Cap x={396}>để ghi</Cap>
      <Sign x={488}>=</Sign>
      <StripVec x={510} v={WENT.rows[3].wrote ?? []} tone="orange" p={44} />
      <Cap x={580}>phần ghi ra</Cap>
      <T x={666} y={MID + 6} size={15.5} weight={800} anchor="start" color={TONES.orange.text}>hạ ô "went" xuống 1</T>
    </MlpBoard>
  )),
  'ml-add': slide(<>Cộng bốn hàng rồi cộng vào vector của token. Ô "to" từ 0 thành 2 dù trước đó chưa có, vậy MLP <B>thêm được thứ mới</B> vào vector.</>, (
    <MlpBoard step={3} sum label="Vector (1, 1, 0) cộng phần MLP ghi (0, −1, 2) thành (1, 0, 2)" note={`Trong ví dụ, mỗi ô ứng với một chữ nên chữ được đoán là "to". ${ILLUSTRATIVE}`}>
      <NamedStrip items={[[30, s0(M), 'gray', 'vector đang đọc'], [326, WENT.out.map(plain), 'orange', 'phần MLP ghi'], [622, NEW.map(plain), 'blue', 'vector mới']]} />
      <Sign x={302}>+</Sign>
      <Sign x={598}>=</Sign>
    </MlpBoard>
  )),
  'ml-other': slide(<>Vẫn bảng đó, nhưng giờ MLP đọc chữ "Oliver". Vector chỉ có tên mà thiếu "went", nên lần này <B>neuron 3 bật</B> và hạ "to" xuống.</>, <MlpBoard d={toy([1, 0, 0], 0)} step={3} sum quiet={false} label="Khi đọc Oliver đầu câu, vector là (1, 0, 0). Chỉ neuron 3 bật, ghi (0, 0, −1)" note={`Trọng số giữ nguyên, chỉ ba cột tính ra, độ bật và phần ghi ra đổi theo token. ${ILLUSTRATIVE}`} />),
  'ml-no-write': slide(<>Thử bỏ việc ghi. Neuron 1 vẫn thấy đủ tên và "went" nhưng không ghi gì ra, nên vector <B>vẫn chưa có "to"</B>. GPT-2 thật cũng mất chữ này.</>, (
    <MlpBoard d={toy(M, 2, true)} step={3} quiet={false} label="Bỏ việc ghi thì độ bật vẫn là 1, 0, 0, 2 nhưng không có gì được cộng vào" note={'Bỏ phần ghi của cả 12 khối MLP trong GPT-2 small thì xác suất "to" từ 45.1% còn dưới 0.001%. Bảng trên chỉ để minh họa'}>
      <StripTitle t="vector mới" />
      <NamedStrip items={[[230, NEW.map(plain), 'gray', 'đủ hai việc'], [566, M.map(plain), 'blue', 'bỏ việc 2']]} />
    </MlpBoard>
  )),
  'ml-shape': slide(<>MLP của GPT-2 small cũng là bảng này nhưng mỗi lớp có <B>3 072 hàng</B>. Mỗi neuron đọc 768 số và ghi 768 số.</>, <ShapeFig />),
  'ml-real-board': slide(<>Đây là bốn trong 3 072 hàng ở lớp 11, khi GPT-2 đọc "went". Neuron 2172 <B>nâng "to"</B>, còn neuron 553 lại hạ nó xuống.</>, (
    <MlpBoard d={REAL} step={3} quiet={false} label="Bảng với số thật của neuron 2172, 611, 1 và 553 ở lớp 11" note={'Đo trên GPT-2 small, vector đã qua Layer Norm (bài 1.8). Dấu ? vì ta chưa biết neuron thật tìm gì'}>
      <StripTitle t={'điểm của "to" đổi'} />
      {([['số 2172', '+1.19', 'blue'], ['số 611', '+0.47', 'gray'], ['số 1', '0.00', 'gray'], ['số 553', '−1.11', 'gray']] as const).map(([t, v, tone], i) => (
        <g key={t}>
          <Box x={222 + i * 150} y={MID - 18} w={92} h={36} t={v} size={17} tone={tone} />
          <Cap x={268 + i * 150}>{t}</Cap>
        </g>
      ))}
    </MlpBoard>
  )),
  'ml-route': slide(<>Cộng phần góp của mọi neuron ở cả 12 lớp thì <B>MLP được 10.73</B>. Đo 12 khối Attention theo cách của bài 1.3 thì chỉ được 1.31.</>, <RouteFig done />),
  'ml-to': slide(<>Đúng là trường hợp thứ nhất. Chữ "to" chưa có trong prompt, và gần 90% số điểm của nó là <B>do MLP thêm vào</B>.</>, <SharesFig shares={[{ word: 'to', mlp: 10.73, attention: 1.31 }]} note="Đo trên GPT-2 small. Embedding góp −0.07, tổng là 11.97" />),
  'ml-two-words': slide(<>So với "Window" ở bài 1.3 thì ngược hẳn. "Window" có sẵn trong prompt và <B>chủ yếu nhờ Attention</B>, còn "to" chưa có và chủ yếu nhờ MLP.</>, <SharesFig shares={[{ word: 'to', mlp: 10.73, attention: 1.31 }, { word: 'Window', mlp: 1.77, attention: 13.87 }]} note="Đo trên GPT-2 small. Mới là hai chữ, chưa phải quy luật cho mọi chữ" />),
  'ml-compare': slide(<>Đặt cạnh nhau, attention head và neuron đều đọc rồi ghi. Chúng khác nhau ở <B>chỗ lấy thông tin</B>.</>, (
    <Table size={16} head={['', 'Một attention head', 'Một neuron']} rows={[
      ['Lấy thông tin từ', <Hot key="a">nhiều token</Hot>, <Hot key="m">một token</Hot>],
      ['Việc 1', 'chọn token để nhìn', 'quyết định bật hay tắt'],
      ['Việc 2', 'mang value về', 'ghi một vector cố định'],
      ['Số lượng ở mỗi lớp', '12', '3 072'],
    ]} />
  )),
  'ml-known': slide(<>Head đo query với key, neuron đo vector với hàng để đọc. Chỗ nào cũng dùng <B>tích vô hướng</B>, nhưng ta chưa rõ con số đó nói lên điều gì.</>, (
    <Known rows={[
      ['Mọi thứ đều đi qua tích vô hướng', 'Tích vô hướng đo điều gì (bài 1.6)'],
      ['Neuron đọc một vector, bật hoặc tắt, rồi ghi', 'Một neuron thật bật vì thứ gì (chương Superposition)'],
      ['MLP góp 10.73 trong 11.97 điểm của "to"', 'MLP có lưu các sự kiện như tên thủ đô không (chương 4)'],
    ]} />
  )),
  'ml-sources': slide(<>Ví dụ số trong bài do khóa học đặt ra. Các số của GPT-2 small do khóa học tự đo.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Hendrycks và Gimpel, 2016', 'Gaussian Error Linear Units (GELUs), bài giới thiệu hàm kích hoạt GPT-2 dùng'],
  ]} />),
};
