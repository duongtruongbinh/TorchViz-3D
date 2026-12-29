// Lesson 1.4: one attention head worked out by hand on one worksheet. Every page shows the same sheet with a bit more filled in,
// and the calculation of the ringed cells underneath. The first sheet has head 7.10; the others follow from X and the small matrices below.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, slide, Sources, T, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { HEAD_710, HEAD_WORDS, type HeadWord } from './HeadBox';
import { ILLUSTRATIVE, Known, Mat, Note, num, SentenceRow } from './shared';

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
/** Attention levels of the toy head when it reads word `i` of the four-word sentence. */
export const toyLook = (i: number): readonly number[] => {
  const e = TOY.slice(0, i + 1).map((_, j) => Math.exp(TOY_SCORES[i % 3][j % 3] / Math.SQRT2));
  return e.map((v) => v / e.reduce((x, y) => x + y, 0));
};
/** What the toy head writes when it looks only at word `j`. */
export const TOY_WRITES = NAMES.map((_, j) => times(V[j], WO));
export const s0 = (v: readonly number[]) => v.map((a) => num(a));
const s2 = (v: readonly number[]) => v.map((a) => num(a, 2));

/** Columns of the worksheet, left to right, in the order the lesson fills them. */
const COLS = [
  { t: 'vector', x: 90, w: 104, tone: 'gray' },
  { t: 'query', x: 214, w: 80, tone: 'amber' },
  { t: 'key', x: 312, w: 80, tone: 'pink' },
  { t: 'điểm', x: 406, w: 56, tone: 'gray' },
  { t: 'mức chú ý', x: 474, w: 80, tone: 'blue' },
  { t: 'value', x: 584, w: 80, tone: 'teal' },
  { t: 'mang về', x: 690, w: 112, tone: 'green' },
] as const satisfies ReadonlyArray<{ t: string; x: number; w: number; tone: ToneName }>;
type Col = 0 | 1 | 2 | 3 | 4 | 5 | 6;
/** The two halves of the head, named as in `HeadBox`: name, name once taken away, left and right edge, first and last column. */
const JOBS = [['chọn chữ để nhìn', 'đã bỏ việc chọn', 214, 554, 1, 4], ['mang thông tin về', 'đã bỏ việc mang về', 584, 802, 5, 6]] as const;
export const [ROW_Y, ROW_H, PITCH] = [54, 34, 40];

type Sheet = { tokens: readonly string[]; /** One entry per column, then per row. The query column has only the row being read. */ cells: ReadonlyArray<ReadonlyArray<readonly string[] | null>>; sum?: readonly string[]; sumName?: string; /** Row of the word being read. Rows after it are hidden from the head. */ reading?: number; /** Index in JOBS of a job taken away. Its cells are empty lists. */ off?: 0 | 1 };
const TOY_SHEET: Sheet = {
  tokens: TOY,
  cells: [X.map(s0), [null, null, null, s0(Q)], K.map(s0), SCORES.map((v) => [num(v)]), LOOK.map((v) => [num(v, 2)]), V.map(s0), V.map((v, i) => s2(v.map((a) => a * LOOK[i])))],
  sum: s2(MIX),
};
/** The same head when it reads "Window". Its query is (0, 0), so the two words it may look at share the attention. */
const WINDOW_SHEET: Sheet = {
  ...TOY_SHEET,
  reading: 1,
  cells: [X.map(s0), [null, s0(times(X[1], WQ)), null, null], K.map(s0), [0, 1].map((j) => [num(TOY_SCORES[1][j])]), toyLook(1).map((v) => [num(v, 2)]), V.map(s0), V.map(() => ['', ''])],
};
const NOTHING = TOY.map(() => []);
/** Without query and key the head has no way to choose, so the four words share the attention. */
const EVEN = [0, 1].map((j) => V.reduce((s, v) => s + v[j] / 4, 0));
const NO_CHOICE_SHEET: Sheet = { ...TOY_SHEET, off: 0, cells: [X.map(s0), NOTHING, NOTHING, NOTHING, V.map(() => ['0.25']), V.map(s0), V.map((v) => s2(v.map((a) => a / 4)))], sum: s2(EVEN) };
const NO_CARRY_SHEET: Sheet = { ...TOY_SHEET, off: 1, cells: [...TOY_SHEET.cells.slice(0, 5), NOTHING, NOTHING] };
/** Head 7.10 of GPT-2 small at the last "Oliver", on the same four words as the toy sheet. The sum runs over all 16 words of the prompt. */
const REAL_ROWS: readonly HeadWord[] = [HEAD_WORDS[9], HEAD_WORDS[10], HEAD_WORDS[11], HEAD_WORDS[15]];
const REAL_SHEET: Sheet = {
  tokens: TOY,
  cells: [
    REAL_ROWS.map((w) => [w.vec[0], '…']),
    [null, null, null, [HEAD_710.query[0], '…']],
    REAL_ROWS.map((w) => [w.key[0], '…']),
    REAL_ROWS.map((w) => [w.score]),
    REAL_ROWS.map((w) => [w.att]),
    REAL_ROWS.map((w) => [w.value[0], '…']),
    ['0.00', '−1.47', '0.00', '0.00'].map((v) => [v, '…']),
  ],
  sum: [HEAD_710.mixed[0], '…'],
  sumName: 'cộng cả 16 chữ',
};

