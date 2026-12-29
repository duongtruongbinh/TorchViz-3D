// Lesson 1.3: one attention head worked out by hand on one worksheet. Every page shows the same sheet with one more column filled in,
// and the calculation of the ringed cell underneath. The numbers follow from X and the small matrices below.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { ILLUSTRATIVE, Known, Mat, Note, num, SentenceRow, TableNote, tokenX } from './shared';

export const TOY = ['Oliver', 'Window', 'went', 'Oliver'] as const;
/** Each number says how much of one word the vector holds. */
export const NAMES = ['Oliver', 'Window', 'went'] as const;
const X = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]] as const;
const WQ = [[2, 0], [0, 0], [0, 0]] as const;
const WK = [[0, 1], [2, 0], [0, 2]] as const;
const WV = [[1, 0], [0, 2], [0, 0]] as const;
const WO = [[1, 0, 0], [0, 1, 0]] as const;

const times = (v: readonly number[], m: ReadonlyArray<readonly number[]>) => m[0].map((_, j) => v.reduce((s, a, i) => s + a * m[i][j], 0));
const Q = times(X[3], WQ);
const K = X.map((x) => times(x, WK));
const V = X.map((x) => times(x, WV));
const SCORES = K.map((k) => k[0] * Q[0] + k[1] * Q[1]);
const EXP = SCORES.map((s) => Math.exp(s / Math.SQRT2));
const TOTAL = EXP.reduce((a, b) => a + b, 0);
const LOOK = EXP.map((e) => e / TOTAL);
const MIX = [0, 1].map((j) => LOOK.reduce((s, a, i) => s + a * V[i][j], 0));
const OUT = times(MIX, WO);
/** Score of every pair of words of the toy head: row reads, column is looked at. Chapter 2 calls this the QK table. */
export const TOY_SCORES = NAMES.map((_, i) => NAMES.map((__, j) => times(X[i], WQ).reduce((sum, a, k) => sum + a * K[j][k], 0)));
/** Attention levels of the toy head when it reads token `i` of the four-token sentence. */
export const toyLook = (i: number): readonly number[] => {
  const e = TOY.slice(0, i + 1).map((_, j) => Math.exp(TOY_SCORES[i % 3][j % 3] / Math.SQRT2));
  return e.map((v) => v / e.reduce((x, y) => x + y, 0));
};
/** What the toy head writes when it looks only at word `j`. */
export const TOY_WRITES = NAMES.map((_, j) => times(V[j], WO));
export const s0 = (v: readonly number[]) => v.map((a) => num(a));
const s2 = (v: readonly number[]) => v.map((a) => num(a, 2));

/** What the last token starts with, and what it still needs from another token. */
const OtherTokenFig = () => (
  <Fig h={250} label="Vector của chữ Oliver cuối lúc đầu chỉ chứa thông tin về chính nó. Chữ Window nằm ở một token khác">
    <SentenceRow y={104} tones={{ 10: 'green', 15: 'gray' }} fade />
    <path d={`M ${tokenX(10)} 100 C ${tokenX(10)} 30 ${tokenX(15)} 30 ${tokenX(15)} 86`} fill="none" stroke={TONES.green.stroke} strokeWidth={3} strokeDasharray="7 6" />
    <Arrow pts={[[tokenX(15), 86], [tokenX(15), 101]]} color={TONES.green.stroke} width={3} />
    <T x={(tokenX(10) + tokenX(15)) / 2} y={36} size={16} color={TONES.green.text}>phải có đường chuyển sang</T>
    <Box x={300} y={172} w={270} h={60} t={'Vector của "Window"'} sub={'đây là chữ "Window"'} tone="green" size={16} />
    <Down x={tokenX(10)} y1={168} y2={142} color={TONES.green.stroke} />
    <Box x={626} y={172} w={264} h={60} t={'Vector của "Oliver" này'} sub={'đây là chữ "Oliver"'} tone="gray" size={16} />
    <Down x={tokenX(15)} y1={168} y2={142} />
  </Fig>
);

const ToyFig = () => (
  <Fig h={276} label="Bốn token, mỗi token một vector ba số. Số đầu cho biết có Oliver không, số hai có Window không, số ba có went không">
    {NAMES.map((t, i) => <T key={t} x={414 + i * 100} y={20} size={15} weight={500} color={MUTED}>{`"${t}"`}</T>)}
    {X.map((v, i) => (
      <g key={i}>
        <Box x={210} y={32 + i * 52} w={116} h={42} t={TOY[i]} tone={i === 3 ? 'blue' : 'plain'} />
        <Vec x={360} y={32 + i * 52} v={s0(v)} pitch={100} tone={i === 3 ? 'blue' : 'gray'} />
      </g>
    ))}
    <T x={690} y={209} anchor="start" size={15} color={DEEP_BLUE}>token đang đọc</T>
    <Note y={266}>{`${ILLUSTRATIVE}. Tên từng ô do ta đặt cho dễ theo dõi`}</Note>
  </Fig>
);

