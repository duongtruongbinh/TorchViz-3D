// Lesson 1.5: one MLP block worked out by hand on one board. The rows are neurons, the coloured columns are weights, and every page fills one more
// of the three empty columns. The numbers follow from M and NEURONS.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plot, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { MID, NAMES, PITCH, ROW_H, ROW_Y, s0, SheetCell, Sign, StripTitle, StripVec, TOY } from './HeadVisuals';
import { Hot, ILLUSTRATIVE, Known, NamedVec, Note, num, SentenceRow, tokenX } from './shared';

/** The token "Window", (0, 1, 0), after a head added (1, 0, 0) for the "Oliver" before it. */
const M = [1, 1, 0] as const;
const NEURONS = [
  { finds: 'cả tên lẫn họ', read: [1, 1, 0], bias: -1, write: [0, 0, 2] },
  { finds: 'chữ "went"', read: [0, 0, 1], bias: 0, write: [0, 0, -1] },
  { finds: 'tên mà thiếu họ', read: [1, -2, 0], bias: 0, write: [0, 0, -1] },
  { finds: 'họ', read: [0, 2, 0], bias: 0, write: [0, -0.5, 0] },
] as const;
const plain = (v: number) => num(v, v % 1 ? 1 : 0);
const total = (rows: ReadonlyArray<readonly number[]>) => [0, 1, 2].map((j) => rows.reduce((s, w) => s + w[j], 0));