export const SheetCell = ({ x, y, w, v, tone, op, ring }: { x: number; y: number; w: number; v?: readonly string[]; tone: ToneName; op?: number; ring?: boolean }) => (
  <g opacity={op}>
    <rect x={x} y={y} width={w} height={ROW_H} rx={10} fill={v ? TONES[tone].fill : '#FFFFFF'} stroke={v ? 'none' : '#D5DEE9'} strokeWidth={1.4} strokeDasharray="5 4" />
    {v?.map((t, i) => <T key={i} x={x + (v[1] === '…' ? w * (i ? 0.84 : 0.39) : 4 + ((w - 8) / v.length) * (i + 0.5))} y={y + 22} size={14.5} weight={700} color={TONES[tone].text}>{t}</T>)}
    {ring && <rect x={x - 3} y={y - 3} width={w + 6} height={ROW_H + 6} rx={12} fill="none" stroke={DARK_INK} strokeWidth={2.4} />}
  </g>
);

/** The worksheet. `upTo` is the last filled column, `from` the first one this page adds, `ring` the cells explained under it, `quiet` false shows every column at full strength. */
function Worksheet({ d = TOY_SHEET, upTo, from = upTo, ring = [], sum, quiet = true, note = ILLUSTRATIVE, label, children }: { d?: Sheet; upTo: Col; from?: Col; ring?: ReadonlyArray<readonly [Col, number]>; sum?: 'now' | 'done'; quiet?: boolean; note?: React.ReactNode; label: string; children?: React.ReactNode }) {
  const at = d.reading ?? 3;
  const h = (children ? 374 : sum ? 262 : 220) + 26;
  const ringed = (c: number, r: number) => ring.some(([a, b]) => a === c && b === r);
  return (
    <Fig h={h} label={label}>
      <g transform="translate(18 0)">
        <rect x={-6} y={ROW_Y + at * PITCH - 3} width={886} height={ROW_H + 6} rx={12} fill="#F3F6FA" />
        <T x={812} y={ROW_Y + at * PITCH + 22} size={14} anchor="start" color={MUTED}>đang đọc</T>
        {JOBS.map(([t, gone, a, b, first, last], k) => {
          const off = d.off === k;
          const on = quiet ? upTo >= first && from <= last && sum !== 'done' : upTo >= first;
          return (
            <g key={t}>
              <T x={(a + b) / 2} y={14} size={15} weight={on ? 800 : 500} color={off ? DEEP_BLUE : on ? DARK_INK : MUTED}>{off ? gone : t}</T>
              <path d={`M ${a} 28 V 21 H ${b} V 28`} fill="none" stroke={off ? DEEP_BLUE : on ? '#475569' : '#CBD5E1'} strokeWidth={1.8} strokeDasharray={off ? '6 5' : undefined} />
            </g>
          );
        })}
        {COLS.map((c, j) => {
          const gone = d.cells[j].every((v) => v?.length === 0);
          const now = j >= from && j <= upTo && sum !== 'done' && !gone;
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
                return <SheetCell key={i} x={c.x} y={ROW_Y + i * PITCH} w={c.w} v={filled ? v : undefined} tone={c.tone} ring={ringHere} op={i > at ? 0.4 : !quiet || now || ringHere || !filled || j === 0 ? 1 : 0.5} />;
              })}
            </g>
          );
        })}
        {d.tokens.map((t, i) => <Box key={i} x={0} y={ROW_Y + i * PITCH} w={80} h={ROW_H} rx={10} t={t} size={14.5} tone={i === at ? 'gray' : 'plain'} op={i > at ? 0.4 : 1} />)}
        {sum && d.sum && (
          <g>
            <T x={676} y={ROW_Y + 4 * PITCH + 28} size={15} anchor="end" weight={sum === 'now' ? 800 : 500} color={sum === 'now' ? DARK_INK : MUTED}>{d.sumName ?? 'cộng bốn hàng'}</T>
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

/** Middle line of the strip under the sheet, which spans y 266 to 370. Lesson 1.5 uses the same strip. */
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
      {['họ', 'khác'].map((t, i) => <T key={t} x={b + 38 + q * (i + 0.5)} y={MID - 23} size={13} weight={500} color={MUTED}>{t}</T>)}
      <T x={c + 12} y={MID - 3} size={15.5} weight={800} anchor="start" color={TONES[tone].text}>{says}</T>
      <T x={c + 12} y={MID + 20} size={14} weight={500} anchor="start" color={MUTED}>{write}</T>
    </g>
  );
};

