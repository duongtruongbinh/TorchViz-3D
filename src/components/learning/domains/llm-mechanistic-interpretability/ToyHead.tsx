// A head small enough to work out by hand: three words, vectors of three named numbers, queries and keys of two. Chapter 2 reads its tables, lesson 1.5 uses the same vectors and cells.
import { DARK_INK, DEEP_BLUE, MUTED, T, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { num } from './shared';

export const TOY = ['Oliver', 'Window', 'went', 'Oliver'] as const;
/** Each number says how much of one word the vector holds. */
export const NAMES = ['Oliver', 'Window', 'went'] as const;
const X = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]] as const;
/** The two numbers of a query and a key are about "surname" and "verb". */
const WQ = [[2, 0], [0, 0], [0, 0]] as const;
const WK = [[0, 0], [2, 0], [0, 2]] as const;
const WV = [[1, 0], [0, 2], [0, 0]] as const;
const WO = [[1, 0, 0], [0, 1, 0]] as const;

const times = (v: readonly number[], m: ReadonlyArray<readonly number[]>) => m[0].map((_, j) => v.reduce((s, a, i) => s + a * m[i][j], 0));
const K = X.map((x) => times(x, WK));
const V = X.map((x) => times(x, WV));
const lookOf = (scores: readonly number[]) => {
  const e = scores.map((s) => Math.exp(s / Math.SQRT2));
  return e.map((v) => v / e.reduce((a, b) => a + b, 0));
};
/** Score of every pair of words of the toy head: row reads, column is looked at. Chapter 2 calls this the QK table. */
export const TOY_SCORES = NAMES.map((_, i) => NAMES.map((__, j) => times(X[i], WQ).reduce((sum, a, k) => sum + a * K[j][k], 0)));
/** Attention levels of the toy head when it reads word `i` of the four-word sentence. */
export const toyLook = (i: number): readonly number[] => lookOf(TOY.slice(0, i + 1).map((_, j) => TOY_SCORES[i % 3][j % 3]));
/** What the toy head writes when it looks only at word `j`. */
export const TOY_WRITES = NAMES.map((_, j) => times(V[j], WO));
export const s0 = (v: readonly number[]) => v.map((a) => num(a));

export const [ROW_Y, ROW_H, PITCH] = [54, 34, 40];

/** One cell of a sheet. Without `v` it is still empty, with "??" it is what the lesson is about to work out. */
export const SheetCell = ({ x, y, w, v, tone, op, ring }: { x: number; y: number; w: number; v?: readonly string[]; tone: ToneName; op?: number; ring?: boolean }) => {
  const ask = v?.[0] === '??';
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={ROW_H} rx={10} fill={v && !ask ? TONES[tone].fill : '#FFFFFF'} stroke={ask ? DEEP_BLUE : v ? 'none' : '#D5DEE9'} strokeWidth={1.4} strokeDasharray="5 4" />
      {v?.map((t, i) => <T key={i} x={x + (v[1] === '…' ? w * (i ? 0.84 : 0.39) : 4 + ((w - 8) / v.length) * (i + 0.5))} y={y + 22} size={14.5} weight={700} color={ask ? DEEP_BLUE : TONES[tone].text}>{t}</T>)}
      {ring && <rect x={x - 3} y={y - 3} width={w + 6} height={ROW_H + 6} rx={12} fill="none" stroke={DARK_INK} strokeWidth={2.4} />}
    </g>
  );
};

/** Middle line of the strip under the board of lesson 1.5, which spans y 266 to 370. */
export const MID = 318;
export const StripTitle = ({ t = 'cách tính ô khoanh' }: { t?: string }) => <T x={30} y={290} size={14} weight={500} anchor="start" color={MUTED}>{t}</T>;
export const StripVec = ({ x, v, tone, p = 38 }: { x: number; v: readonly string[]; tone: ToneName; p?: number }) => <SheetCell x={x} y={MID - 17} w={v.length * p + 8} v={v} tone={tone} />;
export const Sign = ({ x, children }: { x: number; children: string }) => <T x={x} y={MID + 7} size={20}>{children}</T>;
