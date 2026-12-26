import assert from 'node:assert/strict';
import test from 'node:test';
import { applyBpe, BASE_PARAMS, BPE_STEPS, countPairs, splitChars, thousands, utf8, wordPieceScores } from './tokenization.ts';

test('BPE merges the four most frequent pairs and splits an unseen word', () => {
  assert.deepEqual(BPE_STEPS.slice(1).map((s) => [s.merged!.a + s.merged!.b, s.merged!.count]), [['es', 9], ['est', 9], ['lo', 7], ['low', 7]]);
  assert.deepEqual(applyBpe('lowest').at(-1), ['low', 'est']);
  assert.equal(countPairs(splitChars())[0].count, 9);
});

test('WordPiece prefers a pair whose parts rarely appear apart', () => {
  const [best] = wordPieceScores();
  assert.deepEqual([best.a, best.b, best.count, best.ca, best.cb], ['i', 'd', 3, 3, 3]);
});

test('parameter count of the 2017 base model', () => {
  assert.deepEqual([BASE_PARAMS.embedding, BASE_PARAMS.encoder, BASE_PARAMS.decoder, BASE_PARAMS.total], [18944000, 18874368, 25165824, 62984192]);
});

test('formatting helpers', () => {
  assert.equal(thousands(128256), '128\u00A0256');
  assert.deepEqual(utf8('ọ'), ['E1', 'BB', '8D']);
});