/** Query over key, so the reader sees both large numbers in the same place. Then the score and the attention it turns into. */
const MatchStrip = () => (
  <g>
    {([['query', Q, 'amber', 273], ['key của "Window"', K[1], 'pink', 321]] as const).map(([t, v, tone, y]) => (
      <g key={t}>
        <T x={206} y={y + 26} size={15} anchor="end" color={TONES[tone].text}>{t}</T>
        <Vec x={220} y={y} v={s0(v)} tone={tone} pitch={56} focus={[0]} />
      </g>
    ))}
    <T x={366} y={MID + 6} size={17} anchor="start">2×2 + 0×0 =</T>
    <Box x={484} y={MID - 18} w={58} h={36} t={num(SCORES[1])} size={18} tone="gray" />
    <Arrow pts={[[556, MID], [672, MID]]} />
    <T x={610} y={MID - 12} size={14.5} color={MUTED}>softmax</T>
    <Box x={686} y={MID - 18} w={72} h={36} t={num(LOOK[1], 2)} size={18} tone="blue" />
    <T x={513} y={MID + 40} size={14} weight={500} color={MUTED}>điểm</T>
    <T x={722} y={MID + 40} size={14} weight={500} color={MUTED}>mức chú ý</T>
  </g>
);

/** One vector, two matrices, two different things said about the same word. */
const KeyValueStrip = () => (
  <g>
    <StripVec x={64} v={s0(X[1])} tone="gray" p={50} />
    <T x={143} y={MID + 40} size={14} weight={500} color={MUTED}>vector của "Window"</T>
    {([['K', K[1], 'pink', '"tôi là một cái họ"', 'để được tìm thấy', 292], ['V', V[1], 'teal', '"chữ của tôi là Window"', 'để được mang về', 344]] as const).map(([k, v, tone, says, use, y]) => (
      <g key={k}>
        <Arrow pts={[[228, MID], [262, y], [414, y]]} color={TONES[tone].stroke} />
        <T x={330} y={y - 8} size={15.5} weight={800} color={TONES[tone].text}>× <Mat k={k} /></T>
        <SheetCell x={424} y={y - ROW_H / 2} w={84} v={s0(v)} tone={tone} />
        <T x={526} y={y + 6} size={15.5} weight={800} anchor="start" color={TONES[tone].text}>{says}</T>
        <T x={740} y={y + 6} size={14.5} weight={500} anchor="start" color={MUTED}>{use}</T>
      </g>
    ))}
  </g>
);

