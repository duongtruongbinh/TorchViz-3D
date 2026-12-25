// Small calculations behind the research lessons 1.5.15 to 1.5.24. React-free, covered by researchNumbers.test.ts.
import { round2 } from './transformerNumbers.ts';

/** Numbers stored per token and per layer when K and V of `kvHeads` heads are cached. */
export const kvPerToken = (kvHeads: number, headDim: number): number => 2 * kvHeads * headDim;
/** Cache of one request in gigabytes (10^9 bytes). */
export const kvGigabytes = (o: { layers: number; kvHeads: number; headDim: number; tokens: number; bytes: number }): number =>
  (o.layers * kvPerToken(o.kvHeads, o.headDim) * o.tokens * o.bytes) / 1e9;

/** Llama 3 8B: 32 layers, 4096 = 32 heads × 128, 8 KV heads. */
export const LLAMA3_8B = { layers: 32, heads: 32, kvHeads: 8, headDim: 128 } as const;
/** DeepSeek-V2 attention: 128 heads × 128, latent 512 plus a rotary key of 64 (arXiv 2405.04434). */
export const DEEPSEEK_V2 = { heads: 128, headDim: 128, latent: 512, ropeKey: 64 } as const;

/** GRPO: how much better each answer is than the group, (r − mean) / std. */
export function groupAdvantage(rewards: ReadonlyArray<number>) {
  const mean = round2(rewards.reduce((s, v) => s + v, 0) / rewards.length);
  const std = round2(Math.sqrt(rewards.reduce((s, v) => s + (v - mean) ** 2, 0) / rewards.length));
  return { mean, std, advantage: rewards.map((r) => round2((r - mean) / std)) };
}

/** LoRA on one d × d matrix. */
export const loraParams = (d: number, r: number) => ({ full: d * d, lora: 2 * d * r });
/** Weight storage in gigabytes. */
export const weightGigabytes = (params: number, bits: number): number => (params * bits) / 8 / 1e9;

/** ALiBi: penalty of head 1 of 8, slope 1/2, growing with the distance. */
export const alibi = (query: number, key: number, slope = 0.5): number => -slope * (query - key);
/** RoPE: angle of position `pos` for one pair of dimensions. */
export const ropeAngle = (pos: number, theta: number): number => pos * theta;