/** Columns of the worksheet, left to right, in the order the lesson fills them. */
const COLS = [
  { t: 'vector', x: 90, w: 104, tone: 'gray' },
  { t: 'query', x: 214, w: 80, tone: 'amber' },
  { t: 'key', x: 312, w: 80, tone: 'pink' },
  { t: 'điểm', x: 410, w: 56, tone: 'gray' },
  { t: 'mức chú ý', x: 484, w: 64, tone: 'blue' },
  { t: 'value', x: 584, w: 80, tone: 'teal' },
  { t: 'mang về', x: 690, w: 112, tone: 'green' },
] as const satisfies ReadonlyArray<{ t: string; x: number; w: number; tone: ToneName }>;
type Col = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const JOBS = [['việc 1, chọn token để nhìn', 214, 548, 1, 4], ['việc 2, mang thông tin về', 584, 802, 5, 6]] as const;
export const [ROW_Y, ROW_H, PITCH] = [54, 34, 40];

type Sheet = { tokens: readonly string[]; /** One entry per column, then per row. The query column has only the row being read. */ cells: ReadonlyArray<ReadonlyArray<readonly string[] | null>>; sum?: readonly string[]; /** Row of the token being read. Rows after it are hidden from the head. */ reading?: number; /** Index in JOBS of a job taken away. Its cells are empty lists. */ off?: 0 | 1 };
const TOY_SHEET: Sheet = {
  tokens: TOY,
  cells: [X.map(s0), [null, null, null, s0(Q)], K.map(s0), SCORES.map((v) => [num(v)]), LOOK.map((v) => [num(v, 2)]), V.map(s0), V.map((v, i) => s2(v.map((a) => a * LOOK[i])))],
  sum: s2(MIX),
};
/** The same head when it reads "Window". Its query is (0, 0), so the two tokens it may look at share the attention. */
const WINDOW_SHEET: Sheet = {
  ...TOY_SHEET,
  reading: 1,
  cells: [X.map(s0), [null, s0(times(X[1], WQ)), null, null], K.map(s0), [0, 1].map((j) => [num(TOY_SCORES[1][j])]), toyLook(1).map((v) => [num(v, 2)]), V.map(s0), V.map(() => ['', ''])],
};
const NOTHING = TOY.map(() => []);
/** Without query and key the head has no way to choose, so the four tokens share the attention. */
const EVEN = [0, 1].map((j) => V.reduce((s, v) => s + v[j] / 4, 0));
const NO_CHOICE_SHEET: Sheet = { ...TOY_SHEET, off: 0, cells: [X.map(s0), NOTHING, NOTHING, NOTHING, V.map(() => ['0.25']), V.map(s0), V.map((v) => s2(v.map((a) => a / 4)))], sum: s2(EVEN) };
const NO_CARRY_SHEET: Sheet = { ...TOY_SHEET, off: 1, cells: [...TOY_SHEET.cells.slice(0, 5), NOTHING, NOTHING] };
/** Head 7.10 of GPT-2 small on the running prompt: both "Window", the "went" after the second one, and the last "Oliver". */
const REAL_SHEET: Sheet = {
  tokens: ['Window', 'Window', 'went', 'Oliver'],
  cells: [
    [['−1.03', '…'], ['−0.48', '…'], ['−2.74', '…'], ['−1.93', '…']],
    [null, null, null, ['−3.07', '…']],
    [['0.05', '…'], ['−0.35', '…'], ['−0.42', '…'], ['−1.00', '…']],
    [['4.1'], ['5.7'], ['−1.3'], ['−2.4']],
    [['0.16'], ['0.80'], ['0.00'], ['0.00']],
    [['−1.65', '…'], ['−1.83', '…'], ['−1.38', '…'], ['−1.72', '…']],
    [['−0.27', '…'], ['−1.47', '…'], ['0.00', '…'], ['0.00', '…']],
  ],
};

