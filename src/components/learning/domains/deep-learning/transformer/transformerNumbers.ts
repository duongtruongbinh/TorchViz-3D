// Every number shown in chapter 1.5 (Transformer). React-free, so `transformerNumbers.test.ts` can check it.
//
// The chapter follows one toy Transformer (d_model = 4, d_k = 2) that translates "Je suis étudiant" to
// "I am a student <EOS>". Weights are small fixed numbers; everything else is computed here, one displayed step at a
// time (each step starts from the two-decimal numbers of the previous one, so a reader can redo it by hand).

export type Matrix = ReadonlyArray<ReadonlyArray<number>>;
export type Rows = ReadonlyArray<readonly string[]>;

// ── arithmetic on displayed numbers ──

export const round2 = (x: number): number => (Math.sign(x) || 1) * (Math.round((Math.abs(x) + 1e-9) * 100) / 100) + 0;
export const matmul = (a: Matrix, b: Matrix): number[][] =>
  a.map((row) => b[0].map((_, j) => round2(row.reduce((sum, v, k) => sum + v * b[k][j], 0))));
export const matadd = (a: Matrix, b: Matrix): number[][] => a.map((row, i) => row.map((v, j) => round2(v + b[i][j])));
export const transpose = (a: Matrix): number[][] => a[0].map((_, j) => a.map((row) => row[j]));
/** Shares of a whole, rounded to two decimals with the largest-remainder rule, so every printed row adds up to exactly 1. */
const toShares = (values: ReadonlyArray<number>): number[] => {
  const total = values.reduce((s, v) => s + v, 0);
  const hundredths = values.map((v) => (100 * v) / total);
  const out = hundredths.map((v) => Math.floor(v + 1e-9));
  const missing = 100 - out.reduce((s, v) => s + v, 0);
  const byRemainder = hundredths.map((v, i) => ({ i, rest: v - out[i] })).sort((x, y) => y.rest - x.rest);
  for (const { i } of byRemainder.slice(0, missing)) out[i] += 1;
  return out.map((v) => v / 100);
};
export const softmax = (row: ReadonlyArray<number>): number[] => {
  const max = Math.max(...row);
  return toShares(row.map((v) => Math.exp(v - max)));
};
export const argmax = (row: ReadonlyArray<number>): number => row.indexOf(Math.max(...row));
const relu = (a: Matrix): number[][] => a.map((row) => row.map((v) => Math.max(0, v)));
const concat = (parts: ReadonlyArray<Matrix>): number[][] => parts[0].map((_, i) => parts.flatMap((p) => p[i]));

/** √2 as the slides write it. */
export const SQRT_DK = 1.41;

const minus = (s: string): string => s.replace('-', '−');
/** Two decimals with a real minus sign, the way values are printed on the slides. */
export const show = (v: number, digits = 2): string => minus((Math.abs(v) < 0.5 / 10 ** digits ? 0 : v).toFixed(digits));
/** Weights: as short as possible (1, −0.5, 0). */
export const showWeight = (v: number): string => minus(String(v));
export const showRows = (a: Matrix, digits = 2): Rows => a.map((row) => row.map((v) => show(v, digits)));
/** One product per element of a dot product, for the hand computations. Two decimals when they add up to the printed
 *  total, otherwise three (1.995 + 0.045 = 2.04). One list per column. */
export const showProducts = (row: ReadonlyArray<number>, cols: Matrix): Rows =>
  cols.map((col) => {
    const exact = col.map((v, k) => row[k] * v);
    const addsUp = round2(exact.reduce((t, v) => t + round2(v), 0)) === round2(exact.reduce((t, v) => t + v, 0));
    return exact.map((v) => (addsUp || Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? show(v) : show(v, 3)));
  });
export const showWeights = (a: Matrix): Rows => a.map((row) => row.map(showWeight));

type HeadWeights = { q: Matrix; k: Matrix; v: Matrix }; // each 4 × 2
type HeadRun = { q: number[][]; k: number[][]; v: number[][]; raw: number[][]; scores: number[][]; attn: number[][]; z: number[][] };

