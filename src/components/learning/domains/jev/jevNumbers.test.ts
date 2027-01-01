import assert from 'node:assert/strict';
import test from 'node:test';
import { EASY_TEAM, expectedLevel, SEVERITY, TICKET } from './jevNumbers.ts';

test('the probabilities of one Choice add up to 1', () => {
  for (const answers of [...Object.values(TICKET), EASY_TEAM]) {
    assert.equal(answers.reduce((sum, [, p]) => sum + p, 0).toFixed(2), '1.00');
  }
});

test('the Score on the slide follows from its level probabilities', () => {
  assert.equal(expectedLevel(SEVERITY.levels).toFixed(2), String(SEVERITY.score));
});