export const SheetCell = ({ x, y, w, v, tone, op, ring }: { x: number; y: number; w: number; v?: readonly string[]; tone: ToneName; op?: number; ring?: boolean }) => (
  <g opacity={op}>
    <rect x={x} y={y} width={w} height={ROW_H} rx={10} fill={v ? TONES[tone].fill : '#FFFFFF'} stroke={v ? 'none' : '#D5DEE9'} strokeWidth={1.4} strokeDasharray="5 4" />
    {v?.map((t, i) => <T key={i} x={x + (v[1] === '…' ? w * (i ? 0.84 : 0.39) : 4 + ((w - 8) / v.length) * (i + 0.5))} y={y + 22} size={14.5} weight={700} color={TONES[tone].text}>{t}</T>)}
    {ring && <rect x={x - 3} y={y - 3} width={w + 6} height={ROW_H + 6} rx={12} fill="none" stroke={DARK_INK} strokeWidth={2.4} />}
  </g>
);

/** The worksheet. `upTo` is the last filled column, `ring` the cells explained under it, `quiet` false shows every column at full strength. */
function Worksheet({ d = TOY_SHEET, upTo, ring = [], sum, quiet = true, note = ILLUSTRATIVE, label, children }: { d?: Sheet; upTo: Col; ring?: ReadonlyArray<readonly [Col, number]>; sum?: 'now' | 'done'; quiet?: boolean; note?: string; label: string; children?: React.ReactNode }) {
  const at = d.reading ?? 3;
  const h = (children ? 374 : sum ? 262 : 220) + 26;
  const ringed = (c: number, r: number) => ring.some(([a, b]) => a === c && b === r);
  return (
    <Fig h={h} label={label}>
      <g transform="translate(18 0)">
        <rect x={-6} y={ROW_Y + at * PITCH - 3} width={886} height={ROW_H + 6} rx={12} fill="#F3F6FA" />
        <T x={812} y={ROW_Y + at * PITCH + 22} size={14} anchor="start" color={MUTED}>đang đọc</T>
        {JOBS.map(([t, a, b, from, to], k) => {
          const off = d.off === k;
          const on = quiet ? upTo >= from && upTo <= to && sum !== 'done' : upTo >= from;
          return (
            <g key={t}>
              <T x={(a + b) / 2} y={14} size={15} weight={on ? 800 : 500} color={off ? DEEP_BLUE : on ? DARK_INK : MUTED}>{off ? `đã bỏ việc ${k + 1}` : t}</T>
              <path d={`M ${a} 28 V 21 H ${b} V 28`} fill="none" stroke={off ? DEEP_BLUE : on ? '#475569' : '#CBD5E1'} strokeWidth={1.8} strokeDasharray={off ? '6 5' : undefined} />
            </g>
          );
        })}
        {COLS.map((c, j) => {
          const gone = d.cells[j].every((v) => v?.length === 0);
          const now = j === upTo && sum === undefined && !gone;
          const named = now || (!quiet && j <= upTo && !gone);
          return (
            <g key={c.t}>
              <T x={c.x + c.w / 2} y={46} size={14.5} weight={named ? 800 : 500} color={named ? TONES[c.tone].text : MUTED}>{c.t}</T>
              {d.tokens.map((_, i) => {
                if (i > at && j > 1) return j > upTo ? null : <T key={i} x={c.x + c.w / 2} y={ROW_Y + i * PITCH + 22} size={14} weight={500} color="#94A3B8">che</T>;
                const v = d.cells[j][i];
                if (!v) return null;
                const filled = j <= upTo && v.length > 0;
                const ringHere = ringed(j, i);
                return <SheetCell key={i} x={c.x} y={ROW_Y + i * PITCH} w={c.w} v={filled ? v : undefined} tone={c.tone} ring={ringHere} op={!quiet || now || ringHere || !filled || j === 0 ? 1 : 0.5} />;
              })}
            </g>
          );
        })}
        {d.tokens.map((t, i) => <Box key={i} x={0} y={ROW_Y + i * PITCH} w={80} h={ROW_H} rx={10} t={t} size={14.5} tone={i === at ? 'gray' : 'plain'} op={i > at ? 0.4 : 1} />)}
        {sum && d.sum && (
          <g>
            <T x={676} y={ROW_Y + 4 * PITCH + 28} size={15} anchor="end" weight={sum === 'now' ? 800 : 500} color={sum === 'now' ? DARK_INK : MUTED}>cộng bốn hàng</T>
            <SheetCell x={690} y={ROW_Y + 4 * PITCH + 6} w={112} v={d.sum} tone="green" ring={sum === 'now'} />
          </g>
        )}
      </g>
      {children && <rect x={12} y={266} width={876} height={104} rx={16} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.4} />}
      {children}
      <Note y={h - 6}>{note}</Note>
    </Fig>
  );
}