/** One attention head. `masked` hides the tokens to the right (Decoder Self-Attention). */
export function runHead(from: Matrix, source: Matrix, w: HeadWeights, masked = false): HeadRun {
  const q = matmul(from, w.q);
  const k = matmul(source, w.k);
  const v = matmul(source, w.v);
  const raw = matmul(q, transpose(k));
  const scores = raw.map((row) => row.map((s) => round2(s / SQRT_DK)));
  const attn = scores.map((row, i) => (masked ? [...softmax(row.slice(0, i + 1)), ...row.slice(i + 1).map(() => 0)] : softmax(row)));
  return { q, k, v, raw, scores, attn, z: matmul(attn, v) };
}

/** Two Linear layers with ReLU in between, then the residual. */
function runMlp(x: Matrix, w1: Matrix, w2: Matrix) {
  const hidden = relu(matmul(x, w1));
  const out = matmul(hidden, w2);
  return { hidden, out, residual: matadd(x, out) };
}

/** Sinusoidal Positional Encoding. The toy uses base 10 so four dimensions already show four different curves; the paper uses 10000. */
export const PE_TOY_BASE = 10;
export const positionalEncoding = (pos: number, d = 4, base = PE_TOY_BASE): number[] =>
  Array.from({ length: d }, (_, i) => {
    const angle = pos / base ** ((2 * Math.floor(i / 2)) / d);
    return round2(i % 2 === 0 ? Math.sin(angle) : Math.cos(angle));
  });

// ── vocabularies ──

export const FR_VOCAB = ['étudiant', 'Je', 'suis', '<EOS>'] as const;
export const FR_WORDS = ['Je', 'suis', 'étudiant'] as const;
export const EN_VOCAB = ['a', 'am', 'I', 'student', '<EOS>'] as const;
/** Decoder input at each step, and the word each step must produce. */
export const DEC_INPUT = ['<EOS>', 'I', 'am', 'a', 'student'] as const;
export const DEC_TARGET = ['I', 'am', 'a', 'student', '<EOS>'] as const;

// ── Encoder ──

export const ENC_EMB: Matrix = [
  [0.2, -0.1, 1.2, -0.4], // Je
  [1.1, 0.6, -1.3, 0.9], // suis
  [-0.2, -0.9, 0.9, 0.2], // étudiant
];
/** Token Embedding matrix E of the embedding lessons, one row per token of FR_VOCAB. */
export const ENC_E: Matrix = [ENC_EMB[2], ENC_EMB[0], ENC_EMB[1], [0.1, -0.7, 0.3, 0.5]];
export const ENC_PE: Matrix = [0, 1, 2].map((pos) => positionalEncoding(pos));
export const ENC_X = matadd(ENC_EMB, ENC_PE);

/** Head 1: the head worked out by hand in the Self-Attention lessons. */
export const ENC_HEADS_W: ReadonlyArray<HeadWeights> = [
  {
    q: [[0, 0], [1, -1], [1, 0], [0, 1]],
    k: [[1, 0], [0, -1], [1, -1], [0, 0]],
    v: [[1, 0], [0, 0], [0, 1], [0, 0]],
  },
  {
    q: [[1, 0], [1, 1], [0, 0], [0, 0]],
    k: [[0, 0], [0, 0], [1, -1], [1, 1]],
    v: [[0, 1], [-1, 0], [-1, 0], [1, 0]],
  },
  {
    q: [[-1, 0], [1, 1], [-1, -1], [-1, -1]],
    k: [[1, -1], [-1, 1], [0, -1], [0, 1]],
    v: [[0, 1], [-1, -1], [0, 0], [0, 0]],
  },
];
export const ENC_HEADS = ENC_HEADS_W.map((w) => runHead(ENC_X, ENC_X, w));

/** W_O of a single head (2 → 4): z₁ goes to slot 1, z₂ to slot 3. */
export const WO_ONE_HEAD: Matrix = [[1, 0, 0, 0], [0, 0, 1, 0]];
export const ENC_ZP_ONE = matmul(ENC_HEADS[0].z, WO_ONE_HEAD);
export const ENC_R_ONE = matadd(ENC_X, ENC_ZP_ONE);

/** W_O of three heads (6 → 4). */
export const ENC_WO: Matrix = [
  [0, 1, 0.5, -0.5],
  [-0.5, 0, -0.5, -0.5],
  [1, 0, -0.5, 0],
  [0, -0.5, 0.5, -0.5],
  [0, 0.5, 0, -0.5],
  [0, 0, 0.5, 0.5],
];
export const ENC_ZP = matmul(concat(ENC_HEADS.map((h) => h.z)), ENC_WO);
export const ENC_R = matadd(ENC_X, ENC_ZP);

