import assert from 'node:assert/strict';
import test from 'node:test';
import { alibi, DEEPSEEK_V2, groupAdvantage, kvGigabytes, kvPerToken, LLAMA3_8B, loraParams, weightGigabytes } from './researchNumbers.ts';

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