/** Middle line of the strip under the sheet, which spans y 266 to 370. Lesson 1.4 uses the same strip. */
export const MID = 318;
export const StripTitle = ({ t = 'cách tính ô khoanh' }: { t?: string }) => <T x={30} y={290} size={14} weight={500} anchor="start" color={MUTED}>{t}</T>;
export const StripVec = ({ x, v, tone, p = 38 }: { x: number; v: readonly string[]; tone: ToneName; p?: number }) => <SheetCell x={x} y={MID - 17} w={v.length * p + 8} v={v} tone={tone} />;
export const Sign = ({ x, children }: { x: number; children: string }) => <T x={x} y={MID + 7} size={20}>{children}</T>;

/** vector x matrix = result, in the strip under the worksheet. */
const MatrixStrip = ({ v, m, k, out, vTone, tone, says, write }: { v: readonly string[]; m: ReadonlyArray<readonly number[]>; k: 'Q' | 'K' | 'V' | 'O'; out: readonly string[]; vTone: ToneName; tone: ToneName; says: string; write: string }) => {
  const [p, q] = [v.length === 3 ? 38 : 50, out.length === 3 ? 50 : 38];
  const a = 176 + v.length * p + 8;
  const b = a + 66 + m[0].length * 40;
  const c = b + 38 + out.length * q + 8;
  return (
    <g>
      <StripTitle />
      <StripVec x={176} v={v} tone={vTone} p={p} />
      <Sign x={a + 16}>×</Sign>
      <T x={a + 42} y={MID + 6} size={17} weight={800} color={TONES[tone].text}><Mat k={k} /></T>
      <Grid x={a + 62} y={MID - m.length * 14 + 2} rows={m.length} cols={m[0].length} cw={36} ch={24} gap={4} size={14} cell={(i, j) => ({ t: num(m[i][j]), fill: TONES[tone].fill, color: TONES[tone].text })} />
      <Sign x={b + 18}>=</Sign>
      <StripVec x={b + 34} v={out} tone={tone} p={q} />
      <T x={c + 12} y={MID - 3} size={15.5} weight={800} anchor="start" color={TONES[tone].text}>{says}</T>
      <T x={c + 12} y={MID + 20} size={14} weight={500} anchor="start" color={MUTED}>{write}</T>
    </g>
  );
};

const SoftmaxStrip = () => (
  <g>
    <StripTitle />
    {([[1, 306, 1], [0, 346, 0.6]] as const).map(([i, y, op]) => (
      <g key={i} opacity={op}>
        <T x={300} y={y + 6} size={15} anchor="end">{i ? '"Window"' : 'mỗi token khác'}</T>
        {[num(SCORES[i]), num(SCORES[i] / Math.SQRT2, i ? 2 : 0), EXP[i].toFixed(1), LOOK[i].toFixed(2)].map((t, k) => (
          <g key={k}>
            <Box x={316 + k * 138} y={y - 15} w={62} h={30} rx={9} t={t} size={15} tone={k === 3 ? 'blue' : 'gray'} />
            {k < 3 && <Arrow pts={[[382 + k * 138, y], [450 + k * 138, y]]} width={1.8} />}
          </g>
        ))}
      </g>
    ))}
    {['chia √2', 'e mũ', `chia tổng ${TOTAL.toFixed(1)}`].map((t, k) => <T key={t} x={416 + k * 138} y={284} size={13.5} weight={500} color={MUTED}>{t}</T>)}
  </g>
);

/** The new vector of the token being read, with both jobs and with one taken away. */
const BeforeAfter = ({ t, v }: { t: string; v: readonly number[] }) => (
  <g>
    <StripTitle t="vector mới" />
    {([[230, 'đủ hai việc', OUT.map((a, i) => a + X[3][i]), 'gray'], [566, t, v, 'blue']] as const).map(([x, label, w, tone]) => (
      <g key={label}>
        {NAMES.map((n, i) => <T key={n} x={x + 4 + 80 * (i + 0.5)} y={MID - 24} size={13.5} weight={500} color={MUTED}>{n}</T>)}
        <StripVec x={x} v={s2(w)} tone={tone} p={80} />
        <T x={x + 124} y={MID + 40} size={14.5} color={TONES[tone].text}>{label}</T>
      </g>
    ))}
  </g>
);