const ENC_MLP_W1: Matrix = [
  [0, 1, 0, -1, 1, 0, 0, 1],
  [1, 0, 1, 0, 0, 1, 1, -1],
  [0, -1, -1, 0, 0, 1, 0, 1],
  [0, 0, 0, 0, -1, -1, 1, 0],
];
const ENC_MLP_W2: Matrix = [
  [-0.5, 0, -0.5, 0],
  [-0.5, 0.5, 0, -0.5],
  [0.5, 0, 0, 0.5],
  [0.5, 0, -0.5, 0],
  [0, -0.5, 0, 0],
  [0, 0, 0, 0],
  [0, -0.5, 0, 0],
  [0, 0, -0.5, 0.5],
];
export const ENC_MLP = runMlp(ENC_R, ENC_MLP_W1, ENC_MLP_W2);
/** Output of the Encoder block: what the Decoder reads. */
export const ENC_OUT = ENC_MLP.residual;

// ── Decoder ──

const DEC_WORD_EMB: Record<string, ReadonlyArray<number>> = {
  '<EOS>': [0.35, -0.42, 0.81, 0.12],
  I: [-0.6, -0.3, -1.2, 0.3],
  am: [0.9, -0.9, 0.3, -0.6],
  a: [-1.2, -0.6, 0.6, 0.6],
  student: [-0.9, -1.2, -1.2, 1.2],
};
export const DEC_SELF_W: HeadWeights = {
  q: [[0, 1], [0, -1], [1, 0], [1, 0]],
  k: [[0, 1], [1, 0], [0, 1], [-1, 0]],
  v: [[0, 1], [1, 0], [1, 0], [0, -1]],
};
export const CROSS_HEADS_W: ReadonlyArray<HeadWeights> = [
  {
    q: [[0, 0], [-0.5, -1], [-1, 0.5], [-1, -0.5]],
    k: [[0, 0], [0, -1], [-0.5, 0.5], [1, 0.5]],
    v: [[1, 0.5], [-0.5, 0], [0, -1], [0.5, -0.5]],
  },
  {
    q: [[0, 0], [0.5, 0], [0, 1], [0.5, 0]],
    k: [[1, 0], [0.5, -0.5], [0.5, -0.5], [0, -1]],
    v: [[-1, 0], [1, 0.5], [-0.5, 1], [-1, -1]],
  },
  {
    q: [[0.5, 0], [0, 0], [0, 0.5], [0.5, 0]],
    k: [[-1, -0.5], [0, -0.5], [0, 0], [0.5, 0.5]],
    v: [[-0.5, 0], [0, -0.5], [0, -1], [1, 1]],
  },
];
const CROSS_WO: Matrix = [
  [1, 1, -0.5, -0.5],
  [0, 0, 1, 0],
  [0.5, 0, 0, 0],
  [1, 0, 0, 0],
  [0, -0.5, 0, 0],
  [-0.5, 0, 0, 0],
];
const DEC_MLP_W1: Matrix = [
  [0, -1, -1, 0, 1, 1, 1, 1],
  [0, 0, 0, 1, 1, 0, -1, 1],
  [-1, 0, 0, 0, -1, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 0, 0],
];
const DEC_MLP_W2: Matrix = [
  [0.5, 0.5, 0, 0.5],
  [0, -0.5, 0.5, 0.5],
  [0, 0, -0.5, 0],
  [0, 0.5, 0, 0.5],
  [0, 0, -0.5, 0],
  [0, 0, 0, 0],
  [0, 0, 0, -0.5],
  [-0.5, 0, 0, 0],
];
/** Final Linear (4 → 5, one column per word of EN_VOCAB), fitted on the five steps with weight decay, then rounded. */
export const OUT_W: Matrix = [
  [0.9, -0.2, 0.3, -0.4, -0.6],
  [-0.7, 1.8, 1.4, -1.9, -0.6],
  [0.7, -1.3, 0.9, 0.9, -1.2],
  [-1.8, 0.8, -0.2, 0.3, 0.9],
];
export const OUT_B = [0.4, -1.4, 2, 0.5, -1.5] as const;