/** The "Window" row of the sheet, then all four rows added up. */
const CarryStrip = () => (
  <g>
    <Box x={64} y={MID - 18} w={66} h={36} t={num(LOOK[1], 2)} size={16} tone="blue" />
    <T x={97} y={MID + 40} size={14} weight={500} color={MUTED}>mức chú ý</T>
    <Sign x={148}>×</Sign>
    <StripVec x={166} v={s0(V[1])} tone="teal" />
    <T x={208} y={MID + 40} size={14} weight={500} color={MUTED}>value</T>
    <Sign x={268}>=</Sign>
    <StripVec x={286} v={s2(V[1].map((a) => a * LOOK[1]))} tone="green" p={56} />
    <T x={346} y={MID + 40} size={14} weight={500} color={MUTED}>"Window" góp</T>
    <Arrow pts={[[420, MID], [578, MID]]} />
    <T x={496} y={MID - 12} size={14.5} color={MUTED}>cộng bốn hàng</T>
    {[0, 1].map((j) => <T key={j} x={592 + 4 + 90 * (j + 0.5)} y={MID - 24} size={13.5} weight={500} color={MUTED}>{NAMES[j]}</T>)}
    <StripVec x={592} v={s2(MIX)} tone="green" p={90} />
    <T x={686} y={MID + 40} size={14} weight={500} color={MUTED}>cả head mang về</T>
  </g>
);