const TwelveFig = () => (
  <Fig h={246} label="Mười hai head cùng đọc một vector, mỗi head ghi ra một phần, cả 12 phần được cộng vào residual stream">
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <Arrow pts={[[111 + i * 58, 168], [111 + i * 58, 112]]} width={1.6} />
        <Box x={88 + i * 58} y={64} w={46} h={44} rx={10} t={i} tone="green" />
        <path d={`M ${111 + i * 58} 62 V 36`} stroke={TONES.green.stroke} strokeWidth={2} />
      </g>
    ))}
    <Arrow pts={[[111, 36], [828, 36], [828, 156]]} color={TONES.green.stroke} width={3} />
    <Arrow pts={[[40, 170], [816, 170]]} width={5} head={false} />
    <Plus x={828} y={170} />
    <Arrow pts={[[840, 170], [888, 170]]} width={5} />
    <T x={300} y={24} size={15.5} color={TONES.green.text}>12 phần cộng lại</T>
    <T x={300} y={196} size={15.5}>vector của token</T>
    <Note y={236}>Nối 12 phần rồi nhân một ma trận lớn, như nhiều sách viết, cũng ra đúng vector này</Note>
  </Fig>
);

const HeadNameFig = () => (
  <Fig h={296} label="Lưới 12 lớp nhân 12 head. Head 7.10 nằm ở hàng lớp 7, cột head 10">
    <Grid x={270} y={30} rows={12} cols={12} cw={32} ch={16} gap={4} cell={(i, j) => ({ fill: i === 7 && j === 10 ? DEEP_BLUE : TONES.gray.fill })} />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <T x={256} y={43 + i * 20} size={13.5} anchor="end" weight={i === 7 ? 800 : 500} color={i === 7 ? DEEP_BLUE : MUTED}>{i}</T>
        <T x={286 + i * 36} y={22} size={13.5} weight={i === 10 ? 800 : 500} color={i === 10 ? DEEP_BLUE : MUTED}>{i}</T>
      </g>
    ))}
    <T x={214} y={152} size={15.5} anchor="end">lớp</T>
    <T x={722} y={22} size={15.5} anchor="start">head</T>
    <T x={722} y={184} size={18} weight={800} anchor="start" color={DEEP_BLUE}>head 7.10</T>
    <Note y={290}>12 lớp × 12 head = 144 head trong GPT-2 small</Note>
  </Fig>
);

