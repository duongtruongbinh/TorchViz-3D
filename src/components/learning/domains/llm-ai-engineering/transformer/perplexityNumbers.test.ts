import assert from 'node:assert/strict';
import test from 'node:test';
import {
  averageLoss, CAPITAL_LOGS, GPT2_VOCAB, perplexity, sentenceProbability, THANKS, THANKS_SHORT, THANKS_SHUFFLED, VIETNAMESE,
} from './perplexityNumbers.ts';

test('perplexity lesson shows the numbers measured with GPT-2 and Qwen2.5-0.5B', () => {
  assert.equal(perplexity(THANKS.logs).toFixed(2), '7.05');
  assert.equal(averageLoss(THANKS.logs).toFixed(2), '1.95');
  assert.equal(perplexity(THANKS_SHORT.logs).toFixed(2), '8.85');
  assert.equal(Math.round(perplexity(THANKS_SHUFFLED.logs)), 8736);
  assert.deepEqual(CAPITAL_LOGS.map((c) => Math.round(perplexity(c.logs))), [111, 126]);
  assert.deepEqual([VIETNAMESE.gpt2, VIETNAMESE.qwen].map((l) => Math.round(perplexity(l))), [275, 6956]);
});

test('perplexity lesson: the product punishes long sentences, the average does not', () => {
  assert.ok(sentenceProbability(THANKS.logs) < sentenceProbability(THANKS_SHORT.logs) / 100);
  assert.ok(perplexity(THANKS.logs) < perplexity(THANKS_SHORT.logs));
  assert.ok(sentenceProbability(VIETNAMESE.qwen) > sentenceProbability(VIETNAMESE.gpt2));
  const uniform = Array.from({ length: 6 }, () => -Math.log(GPT2_VOCAB));
  assert.ok(Math.abs(perplexity(uniform) - GPT2_VOCAB) < 1e-6);
});