/** Vectors whose three numbers carry their names, side by side in the strip. */
const NamedStrip = ({ items }: { items: ReadonlyArray<readonly [x: number, v: readonly string[], tone: ToneName, t: React.ReactNode]> }) => (
  <g>
    {items.map(([x, v, tone, t]) => (
      <g key={x}>
        {NAMES.map((n, i) => <T key={n} x={x + 4 + 80 * (i + 0.5)} y={MID - 24} size={13.5} weight={500} color={MUTED}>{n}</T>)}
        <StripVec x={x} v={v} tone={tone} p={80} />
        <T x={x + 124} y={MID + 40} size={14.5} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
  </g>
);

/** The new vector of the word being read, with both jobs and with one taken away. */
const BeforeAfter = ({ t, v }: { t: string; v: readonly number[] }) => (
  <g>
    <StripTitle t="vector mới" />
    <NamedStrip items={[[230, s2(OUT.map((a, i) => a + X[3][i])), 'gray', 'đủ hai việc'], [566, s2(v), 'blue', t]]} />
  </g>
);

const Sub = ({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) => <>W<sub>{k}</sub></>;

export const HEAD_SLIDES = {
  'ah-real-board': slide(<>Trải phép tính của head 7.10 thành một bảng, mỗi chữ một hàng. Bước nào cũng có số, nhưng <B>không số nào có tên</B>, nên khó thấy vì sao nó chọn "Window".</>, (
    <Worksheet d={REAL_SHEET} upTo={6} sum="done" quiet={false} label="Bảng với số thật của head 7.10 khi đọc chữ Oliver cuối. Window lần 2 có mức chú ý 0.80, ba chữ còn lại trong bảng là 0.00" note={'Đo trên GPT-2 small. Không vẽ "Window" lần 1 (mức chú ý 0.16) và các chữ còn lại'}>
      <SentenceRow y={MID - 17} tones={{ 9: 'blue', 10: 'blue', 11: 'blue', 15: 'blue' }} fade />
    </Worksheet>
  )),
  'ah-board': slide(<>Ta giữ nguyên bảng, chỉ thay vector của mỗi chữ bằng <B>ba số có tên</B>. Chúng cho biết vector mang bao nhiêu "Oliver", "Window" và "went".</>, (
    <Worksheet upTo={0} ring={[[0, 1]]} label="Cùng bảng đó với bốn chữ và vector ba số. Vector của Window là 0 Oliver, 1 Window, 0 went. Các cột sau còn trống">
      <NamedStrip items={[[326, s0(X[1]), 'gray', 'vector của "Window"']]} />
    </Worksheet>
  )),
  'ah-query': slide(<>Trong ví dụ này, ta chọn <Sub k="Q" /> sao cho chữ "Oliver" tìm một cái họ. Số đầu của query bằng 2, nghĩa là <B>"tôi đang tìm một cái họ"</B>.</>, (
    <Worksheet upTo={1} ring={[[1, 3]]} label="Cột query có số ở hàng đang đọc. Vector (1, 0, 0) nhân W Q ra (2, 0)">
      <MatrixStrip v={s0(X[3])} m={WQ} k="Q" out={s0(Q)} vTone="gray" tone="amber" says={'"tôi đang tìm một cái họ"'} write="số đầu = 1×2 + 0×0 + 0×0 = 2" />
    </Worksheet>
  )),
  'ah-key': slide(<><Sub k="K" /> cho key hai số mang cùng ý nghĩa với hai số của query. Số đầu trong key của "Window" cũng bằng 2, nghĩa là <B>"tôi là một cái họ"</B>.</>, (
    <Worksheet upTo={2} ring={[[2, 1]]} label="Cột key có số ở cả bốn hàng. Vector của Window (0, 1, 0) nhân W K ra (2, 0)">
      <MatrixStrip v={s0(X[1])} m={WK} k="K" out={s0(K[1])} vTone="gray" tone="pink" says={'"tôi là một cái họ"'} write="số đầu = 0×0 + 1×2 + 0×0 = 2" />
    </Worksheet>
  )),
  'ah-score': slide(<>Query và key của "Window" có số lớn ở <B>cùng một chỗ</B>, nên nhân ra 4. Các chữ khác ra 0, vì vậy "Window" nhận 0.85 mức chú ý.</>, (
    <Worksheet upTo={4} from={3} ring={[[1, 3], [2, 1], [3, 1], [4, 1]]} label="Query (2, 0) nhân key của Window (2, 0) ra điểm 4, các chữ khác 0. Softmax cho Window mức chú ý 0.85, mỗi chữ khác 0.05" note={`Bước softmax ở đây chia điểm cho √2 trước. GPT-2 chia cho 8, và điểm ở trang 1 là số đã chia. ${ILLUSTRATIVE}`}><MatchStrip /></Worksheet>
  )),
  'ah-key-value': slide(<>Key và value của "Window" tính từ cùng một vector nhưng nói hai chuyện. Key để <B>được tìm thấy</B>, value để được mang về.</>, (
    <Worksheet upTo={5} ring={[[0, 1], [2, 1], [5, 1]]} label="Vector của Window nhân W K ra key (2, 0), nhân W V ra value (0, 2)" note={`"went" có value bằng 0, vì head này chỉ mang tên người. ${ILLUSTRATIVE}`}><KeyValueStrip /></Worksheet>
  )),
  'ah-sum': slide(<>Nhân mỗi value với mức chú ý rồi cộng bốn hàng lại. Vì "Window" được nhìn nhiều nhất, kết quả <B>gần như toàn là "Window"</B>.</>, (
    <Worksheet upTo={6} sum="now" ring={[[4, 1], [5, 1], [6, 1]]} label="Mức chú ý 0.85 nhân value (0, 2) ra (0, 1.70). Cộng bốn hàng của cột mang về ra (0.10, 1.70)"><CarryStrip /></Worksheet>
  )),
  'ah-write': slide(<>Cộng phần mang về vào vector của chữ "Oliver" cuối. Ô "Window" từ 0 thành 1.70, nên chữ này giờ <B>đã biết họ</B> của mình.</>, (
    <Worksheet upTo={6} sum="done" ring={[[0, 3]]} label="Vector của Oliver (1, 0, 0) cộng phần mang về (0.10, 1.70, 0.00) thành (1.10, 1.70, 0.00)" note={<><Mat k="O" /> đổi phần mang về từ 2 số thành 3 số để cộng được. {ILLUSTRATIVE}</>}>
      <NamedStrip items={[[30, s0(X[3]), 'gray', 'vector đang khoanh'], [326, s2(OUT), 'green', <>phần mang về × <Mat k="O" /></>], [622, s2(OUT.map((a, i) => a + X[3][i])), 'blue', 'vector mới']]} />
      <Sign x={302}>+</Sign>
      <Sign x={598}>=</Sign>
    </Worksheet>
  )),
  'ah-no-choice': slide(<>Để kiểm xem việc chọn có cần không, ta cho head nhìn bốn chữ như nhau. "Window" chỉ còn 0.50 và <B>bị "Oliver" lấn át</B>.</>, (
    <Worksheet d={NO_CHOICE_SHEET} upTo={6} sum="done" quiet={false} label="Bỏ query, key và điểm thì mức chú ý là 0.25 ở cả bốn chữ, cộng lại ra (0.50, 0.50)" note={'Làm vậy ở cả 144 head của GPT-2 small thì xác suất "Window" từ 48.5% còn 0.01%. Bảng trên chỉ để minh họa'}>
      <BeforeAfter t="bỏ việc chọn" v={X[3].map((a, i) => a + (EVEN[i] ?? 0))} />
    </Worksheet>
  )),
  'ah-no-carry': slide(<>Giờ giữ việc chọn và bỏ việc mang về. Head vẫn nhìn đúng "Window", nhưng vector của "Oliver" <B>y như lúc đầu</B>.</>, (
    <Worksheet d={NO_CARRY_SHEET} upTo={6} quiet={false} label="Bỏ value và phần mang về thì mức chú ý vẫn là 0.85 ở Window nhưng không có gì được cộng vào" note={'Làm vậy ở cả 144 head của GPT-2 small thì xác suất "Window" từ 48.5% còn dưới 0.01%. Bảng trên chỉ để minh họa'}>
      <BeforeAfter t="bỏ việc mang về" v={X[3]} />
    </Worksheet>
  )),
  'ah-mask': slide(<>Khi đọc "Window", head <B>không được nhìn hai chữ đứng sau</B>. Lúc train, GPT-2 phải đoán chữ kế tiếp nên không được xem trước đáp án.</>, <Worksheet d={WINDOW_SHEET} upTo={4} quiet={false} label="Khi đọc Window, head chỉ nhìn được chính nó và chữ Oliver đứng trước, mức 0.50 mỗi chữ. Hai chữ đứng sau bị che" note={`"Window" chỉ nhìn được chính nó và chữ đứng trước. Nó không tìm họ nên hai chữ chia đều. ${ILLUSTRATIVE}`} />),
  'ah-known': slide(<>Một head chỉ mang về thứ đã có ở chữ khác. Ngay sau nó còn khối MLP, và ta chưa biết <B>khối này thêm được gì</B>.</>, (
    <Known rows={[
      ['Query khớp key của chữ nào thì head nhìn chữ đó', 'Ví dụ đã cho sẵn "Window" là họ. Head thật nhận ra nó bằng cách khác, học ở chương 3'],
      ['Head mang về value của chữ được nhìn', 'Khối MLP thêm được gì vào vector (bài 1.5)'],
    ]} />
  )),
  'ah-sources': slide(<>Bảng ở trang đầu được đo trên GPT-2 small, các bảng sau do khóa học đặt ra. <B>Cách tính</B> của attention lấy từ các nguồn sau.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Nguồn của cách tách "nhìn vào đâu" và "mang gì về"'],
  ]} />),
};
