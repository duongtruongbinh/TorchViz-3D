import assert from 'node:assert/strict';
import test from 'node:test';
import { ACTIVE_PARAMS, alibi, attentionOrder, chinchillaSplit, DEEPSEEK_V2, DSA_KEPT, GPT3, groupAdvantage, KIMI_LINEAR_MS, kvGigabytes, kvPerToken, LLAMA3_8B, loraParams, patchTokens, quantize, weightGigabytes } from './researchNumbers.ts';

test('KV cache sizes', () => {
  assert.equal(kvPerToken(DEEPSEEK_V2.heads, DEEPSEEK_V2.headDim), 32768);
  assert.equal((DEEPSEEK_V2.latent + DEEPSEEK_V2.ropeKey) / kvPerToken(1, DEEPSEEK_V2.headDim), 2.25); // "GQA with 2.25 groups"
  assert.equal(kvGigabytes({ ...LLAMA3_8B, tokens: 8192, bytes: 2 }).toFixed(2), '1.07');
});

test('GRPO advantages are centred on the group', () => {
  assert.deepEqual(groupAdvantage([1, 0, 0, 1]), { mean: 0.5, std: 0.5, advantage: [1, -1, -1, 1] });
  const { advantage } = groupAdvantage([1, 0, 0, 0]);
  assert.ok(Math.abs(advantage.reduce((s, v) => s + v, 0)) < 0.05);
});

test('LoRA, quantization and ALiBi examples', () => {
  assert.deepEqual(loraParams(4096, 16), { full: 16777216, lora: 131072 });
  assert.deepEqual([16, 8, 4].map((b) => weightGigabytes(65e9, b)), [130, 65, 32.5]);
  assert.equal(alibi(4, 1), -1.5);
});

test('4-bit quantization stays close to the original numbers', () => {
  const v = [0.65, 0.85, 1.34, -0.78];
  const q = quantize(v, 4);
  assert.deepEqual(q, { scale: 0.19, ints: [3, 4, 7, -4], back: [0.57, 0.76, 1.33, -0.76] });
  for (let i = 0; i < 4; i++) assert.ok(Math.abs(q.back[i] - v[i]) <= q.scale / 2 + 0.01);
});

test('visual tokens and the order of multiplication', () => {
  assert.deepEqual([patchTokens(224, 16), patchTokens(336, 14)], [196, 576]);
  assert.deepEqual(attentionOrder(1000, 64), { quadratic: 128000000, linear: 8192000 });
});

test('GPT-3 remade with the same training budget', () => {
  assert.ok(Math.abs((6 * GPT3.params * GPT3.tokens) / GPT3.operations - 1) < 0.01);
  const { params, tokens } = chinchillaSplit(GPT3.operations);
  assert.equal((params / 1e9).toFixed(0), '51');
  assert.equal((tokens / 1e9).toFixed(0), '1023');
});

test('the shares and ratios quoted for the faster branch', () => {
  assert.equal(((100 * DSA_KEPT) / 128000).toFixed(1), '1.6');
  assert.equal((KIMI_LINEAR_MS.full / KIMI_LINEAR_MS.hybrid).toFixed(1), '6.2');
  assert.deepEqual(ACTIVE_PARAMS.map(([, all, active]) => ((100 * active) / all).toFixed(1)), ['3.8', '3.1', '3.1']);
});
