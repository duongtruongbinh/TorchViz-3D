// Tokenizers and model sizes used by the vocabulary, tokenization and real-model lessons. React-free, covered by tokenization.test.ts.

/** Word counts of the small training text. */
export const BPE_CORPUS: ReadonlyArray<readonly [string, number]> = [['low', 5], ['lower', 2], ['newest', 6], ['widest', 3]];
export type Split = { word: string; count: number; parts: string[] };
export type PairCount = { a: string; b: string; count: number };

export const splitChars = (corpus = BPE_CORPUS): Split[] => corpus.map(([word, count]) => ({ word, count, parts: [...word] }));

/** Neighbouring pairs, most frequent first; ties keep the order in which the pairs appear. */
export function countPairs(splits: ReadonlyArray<Split>): PairCount[] {
  const seen = new Map<string, PairCount>();
  for (const s of splits) {
    for (let i = 0; i + 1 < s.parts.length; i += 1) {
      const key = `${s.parts[i]} ${s.parts[i + 1]}`;
      const pair = seen.get(key) ?? { a: s.parts[i], b: s.parts[i + 1], count: 0 };
      pair.count += s.count;
      seen.set(key, pair);
    }
  }
  return [...seen.values()].sort((p, q) => q.count - p.count);
}

export function mergeParts(parts: ReadonlyArray<string>, a: string, b: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < parts.length; i += 1) {
    if (parts[i] === a && parts[i + 1] === b) {
      out.push(a + b);
      i += 1;
    } else out.push(parts[i]);
  }
  return out;
}

/** State after each merge; `steps[0]` is the text split into characters. */
export function trainBpe(merges: number, corpus = BPE_CORPUS) {
  const steps: Array<{ splits: Split[]; merged?: PairCount }> = [{ splits: splitChars(corpus) }];
  for (let k = 0; k < merges; k += 1) {
    const { splits } = steps[k];
    const top = countPairs(splits)[0];
    steps.push({ merged: top, splits: splits.map((s) => ({ ...s, parts: mergeParts(s.parts, top.a, top.b) })) });
  }
  return steps;
}
export const BPE_STEPS = trainBpe(4);

/** Apply the learned merges, in order, to a word that may be new. */
export const applyBpe = (word: string, steps = BPE_STEPS): string[][] => {
  const out = [[...word]];
  for (const { merged } of steps.slice(1)) out.push(mergeParts(out[out.length - 1], merged!.a, merged!.b));
  return out;
};

/** WordPiece ranking of the Hugging Face course: count(ab) / (count(a) × count(b)). */
export function wordPieceScores(splits = splitChars()) {
  const single = new Map<string, number>();
  for (const s of splits) for (const p of s.parts) single.set(p, (single.get(p) ?? 0) + s.count);
  return countPairs(splits)
    .map((p) => ({ ...p, ca: single.get(p.a)!, cb: single.get(p.b)!, score: p.count / (single.get(p.a)! * single.get(p.b)!) }))
    .sort((p, q) => q.score - p.score);
}

/** Encoder-decoder parameters counted the way the lesson does: one shared embedding, attention without bias, MLP without bias, no LayerNorm. */
export function transformerParams({ vocab, d, ff, layers }: { vocab: number; d: number; ff: number; layers: number }) {
  const attention = 4 * d * d; // Wq, Wk, Wv, Wo
  const mlp = 2 * d * ff;
  const embedding = vocab * d;
  const encoder = layers * (attention + mlp);
  const decoder = layers * (2 * attention + mlp);
  return { attention, mlp, embedding, encoder, decoder, total: embedding + encoder + decoder };
}
export const BASE_MODEL = { vocab: 37000, d: 512, ff: 2048, layers: 6, heads: 8 } as const;
export const BASE_PARAMS = transformerParams(BASE_MODEL);
export const millions = (v: number): string => `${(v / 1e6).toFixed(1)} triệu`;
export const thousands = (v: number): string => String(v).replace(/\B(?=(\d{3})+$)/g, '\u00A0');

export const utf8 = (ch: string): string[] => [...new TextEncoder().encode(ch)].map((b) => b.toString(16).toUpperCase().padStart(2, '0'));
