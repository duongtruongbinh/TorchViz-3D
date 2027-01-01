// Small calculations behind the research lessons. React-free, covered by researchNumbers.test.ts.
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

/** Symmetric integer quantization: one scale for the whole vector. */
export function quantize(v: ReadonlyArray<number>, bits: number) {
  const top = 2 ** (bits - 1) - 1;
  const scale = round2(Math.max(...v.map(Math.abs)) / top);
  const ints = v.map((x) => Math.max(-top, Math.min(top, Math.round(x / scale))));
  return { scale, ints, back: ints.map((q) => round2(q * scale)) };
}
/** Visual tokens of a square image cut into square patches. */
export const patchTokens = (image: number, patch: number): number => (image / patch) ** 2;
/** Multiplications of (QKᵀ)V and of Q(KᵀV) for n tokens and head size d. */
export const attentionOrder = (n: number, d: number) => ({ quadratic: 2 * n * n * d, linear: 2 * n * d * d });
/** Accuracy by position of the answer, GPT-3.5-Turbo, 20 documents (arXiv 2307.03172, appendix). */
export const LOST_IN_THE_MIDDLE = [[1, 75.8], [5, 57.2], [10, 53.8], [15, 55.4], [20, 63.2]] as const;
export const CLOSED_BOOK = 56.1;

/** GPT-3 (arXiv 2005.14165, tables 2.1 and D.1): parameters, training tokens, training operations. */
export const GPT3 = { params: 175e9, tokens: 300e9, operations: 3.14e23 } as const;
/** Same training budget split as Chinchilla advises: operations = 6 × params × tokens and about 20 tokens per parameter. */
export function chinchillaSplit(operations: number, tokensPerParam = 20) {
  const params = Math.sqrt(operations / (6 * tokensPerParam));
  return { params, tokens: params * tokensPerParam };
}
/** Tokens each query of DeepSeek Sparse Attention keeps (arXiv 2512.02556). */
export const DSA_KEPT = 2048;
/** Kimi Linear at 1 million tokens, milliseconds per output token: full attention and the 3:1 hybrid (arXiv 2510.26692). */
export const KIMI_LINEAR_MS = { full: 11.48, hybrid: 1.84 } as const;
/** Parameters in billions: all of them, and the ones a token goes through. */
export const ACTIVE_PARAMS = [['Qwen3-Next', 80, 3], ['Kimi K2', 1040, 32], ['DeepSeek-V4-Pro', 1600, 49]] as const;

/** CIFAR-10 labs: percent of test images named correctly in two training runs (seed 0, seed 1). */
export const CIFAR_LAB = {
  accuracy: [['Bản 2020', 64.4, 62.56], ['thêm SwiGLU', 69.39, 68.46], ['thêm RoPE', 68.41, 67.73], ['thêm cổng', 70.06, 69.8], ['thêm chọn lớp trước', 70.55, 69.22]],
  /** Name, both runs, milliseconds for one image of 4096 patches on a 4-core laptop CPU, no GPU. */
  speed: [['Nhìn đầy đủ', [68.41, 67.73], 254.1], ['Chỉ giữ 8 mảnh', [66.97, 67.79], 1390.5], ['3 lớp rẻ, 1 đủ', [67.65, 66.63], 101.4], ['MoE, 4 expert', [65.62, 66.36], 256.6]],
} as const;
export const meanScore = (runs: ReadonlyArray<number>): number => runs.reduce((s, v) => s + v, 0) / runs.length;
/** Qwen2.5-0.5B-Instruct on the first 100 GSM8K test problems. */
export const GSM8K_LAB = [['Trả lời ngay', 2], ['Viết từng bước', 41]] as const;
