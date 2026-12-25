import assert from 'node:assert/strict';
import test from 'node:test';
import * as N from './transformerNumbers.ts';

const close = (actual: N.Matrix, expected: N.Matrix, tol: number, label: string) => {
  assert.equal(actual.length, expected.length, label);
  actual.forEach((row, i) => {
    row.forEach((v, j) => {
      assert.ok(Math.abs(v - expected[i][j]) <= tol + 1e-9, `${label}[${i}][${j}] ${v} vs ${expected[i][j]}`);
    });
  });
};

test('Encoder input matches the values taught in the Positional Encoding and Self-Attention lessons', () => {
  close(N.ENC_PE, [[0, 1, 0, 1], [0.84, 0.54, 0.31, 0.95], [0.91, -0.42, 0.59, 0.81]], 0, 'PE');
  close(N.ENC_X, [[0.2, 0.9, 1.2, 0.6], [1.94, 1.14, -0.99, 1.85], [0.71, -1.32, 1.49, 1.01]], 0, 'X');
});

test('head 1 reproduces the hand computation of the Self-Attention lessons', () => {
  const h = N.ENC_HEADS[0];
  close(h.q, [[2.1, -0.3], [0.15, 0.71], [0.17, 2.33]], 0, 'Q');
  close(h.k, [[1.4, -2.1], [0.95, -0.15], [2.2, -0.17]], 0, 'K');
  close(h.v, [[0.2, 1.2], [1.94, -0.99], [0.71, 1.49]], 0, 'V');
  close(h.attn, [[0.28, 0.1, 0.62], [0.15, 0.4, 0.45], [0.02, 0.46, 0.52]], 0, 'A');
  close(h.z, [[0.69, 1.16], [1.13, 0.45], [1.27, 0.34]], 0, 'Z');
});

test('every displayed attention row adds up to one, and the mask hides the future', () => {
  for (const h of [...N.ENC_HEADS, N.DEC_SELF, ...N.CROSS_HEADS]) {
    for (const row of h.attn) assert.ok(Math.abs(row.reduce((s, v) => s + v, 0) - 1) < 1e-9);
  }
  N.DEC_SELF.attn.forEach((row, i) => {
    row.slice(i + 1).forEach((v) => {
      assert.equal(v, 0);
    });
  });
});

test('residuals chain through the Encoder and the Decoder', () => {
  close(N.ENC_R, N.matadd(N.ENC_X, N.ENC_ZP), 0, 'R');
  close(N.ENC_OUT, N.matadd(N.ENC_R, N.ENC_MLP.out), 0, 'Encoder output');
  close(N.CROSS_R, N.matadd(N.DEC_R, N.CROSS_ZP), 0, "R'");
  close(N.DEC_OUT, N.matadd(N.CROSS_R, N.DEC_MLP.out), 0, "R''");
});

test('masked Decoder run gives the same row as running the prefix alone', () => {
  for (let t = 0; t < 5; t++) {
    const prefix = N.runHead(N.DEC_X.slice(0, t + 1), N.DEC_X.slice(0, t + 1), N.DEC_SELF_W, true);
    assert.deepEqual(prefix.z[t], N.DEC_SELF.z[t]);
  }
});

test('the toy Transformer translates "Je suis étudiant" to "I am a student <EOS>"', () => {
  assert.deepEqual(N.PROBS.map((row) => N.EN_VOCAB[N.argmax(row)]), [...N.DEC_TARGET]);
  for (const row of N.PROBS) assert.ok(Math.abs(row.reduce((s, v) => s + v, 0) - 1) < 1e-9);
});

test('Encoder-Decoder Attention of <EOS> looks at "Je" the most', () => {
  assert.equal(N.argmax(N.CROSS_HEADS[0].attn[0]), 0);
});

test('training numbers follow from the probabilities of the Decoder lessons', () => {
  assert.deepEqual(N.TARGET_P, [0.73, 0.83, 0.96, 0.91, 0.91]);
  assert.deepEqual(N.LOSSES, [0.31, 0.19, 0.04, 0.09, 0.09]);
  assert.equal(N.MEAN_LOSS, 0.14);
  assert.deepEqual(N.smoothLabels(2, 5), [0.02, 0.02, 0.92, 0.02, 0.02]);
  const p = N.withTemperature(N.LOGITS[0], 2);
  for (const keep of [[1, 2], [1, 2, 4]]) assert.ok(Math.abs(N.renormalize(p, keep).reduce((s, v) => s + v, 0) - 1) < 1e-9);
});

test('without the causal mask <EOS> would see the word it has to predict', () => {
  assert.equal(N.DEC_SELF_UNMASKED[0][1], 0.35);
  assert.deepEqual(N.DEC_SELF.attn[0], [1, 0, 0, 0, 0]);
});

test('LayerNorm and RMSNorm end with the promised scale', () => {
  for (const row of N.ENC_R) {
    const { out } = N.layerNormSteps(row);
    assert.ok(Math.abs(out.reduce((s, v) => s + v, 0) / 4) < 0.02);
    assert.ok(Math.abs(out.reduce((s, v) => s + v * v, 0) / 4 - 1) < 0.03);
    assert.ok(Math.abs(N.rmsNormSteps(row).out.reduce((s, v) => s + v * v, 0) / 4 - 1) < 0.03);
  }
});