/** The whole Decoder for any English prefix. Row t only depends on tokens 0..t (causal mask). */
export function decode(tokens: ReadonlyArray<string>) {
  const emb: Matrix = tokens.map((t) => DEC_WORD_EMB[t]);
  const pe: Matrix = tokens.map((_, pos) => positionalEncoding(pos));
  const x = matadd(emb, pe);
  const self = runHead(x, x, DEC_SELF_W, true);
  const selfZp = matmul(self.z, WO_ONE_HEAD);
  const r = matadd(x, selfZp);
  const heads = CROSS_HEADS_W.map((w) => runHead(r, ENC_OUT, w));
  const crossZp = matmul(concat(heads.map((h) => h.z)), CROSS_WO);
  const crossR = matadd(r, crossZp);
  const mlp = runMlp(crossR, DEC_MLP_W1, DEC_MLP_W2);
  const logits = matmul(mlp.residual, OUT_W).map((row) => row.map((v, j) => round2(v + OUT_B[j])));
  return { emb, pe, x, self, selfZp, r, heads, crossZp, crossR, mlp, logits, probs: logits.map(softmax) };
}

/** Row t is the Decoder reading DEC_INPUT[0..t], the five steps of "I am a student <EOS>". */
const DEC = decode(DEC_INPUT);
export const DEC_EMB = DEC.emb;
export const DEC_PE = DEC.pe;
export const DEC_X = DEC.x;
export const DEC_SELF = DEC.self;
export const DEC_ZP = DEC.selfZp;
export const DEC_R = DEC.r;
export const CROSS_HEADS = DEC.heads;
/** One-head view of the Encoder-Decoder Attention (before the other heads are added). */
export const CROSS_ZP_ONE = matmul(CROSS_HEADS[0].z, WO_ONE_HEAD);
export const CROSS_R_ONE = matadd(DEC_R, CROSS_ZP_ONE);
export const CROSS_ZP = DEC.crossZp;
export const CROSS_R = DEC.crossR;
export const DEC_MLP = DEC.mlp;
export const DEC_OUT = DEC.mlp.residual;
export const LOGITS = DEC.logits;
export const PROBS = DEC.probs;

// ── Training, decoding and normalization ──

/** Probability the model gives to the correct word at each of the five positions, and its cross-entropy. */
export const TARGET_P = DEC_TARGET.map((t, i) => PROBS[i][EN_VOCAB.indexOf(t)]);
export const LOSSES = TARGET_P.map((p) => round2(-Math.log(p)));
export const MEAN_LOSS = round2(LOSSES.reduce((s, v) => s + v, 0) / LOSSES.length);

/** Label smoothing as in the original paper: (1 − ε) on the correct word plus ε spread over the whole vocabulary. */
export const smoothLabels = (target: number, size: number, eps = 0.1): number[] =>
  Array.from({ length: size }, (_, i) => round2((i === target ? 1 - eps : 0) + eps / size));

export const withTemperature = (logits: ReadonlyArray<number>, t: number): number[] => softmax(logits.map((v) => v / t));
/** Keeps the listed entries and rescales them to 1 (top-k and top-p). */
export const renormalize = (p: ReadonlyArray<number>, keep: ReadonlyArray<number>): number[] =>
  toShares(p.map((v, i) => (keep.includes(i) ? v : 0)));
export const byProbability = (p: ReadonlyArray<number>): number[] => p.map((_, i) => i).sort((a, b) => p[b] - p[a]);

/** The Decoder Self-Attention scores without the causal mask: what each position would look at. */
export const DEC_SELF_UNMASKED = DEC_SELF.scores.map(softmax);

/** LayerNorm of one vector, step by step from the displayed numbers (γ = 1, β = 0, ε left out). */
export function layerNormSteps(v: ReadonlyArray<number>) {
  const mean = round2(v.reduce((s, a) => s + a, 0) / v.length);
  const centered = v.map((a) => round2(a - mean));
  const squares = centered.map((a) => round2(a * a));
  const variance = round2(squares.reduce((s, a) => s + a, 0) / v.length);
  const std = round2(Math.sqrt(variance));
  return { mean, centered, squares, variance, std, out: centered.map((a) => round2(a / std)) };
}
export function rmsNormSteps(v: ReadonlyArray<number>) {
  const squares = v.map((a) => round2(a * a));
  const meanSquare = round2(squares.reduce((s, a) => s + a, 0) / v.length);
  const rms = round2(Math.sqrt(meanSquare));
  return { squares, meanSquare, rms, out: v.map((a) => round2(a / rms)) };
}