type Board = {
  /** Tokens above the board, and which one is being read. Those after it are faded. */
  tokens: readonly string[]; at: number; vec: readonly string[]; vecName: string;
  rows: ReadonlyArray<{ name: string; finds: string; read?: readonly string[]; bias?: string; pre?: string; act: string; write?: readonly string[]; wrote?: readonly string[] }>;
  sum?: readonly string[]; /** Job taken away. */ off?: 0 | 1;
};
/** The toy MLP reading vector `v`. With `off` 0 every neuron is on by 1, with `off` 1 nothing is written. */
const toy = (v: readonly number[], at: number, off?: 0 | 1): Board & { out: readonly number[] } => {
  const pre = NEURONS.map((n) => v.reduce((s, a, i) => s + a * n.read[i], n.bias as number));
  const act = pre.map((p) => (off === 0 ? 1 : Math.max(0, p)));
  const wrote = NEURONS.map((n, i) => n.write.map((w) => (w && act[i] && off !== 1 ? w * act[i] : 0)));
  const out = total(wrote);
  return {
    tokens: TOY, at, off, out, vec: s0(v), vecName: `vector của "${TOY[at]}"`, sum: off === 1 ? undefined : out.map(plain),
    rows: NEURONS.map((n, i) => ({
      name: `neuron ${i + 1}`, finds: n.finds, act: num(act[i]),
      ...(off === 0 ? {} : { read: s0(n.read), bias: num(n.bias), pre: num(pre[i]) }),
      ...(off === 1 ? {} : { write: n.write.map(plain), wrote: wrote[i].map(plain) }),
    })),
  };
};
const WINDOW = toy(M, 1);
const NEW = M.map((a, i) => a + WINDOW.out[i]);
/** Four of the 3 072 neurons in layer 10 of GPT-2 small, at the second "Window" of the running prompt. */
const REAL: Board = {
  tokens: ['Then', 'Oliver', 'Window', 'went'], at: 2, vec: ['−0.07', '…'], vecName: 'vector của "Window"',
  rows: [
    { name: 'số 345', finds: '?', read: ['0.28', '…'], bias: '−0.02', pre: '3.56', act: '3.56', write: ['0.11', '…'], wrote: ['0.40', '…'] },
    { name: 'số 1186', finds: '?', read: ['0.16', '…'], bias: '−0.06', pre: '3.67', act: '3.67', write: ['0.01', '…'], wrote: ['0.04', '…'] },
    { name: 'số 0', finds: '?', read: ['−0.05', '…'], bias: '−0.07', pre: '−1.19', act: '−0.14', write: ['0.05', '…'], wrote: ['−0.01', '…'] },
    { name: 'số 2478', finds: '?', read: ['0.05', '…'], bias: '−0.11', pre: '2.10', act: '2.06', write: ['−0.16', '…'], wrote: ['−0.34', '…'] },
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
function MlpBoard({ d = WINDOW, step, ring = [], sum, quiet = true, note = ILLUSTRATIVE, label, children }: { d?: Board; step: 0 | 1 | 2 | 3; ring?: ReadonlyArray<readonly [Key, number]>; sum?: 'now' | 'done'; quiet?: boolean; note?: string; label: string; children?: React.ReactNode }) {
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
            const off = d.off === k;
            const on = !quiet || (sum !== 'done' && steps.some((v) => v === step));
            return (
              <g key={t}>
                <T x={(a + b) / 2} y={18} size={15} weight={on ? 800 : 500} color={off ? DEEP_BLUE : on ? DARK_INK : MUTED}>{off ? `đã bỏ việc ${k + 1}` : t}</T>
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
            const now = !quiet || (sum === 'now' ? c.k === 'wrote' : sum !== 'done' && (c.with as readonly number[]).includes(step));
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
              <T x={722} y={ROW_Y + 4 * PITCH + 28} size={15} anchor="end" weight={sum === 'now' ? 800 : 500} color={sum === 'now' ? DARK_INK : MUTED}>cộng bốn hàng</T>
              <SheetCell x={736} y={ROW_Y + 4 * PITCH + 6} w={116} v={d.sum} tone="orange" ring={sum === 'now'} />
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
const BeforeAfter = ({ t, v }: { t: string; v: readonly number[] }) => (
  <g>
    <StripTitle t="vector mới" />
    <NamedStrip items={[[230, NEW.map(plain), 'gray', 'đủ hai việc'], [566, v.map(plain), 'blue', t]]} />
  </g>
);

const WentFig = () => (
  <Fig h={262} label="Vector của Window chứa Oliver và Window. Sau khối MLP, từ được đoán là went">
    <SentenceRow y={20} tones={{ 9: 'green', 10: 'gray' }} fade />
    <Arrow pts={[[tokenX(10), 60], [tokenX(10), 92], [170, 92], [170, 116]]} />
    <Box x={40} y={120} w={260} h={72} t={'Vector của "Window"'} sub={'có "Oliver" và "Window"'} tone="gray" size={17} />
    <Arrow pts={[[308, 156], [384, 156]]} width={2.6} />
    <Box x={392} y={120} w={150} h={72} t="?" tone="orange" size={26} />
    <Arrow pts={[[550, 156], [626, 156]]} width={2.6} />
    <Box x={634} y={120} w={220} h={72} t={'đoán "went"'} sub="27.1%" tone="blue" size={17} />
    <Note y={248}>Xác suất đo trên GPT-2 small, khi nó mới đọc tới chữ "Window" được tô</Note>
  </Fig>
);

const BeforeMlpFig = () => (
  <Fig h={214} label="Vector của Window lúc đầu là (0, 1, 0). Một head cộng thêm (1, 0, 0), thành (1, 1, 0)">
    {TOY.map((t, i) => <Box key={i} x={262 + i * 96} y={6} w={86} h={36} t={t} size={15} tone={i === 1 ? 'gray' : 'plain'} op={i > 1 ? 0.35 : 1} />)}
    <T x={654} y={30} size={14} anchor="start" color={MUTED}>đang đọc "Window"</T>
    {([[24, [0, 1, 0], 'gray', 'vector lúc đầu', 'họ'], [318, [1, 0, 0], 'green', 'một head khác ghi', 'tên'], [612, M, 'blue', 'vector trước khối MLP', 'tên và họ']] as const).map(([x, v, tone, t, has]) => (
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

const gelu = (v: number) => 0.5 * v * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (v + 0.044715 * v ** 3)));

const GeluFig = () => (
  <Fig h={274} label="Đường ReLU đưa mọi số âm về 0. Đường GELU gần giống nhưng hơi võng xuống dưới 0 ở quanh số âm nhỏ">
    <Plot x={250} y={36} w={400} h={190} xs={[-3, 3]} ys={[-0.5, 3]} xLabel="tính ra" yLabel="độ bật" curves={[{ f: (v) => Math.max(0, v), color: '#94A3B8', width: 3, dash: '7 5' }, { f: gelu, color: DEEP_BLUE, width: 3.6 }]} />
    <path d="M 450 36 V 226" stroke="#CBD5E1" strokeWidth={1.4} />
    <T x={450} y={246} size={14} weight={500} color={MUTED}>0</T>
    <T x={238} y={204} size={14} weight={500} color={MUTED}>0</T>
    <T x={540} y={104} size={16} weight={800} anchor="end" color="#64748B">ReLU</T>
    <T x={592} y={140} size={16} weight={800} anchor="start" color={DEEP_BLUE}>GELU</T>
    <T x={400} y={184} size={14.5} color={DEEP_BLUE}>hơi âm</T>
    <Note y={270}>Số càng lớn thì hai đường càng trùng nhau</Note>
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
    {([[116, 306, 'đọc', 'amber'], [354, 506, 'hàm kích hoạt', 'gray'], [554, 744, 'ghi', 'teal']] as const).map(([a, b, t, tone]) => (
      <g key={t}>
        <Arrow pts={[[a, 96], [b, 96]]} width={2.6} />
        <T x={(a + b) / 2} y={84} size={14.5} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
    <Note y={256}>3 072 = 4 × 768. Mỗi lớp có 3 072 neuron riêng</Note>
  </Fig>
);

/** Labelled bars, the first one the lead speaks about. */
const BarRows = ({ rows, scale, note, label }: { rows: ReadonlyArray<readonly [t: string, v: number, says: string, tone: ToneName]>; scale: number; note: string; label: string }) => (
  <Fig h={44 + rows.length * 50} label={label}>
    {rows.map(([t, v, says, tone], i) => (
      <g key={t}>
        <T x={250} y={36 + i * 50} size={16} anchor="end">{t}</T>
        <rect x={266} y={12 + i * 50} width={v * scale} height={36} rx={8} fill={TONES[tone].stroke} opacity={i ? 0.45 : 0.9} />
        <T x={278 + v * scale} y={36 + i * 50} size={16} anchor="start" weight={i ? 500 : 800} color={i ? DARK_INK : TONES[tone].text}>{says}</T>
      </g>
    ))}
    <Note y={34 + rows.length * 50}>{note}</Note>
  </Fig>
);

const ActiveFig = () => (
  <Fig h={150} label="Trong 3 072 neuron ở lớp 10, 443 neuron nhận số dương khi đọc Window, tức khoảng 14%">
    <rect x={90} y={36} width={720} height={44} rx={10} fill={TONES.gray.fill} />
    <rect x={90} y={36} width={720 * (443 / 3072)} height={44} rx={10} fill={TONES.blue.stroke} />
    <T x={90 + 360 * (443 / 3072)} y={24} size={16} weight={800} color={DEEP_BLUE}>443 bật</T>
    <T x={500} y={64} size={16}>2 629 tắt</T>
    <Note y={118}>Bật nghĩa là số tính ra lớn hơn 0. Đo ở lớp 10, tại cùng chữ "Window" như ở bảng số thật</Note>
  </Fig>
);

export const MLP_SLIDES = {
  'ml-question': slide(<>Đọc tới "Window", GPT-2 đoán từ kế tiếp là "went". Giả sử vector ở đây mới chỉ có "Oliver" và "Window", vậy <B>"went" đến từ đâu</B>?</>, <WentFig />),
  'ml-where': slide(<>Khối <B>MLP</B> đứng ngay sau khối Attention ở mỗi lớp. Nó nhận vector của từng token rồi tính tiếp, không nhìn sang token khác.</>, <GptMap on={['mlp']} end="đoán chữ" />),
  'ml-toy': slide(<>Để tính tay, ta giữ vector ba số của bài 1.4. Một head đã mang "Oliver" về, nên vector của "Window" giờ có <B>cả tên lẫn họ</B>.</>, <BeforeMlpFig />),
  'ml-board': slide(<>MLP tí hon này có bốn <B>neuron</B>, mỗi neuron là một hàng. Neuron tìm một thứ trong vector, thấy thì ghi thêm vào. Ta sẽ điền ba cột còn trống.</>, <MlpBoard step={0} quiet={false} label="Bảng có bốn hàng là bốn neuron. Cột để đọc, hằng số và để ghi đã có số. Cột tính ra, độ bật và phần ghi ra còn trống" note={`Ba cột có sẵn số là trọng số, học được khi train. ${ILLUSTRATIVE}`} />),
  'ml-read': slide(<>Neuron lấy tích vô hướng của hàng <B>để đọc</B> với vector. Neuron 4 tìm họ, vector có họ, nên kết quả là số dương.</>, (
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
  'ml-both': slide(<>Neuron 1 cần thấy cả tên lẫn họ. Nhờ <B>hằng số −1</B>, chỉ có tên hoặc chỉ có họ thì chưa đủ để ra số dương.</>, (
    <MlpBoard step={1} ring={[['bias', 0], ['pre', 0]]} label="Neuron 1 có hằng số −1. Chỉ có tên hoặc chỉ có họ thì ra 0, có cả hai thì ra 1">
      <StripTitle t="neuron 1 với ba vector" />
      {([['chỉ có tên', 1, 0], ['chỉ có họ', 0, 1], ['có cả hai', 1, 1]] as const).map(([t, a, b], i) => (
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
          <Box x={x + 78} y={MID - 18} w={56} h={36} t={WINDOW.rows[i].pre ?? ''} size={17} tone="gray" />
          <Arrow pts={[[x + 142, MID], [x + 202, MID]]} width={2.2} />
          <Box x={x + 210} y={MID - 18} w={56} h={36} t={WINDOW.rows[i].act} size={17} tone="blue" />
          <Cap x={x + 172}>{i === 2 ? 'vector đã có họ, neuron 3 tắt' : 'vector có họ, neuron 4 bật'}</Cap>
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
      <StripVec x={510} v={WINDOW.rows[3].wrote ?? []} tone="orange" p={44} />
      <Cap x={580}>phần ghi ra</Cap>
      <T x={666} y={MID + 6} size={15.5} weight={800} anchor="start" color={TONES.orange.text}>hạ ô "Window" xuống 1</T>
    </MlpBoard>
  )),
  'ml-sum': slide(<>Cộng phần ghi ra của bốn neuron, ta có phần MLP sẽ ghi. Neuron 1 <B>nâng "went"</B>, còn neuron 4 hạ "Window".</>, (
    <MlpBoard step={3} sum="now" label="Cộng bốn hàng ra (0, −1, 2)">
      <StripTitle />
      {NAMES.map((t, j) => (
        <g key={t}>
          <T x={420} y={297 + j * 27} size={15} anchor="end" color={MUTED}>{`ô "${t}"`}</T>
          <T x={440} y={297 + j * 27} size={16} anchor="start">{`${WINDOW.rows.map((n) => n.wrote?.[j]).join(' + ').replace(/\+ −/g, '− ')} =`}</T>
          <T x={590} y={297 + j * 27} size={17} weight={800} anchor="start" color={TONES.orange.text}>{plain(WINDOW.out[j])}</T>
        </g>
      ))}
    </MlpBoard>
  )),
  'ml-add': slide(<>Cuối cùng, MLP cộng phần này vào vector của token. Ô "went" từ 0 thành 2 và <B>lớn nhất</B>, nên từ được đoán là "went".</>, (
    <MlpBoard step={3} sum="done" label="Vector (1, 1, 0) cộng phần MLP ghi (0, −1, 2) thành (1, 0, 2)" note={`Trong ví dụ, mỗi ô ứng với một từ nên ô lớn nhất là từ được đoán. ${ILLUSTRATIVE}`}>
      <NamedStrip items={[[30, s0(M), 'gray', 'vector đang đọc'], [326, WINDOW.out.map(plain), 'orange', 'phần MLP ghi'], [622, NEW.map(plain), 'blue', 'vector mới']]} />
      <Sign x={302}>+</Sign>
      <Sign x={598}>=</Sign>
    </MlpBoard>
  )),
  'ml-recap': slide(<>Đọc bảng từ trái sang phải là <B>trọn phép tính của một khối MLP</B>. Chỉ neuron 1 và neuron 4 thấy thứ mình tìm, nên chỉ hai neuron này ghi.</>, <MlpBoard step={3} sum="done" quiet={false} label="Bảng đã điền xong cả ba cột và dòng cộng" />),
  'ml-other': slide(<>Vẫn bảng đó, nhưng giờ MLP đọc chữ "Oliver" đầu tiên. Vector chỉ có tên mà thiếu họ, nên lần này <B>neuron 3 bật</B> và hạ "went" xuống.</>, <MlpBoard d={toy([1, 0, 0], 0)} step={3} sum="done" quiet={false} label="Khi đọc Oliver đầu câu, vector là (1, 0, 0). Chỉ neuron 3 bật, ghi (0, 0, −1)" note={`Trọng số giữ nguyên, chỉ ba cột tính ra, độ bật và phần ghi ra đổi theo token. ${ILLUSTRATIVE}`} />),
  'ml-no-read': slide(<>Thử bỏ việc 1. Không đọc gì thì cả bốn neuron bật như nhau. Phần nâng và phần hạ "went" <B>bù trừ hết</B>, nên nó vẫn bằng 0.</>, (
    <MlpBoard d={toy(M, 1, 0)} step={3} sum="done" quiet={false} label="Bỏ việc đọc thì bốn neuron cùng bật 1, cộng lại ra (0, −0.5, 0)" note={`Lúc này token nào cũng nhận cùng một phần cộng thêm. ${ILLUSTRATIVE}`}>
      <BeforeAfter t="bỏ việc 1" v={M.map((a, i) => a + toy(M, 1, 0).out[i])} />
    </MlpBoard>
  )),
  'ml-no-write': slide(<>Giờ giữ việc 1 và bỏ việc 2. Neuron 1 vẫn thấy đủ tên và họ nhưng không ghi gì ra, nên vector <B>vẫn chưa có "went"</B>.</>, (
    <MlpBoard d={toy(M, 1, 1)} step={3} quiet={false} label="Bỏ việc ghi thì độ bật vẫn là 1, 0, 0, 2 nhưng không có gì được cộng vào" note={'Bỏ phần ghi của cả 12 khối MLP trong GPT-2 small thì xác suất "went" từ 27.1% còn dưới 0.001%. Bảng trên chỉ để minh họa'}>
      <BeforeAfter t="bỏ việc 2" v={M} />
    </MlpBoard>
  )),
  'ml-gelu': slide(<>Ở bước bật tắt, GPT-2 dùng hàm <B>GELU</B> thay cho ReLU. Hai hàm gần giống nhau, chỉ khác là số hơi âm không về hẳn 0.</>, <GeluFig />),
  'ml-shape': slide(<>MLP của GPT-2 small cũng là bảng này nhưng có <B>3 072 hàng</B> ở mỗi lớp. Mỗi neuron đọc và ghi một vector dài 768 số.</>, <ShapeFig />),
  'ml-real-board': slide(<>Đây là bốn trong 3 072 hàng ở lớp 10, khi GPT-2 đọc "Window". Neuron 345 <B>nâng "went"</B>, còn neuron 2478 lại hạ nó xuống.</>, (
    <MlpBoard d={REAL} step={3} quiet={false} label="Bảng với số thật của neuron 345, 1186, 0 và 2478 ở lớp 10" note={'Đo trên GPT-2 small, vector đã qua Layer Norm (bài 1.8). Dấu ? vì ta chưa biết neuron thật tìm gì'}>
      <StripTitle t={'điểm của "went" đổi'} />
      {([['số 345', '+0.69', 'blue'], ['số 1186', '+0.21', 'gray'], ['số 0', '0.00', 'gray'], ['số 2478', '−0.61', 'gray']] as const).map(([t, v, tone], i) => (
        <g key={t}>
          <Box x={222 + i * 150} y={MID - 18} w={92} h={36} t={v} size={17} tone={tone} />
          <Cap x={268 + i * 150}>{t}</Cap>
        </g>
      ))}
    </MlpBoard>
  )),
  'ml-went': slide(<>Quay lại câu hỏi đầu bài. Điểm của "went" đến từ cả hai loại khối. Attention góp nhiều hơn, nhưng <B>MLP góp 6.2 trên 14.0</B>.</>, (
    <BarRows scale={56} label="Các khối MLP góp 6.2, các khối Attention góp 7.9 vào điểm của went" note="So với điểm trung bình của mọi từ. Embedding và vị trí góp −0.1, tổng là 14.0" rows={[['12 khối MLP', 6.2, '6.2', 'orange'], ['12 khối Attention', 7.9, '7.9', 'green']]} />
  )),
  'ml-compare': slide(<>Đặt cạnh nhau, attention head và neuron đều đọc rồi ghi. Chúng khác nhau ở <B>chỗ lấy thông tin</B>.</>, (
    <Table size={16} head={['', 'Một attention head', 'Một neuron']} rows={[
      ['Lấy thông tin từ', <Hot key="a">nhiều token</Hot>, <Hot key="m">một token</Hot>],
      ['Việc 1', 'chọn token để nhìn', 'quyết định bật hay tắt'],
      ['Việc 2', 'mang value về', 'ghi một vector cố định'],
      ['Số lượng ở mỗi lớp', '12', '3 072'],
    ]} />
  )),
  'ml-active': slide(<>Trong bảng tính tay, hai trên bốn neuron bật. GPT-2 thật thì thưa hơn, ở lớp 10 chỉ <B>khoảng 14%</B> neuron bật khi đọc "Window".</>, <ActiveFig />),
  'ml-share': slide(<>Gần một nửa số trọng số của GPT-2 small nằm trong <B>các khối MLP</B>. Muốn hiểu mô hình thì không thể bỏ qua chúng.</>, (
    <BarRows scale={7} label="Các khối MLP giữ 56.7 triệu trọng số, embedding và vị trí 39.4 triệu, các khối Attention 28.3 triệu" note="Trên 124.4 triệu trọng số của GPT-2 small, đã làm tròn" rows={([['12 khối MLP', 56.7, 'orange'], ['Embedding và vị trí', 39.4, 'pink'], ['12 khối Attention', 28.3, 'green']] as const).map(([t, v, tone]) => [t, v, `${v} triệu, ${((v / 124.44) * 100).toFixed(0)}%`, tone])} />
  )),
  'ml-known': slide(<>Ta đã biết một neuron <B>tính thế nào</B>. Neuron thật của GPT-2 tìm thứ gì thì khó trả lời hơn nhiều.</>, (
    <Known rows={[
      ['Neuron đọc một vector, bật hoặc tắt, rồi ghi', 'Một neuron thật bật vì thứ gì (chương Superposition)'],
      ['MLP không chuyển thông tin giữa các token', 'MLP có lưu các sự kiện như tên thủ đô không (chương 4)'],
      ['Mọi thứ đều đi qua tích vô hướng', 'Tích vô hướng đo điều gì (bài 1.6)'],
    ]} />
  )),
  'ml-sources': slide(<>Ví dụ số trong bài do khóa học đặt ra. Các số của GPT-2 small do khóa học tự đo.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Hendrycks và Gimpel, 2016', 'Gaussian Error Linear Units (GELUs), bài giới thiệu hàm kích hoạt GPT-2 dùng'],
  ]} />),
};
