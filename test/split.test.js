import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitEvenly } from '../src/split.js';

test('an even bill splits into equal shares', () => {
  assert.deepEqual(splitEvenly(900, 3), [300, 300, 300]);
});

test('leftover cents go to the first shares and the sum is the total', () => {
  const shares = splitEvenly(1000, 3);
  assert.deepEqual(shares, [334, 333, 333]);
  assert.equal(shares.reduce((a, b) => a + b, 0), 1000);
});

test('bad input is refused', () => {
  assert.throws(() => splitEvenly(-1, 2), RangeError);
  assert.throws(() => splitEvenly(10.5, 2), RangeError);
  assert.throws(() => splitEvenly(100, 0), RangeError);
});