const Sub = ({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) => <>W<sub>{k}</sub></>;

export const HEAD_SLIDES = {
  'ah-question': slide(<>Vector của chữ "Oliver" đứng cuối chỉ nói về chính nó. Muốn đoán "Window", nó phải <B>nhận thông tin</B> từ một token khác. Đó là việc của attention head.</>, <OtherTokenFig />),
  'ah-toy': slide(<>Để tính tay, ta chỉ giữ bốn token, và mỗi token có vector chỉ <B>ba số</B>. Số đầu cho biết vector mang bao nhiêu "Oliver", hai số sau là "Window" và "went".</>, <ToyFig />),
  'ah-board': slide(<>Cả bài này chỉ là <B>điền xong một bảng</B>, từ trái sang phải. Token "Oliver" đứng cuối đang tìm cái họ, và head giúp nó bằng hai việc.</>, <Worksheet upTo={0} label="Bảng tính có bốn hàng là bốn token. Cột vector đã có số, các cột query, key, điểm, mức chú ý, value và mang về còn trống" note={`${ILLUSTRATIVE}. Chỉ hàng đang đọc có query, vì chỉ nó đang tìm`} />),
  'ah-query': slide(<>Token đang đọc nhân vector của nó với ma trận <Sub k="Q" />, ra một vector mới gọi là <B>query</B>. Query cho biết token này đang tìm gì.</>, (
    <Worksheet upTo={1} ring={[[1, 3]]} label="Cột query có số ở hàng đang đọc. Vector (1, 0, 0) nhân W Q ra (2, 0)">
      <MatrixStrip v={s0(X[3])} m={WQ} k="Q" out={s0(Q)} vTone="gray" tone="amber" says={'"tôi đang tìm một cái họ"'} write="số đầu = 1×2 + 0×0 + 0×0 = 2" />
    </Worksheet>
  )),
  'ah-key': slide(<>Mỗi token nhân vector của nó với ma trận <Sub k="K" />, ra một vector gọi là <B>key</B>. Key cho biết token đó là thứ gì, để token khác tìm thấy.</>, (
    <Worksheet upTo={2} ring={[[2, 1]]} label="Cột key có số ở cả bốn hàng. Vector của Window (0, 1, 0) nhân W K ra (2, 0)" note={`Trong key, số đầu là "tôi là họ", số sau là "tôi là thứ khác". ${ILLUSTRATIVE}`}>
      <MatrixStrip v={s0(X[1])} m={WK} k="K" out={s0(K[1])} vTone="gray" tone="pink" says={'"tôi là một cái họ"'} write="số đầu = 0×0 + 1×2 + 0×0 = 2" />
    </Worksheet>
  )),
  'ah-score': slide(<>Lấy tích vô hướng của query với từng key, ta được <B>điểm chú ý</B>. "Oliver" tìm một cái họ, "Window" là một cái họ, nên điểm cao.</>, (
    <Worksheet upTo={3} ring={[[1, 3], [2, 1], [3, 1]]} label="Cột điểm là 0, 4, 0, 0. Query (2, 0) nhân key của Window (2, 0) ra 4">
      <StripTitle />
      <StripVec x={230} v={s0(Q)} tone="amber" />
      <T x={272} y={MID + 38} size={14} weight={500} color={MUTED}>query</T>
      <Sign x={332}>·</Sign>
      <StripVec x={350} v={s0(K[1])} tone="pink" />
      <T x={392} y={MID + 38} size={14} weight={500} color={MUTED}>key của "Window"</T>
      <T x={460} y={MID + 6} size={17} anchor="start">= 2×2 + 0×0 =</T>
      <Box x={588} y={MID - 18} w={58} h={36} t="4" size={18} tone="gray" />
      <T x={664} y={MID + 6} size={15.5} weight={800} anchor="start" color={TONES.gray.text}>hai bên khớp nhau</T>
    </Worksheet>
  )),
  'ah-softmax': slide(<>Softmax đổi các điểm thành <B>mức chú ý</B>, là những số từ 0 đến 1 và cộng lại bằng 1. Việc 1 xong, head nhìn 0.85 vào "Window".</>, (
    <Worksheet upTo={4} ring={[[4, 1]]} label="Cột mức chú ý là 0.05, 0.85, 0.05, 0.05" note={`Chia √2 vì key có 2 số, để mức chú ý không dồn hết vào một token. ${ILLUSTRATIVE}`}><SoftmaxStrip /></Worksheet>
  )),
  'ah-value': slide(<>Sang việc 2. Mỗi token nhân vector của nó với ma trận <Sub k="V" />, ra một vector gọi là <B>value</B>. Đó là thông tin nó gửi đi nếu được nhìn.</>, (
    <Worksheet upTo={5} ring={[[5, 1]]} label="Cột value có số ở cả bốn hàng. Vector của Window (0, 1, 0) nhân W V ra (0, 2)" note={`"went" có value bằng 0, vì head này chỉ lo chuyện tên người. ${ILLUSTRATIVE}`}>
      <MatrixStrip v={s0(X[1])} m={WV} k="V" out={s0(V[1])} vTone="gray" tone="teal" says={'"chữ của tôi là Window"'} write="số sau = 0×0 + 1×2 + 0×0 = 2" />
    </Worksheet>
  )),
  'ah-key-value': slide(<>Key và value của "Window" đều tính từ một vector, nhưng dùng vào <B>hai việc khác nhau</B>. Key để được tìm thấy, value để được mang về.</>, (
    <Worksheet upTo={5} ring={[[2, 1], [5, 1]]} label="Ở hàng Window, key (2, 0) thuộc việc 1, value (0, 2) thuộc việc 2">
      {([[60, 'key', K[1], 'pink', '"tôi là một cái họ"', 'để tính mức chú ý'], [480, 'value', V[1], 'teal', '"chữ của tôi là Window"', 'để tính phần mang về']] as const).map(([x, t, v, tone, says, use]) => (
        <g key={t}>
          <T x={x + 46} y={MID + 6} size={17} weight={800} anchor="end" color={TONES[tone].text}>{t}</T>
          <StripVec x={x + 58} v={s0(v)} tone={tone} />
          <T x={x + 156} y={MID - 4} size={15.5} weight={800} anchor="start" color={TONES[tone].text}>{says}</T>
          <T x={x + 156} y={MID + 19} size={14} weight={500} anchor="start" color={MUTED}>{use}</T>
        </g>
      ))}
    </Worksheet>
  )),
  'ah-mix': slide(<>Token được nhìn bao nhiêu thì value của nó được lấy về bấy nhiêu. "Window" được nhìn nhiều nhất nên <B>gửi về nhiều nhất</B>.</>, (
    <Worksheet upTo={6} ring={[[4, 1], [5, 1], [6, 1]]} label="Cột mang về bằng mức chú ý nhân value. Window mang về (0, 1.70)">
      <StripTitle />
      <Box x={280} y={MID - 18} w={66} h={36} t="0.85" size={16} tone="blue" />
      <T x={313} y={MID + 38} size={14} weight={500} color={MUTED}>mức chú ý</T>
      <Sign x={366}>×</Sign>
      <StripVec x={386} v={s0(V[1])} tone="teal" />
      <T x={428} y={MID + 38} size={14} weight={500} color={MUTED}>value</T>
      <Sign x={490}>=</Sign>
      <StripVec x={510} v={s2(V[1].map((a) => a * LOOK[1]))} tone="green" p={52} />
      <T x={566} y={MID + 38} size={14} weight={500} color={MUTED}>mang về</T>
    </Worksheet>
  )),
  'ah-sum': slide(<>Cộng phần mang về của bốn token, head có một vector duy nhất. Vector này <B>gần như toàn là "Window"</B>.</>, (
    <Worksheet upTo={6} sum="now" label="Cộng bốn hàng của cột mang về ra (0.10, 1.70)" note={`Mức chú ý trong bảng đã làm tròn. ${ILLUSTRATIVE}`}>
      <StripTitle />
      {([['từ "Oliver"', 0, 304], ['từ "Window"', 1, 340]] as const).map(([t, j, y]) => (
        <g key={t}>
          <T x={330} y={y + 6} size={15} anchor="end" color={MUTED}>{t}</T>
          <T x={350} y={y + 6} size={16.5} anchor="start">{`${V.map((v, i) => num(v[j] * LOOK[i], 2)).join(' + ')} =`}</T>
          <T x={590} y={y + 6} size={18} weight={800} anchor="start" color={TONES.green.text}>{num(MIX[j], 2)}</T>
        </g>
      ))}
    </Worksheet>
  )),
  'ah-out': slide(<>Kết quả có 2 số, còn vector của token có 3 số nên chưa cộng được. Ma trận <Sub k="O" /> <B>đổi 2 số thành 3 số</B>, ra phần head sẽ ghi.</>, (
    <Worksheet upTo={6} sum="now" label="Kết quả (0.10, 1.70) nhân W O ra (0.10, 1.70, 0.00)">
      <MatrixStrip v={s2(MIX)} m={WO} k="O" out={s2(OUT)} vTone="green" tone="green" says="phần head ghi" write="số thứ hai = 0.10×0 + 1.70×1" />
    </Worksheet>
  )),
  'ah-write': slide(<>Cuối cùng, head <B>cộng</B> phần này vào vector của token đang đọc. Ô "Window" từ 0 thành 1.70, nên "Oliver" giờ mang thông tin về "Window".</>, (
    <Worksheet upTo={6} sum="done" ring={[[0, 3]]} label="Vector của Oliver (1, 0, 0) cộng phần head ghi (0.10, 1.70, 0.00) thành (1.10, 1.70, 0.00)">
      {([[30, s0(X[3]), 'gray', 'vector đang khoanh'], [326, s2(OUT), 'green', 'phần head ghi'], [622, s2(OUT.map((a, i) => a + X[3][i])), 'blue', 'vector mới']] as const).map(([x, v, tone, t]) => (
        <g key={t}>
          {NAMES.map((n, i) => <T key={n} x={x + 4 + 80 * (i + 0.5)} y={MID - 24} size={13.5} weight={500} color={MUTED}>{n}</T>)}
          <StripVec x={x} v={v} tone={tone} p={80} />
          <T x={x + 124} y={MID + 40} size={14.5} color={TONES[tone].text}>{t}</T>
        </g>
      ))}
      <Sign x={302}>+</Sign>
      <Sign x={598}>=</Sign>
    </Worksheet>
  )),
  'ah-recap': slide(<>Đọc bảng từ trái sang phải là <B>trọn phép tính của một head</B>. Bốn cột đầu chọn token để nhìn, hai cột sau mang thông tin về.</>, <Worksheet upTo={6} sum="done" quiet={false} label="Bảng đã điền xong cả sáu cột và dòng cộng" />),
  'ah-no-choice': slide(<>Thử bỏ việc 1. Head không còn cách chọn nên nhìn cả bốn token như nhau. "Window" chỉ còn 0.50 và <B>bị "Oliver" lấn át</B>.</>, (
    <Worksheet d={NO_CHOICE_SHEET} upTo={6} sum="done" quiet={false} label="Bỏ query, key và điểm thì mức chú ý là 0.25 ở cả bốn token, cộng lại ra (0.50, 0.50)" note={`Bỏ việc 1 ở cả 144 head của GPT-2 small thì xác suất "Window" từ 48.5% còn 0.01%. Bảng trên chỉ để minh họa`}>
      <BeforeAfter t="bỏ việc 1" v={X[3].map((a, i) => a + (EVEN[i] ?? 0))} />
    </Worksheet>
  )),
  'ah-no-carry': slide(<>Giờ giữ việc 1 và bỏ việc 2. Head vẫn nhìn đúng vào "Window" nhưng không mang gì về, nên vector của "Oliver" <B>y như lúc đầu</B>.</>, (
    <Worksheet d={NO_CARRY_SHEET} upTo={6} quiet={false} label="Bỏ value và phần mang về thì mức chú ý vẫn là 0.85 ở Window nhưng không có gì được cộng vào" note={`Bỏ việc 2 ở cả 144 head của GPT-2 small thì xác suất "Window" từ 48.5% còn dưới 0.01%. Bảng trên chỉ để minh họa`}>
      <BeforeAfter t="bỏ việc 2" v={X[3]} />
    </Worksheet>
  )),
  'ah-mask': slide(<>Khi đọc "Window", head <B>không được nhìn hai token đứng sau</B>. Lúc train, GPT-2 phải đoán token kế tiếp, nên nó không được xem trước đáp án.</>, <Worksheet d={WINDOW_SHEET} upTo={4} quiet={false} label="Khi đọc Window, head chỉ nhìn được Oliver và Window với mức 0.50 mỗi token. Hai token đứng sau bị che" note={`"Window" không tìm họ nên query bằng 0, và hai token nhìn được chia đều mức chú ý. ${ILLUSTRATIVE}`} />),
  'ah-real-board': slide(<>Đây là cùng bảng đó, điền bằng số thật của ô xanh ở bài 1.1. Các bước y hệt, và head này cũng <B>nhìn gần hết vào "Window"</B>.</>, <Worksheet d={REAL_SHEET} upTo={6} quiet={false} label="Bảng với số thật của head 7.10. Hai chữ Window có mức chú ý 0.16 và 0.80, went và Oliver đang đọc là 0.00" note="Đo trên GPT-2 small, chỉ vẽ 4 trong 16 token. 12 token còn lại nhận tổng cộng 0.04 mức chú ý" />),
  'ah-real': slide(<>Bảng thì giống, còn bên trong mỗi ô <B>vector dài hơn nhiều</B>. GPT-2 cũng có thêm hai bước nhỏ mà ta đã bỏ qua khi tính tay.</>, (
    <div>
      <Table size={16} head={['', 'Head tính tay', 'Head của GPT-2 small']} rows={[
        ['Vector của token', '3 số', '768 số'],
        ['Query, key, value', '2 số', '64 số'],
        ['Chia điểm cho', '√2', '√64 = 8'],
        ['Các ma trận', 'ta tự đặt', 'học được khi train'],
        ['Trước khi nhân ma trận', 'giữ nguyên', 'qua Layer Norm (bài 1.7)'],
        ['Sau khi nhân ma trận', 'giữ nguyên', 'cộng một vector cố định'],
      ]} />
      <TableNote>Trong ví dụ, ta cho sẵn "Window" là họ. GPT-2 phải tự tìm ra</TableNote>
    </div>
  )),
  'ah-twelve': slide(<>Khối Attention ở mỗi lớp có <B>12 head</B> chạy cùng lúc. Mỗi head có ma trận riêng nên tìm một thứ riêng, và phần ghi ra của cả 12 được cộng lại.</>, <TwelveFig />),
  'ah-name': slide(<>Ta gọi tên head bằng số lớp rồi tới số head, đều đếm từ 0. <B>Head 7.10</B> là head số 10 ở lớp 7, chính là head nhìn vào "Window" ở bài 1.1.</>, <HeadNameFig />),
  'ah-known': slide(<>Ta đã biết một head <B>tính thế nào</B>, nhưng chưa biết head thật của GPT-2 đang tìm gì.</>, (
    <Known rows={[
      ['Query và key quyết định nhìn vào đâu', 'Mỗi head trong 144 head tìm thứ gì (chương 2)'],
      ['Value quyết định mang gì về', 'Nhiều head có làm chung một việc không (chương 3)'],
      ['Head cộng kết quả vào vector của token', 'MLP làm gì với vector đó (bài 1.4)'],
    ]} />
  )),
  'ah-sources': slide(<>Ví dụ số trong bài do khóa học đặt ra. Cách tính của attention và kích thước của GPT-2 lấy từ các nguồn sau.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Nguồn của cách tách "nhìn vào đâu" và "mang gì về"'],
  ]} />),
};
