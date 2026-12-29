// A head small enough to work out by hand: three words, vectors of three named numbers, queries and keys of two. Chapter 2 reads its tables.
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
