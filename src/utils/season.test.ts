import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isChristmasSeason } from './season';

test('Christmas season runs from 1 December to 6 January', () => {
  assert.equal(isChristmasSeason(new Date(2026, 10, 30)), false);
  assert.equal(isChristmasSeason(new Date(2026, 11, 1)), true);
  assert.equal(isChristmasSeason(new Date(2026, 11, 25)), true);
  assert.equal(isChristmasSeason(new Date(2027, 0, 6)), true);
  assert.equal(isChristmasSeason(new Date(2027, 0, 7)), false);
  assert.equal(isChristmasSeason(new Date(2027, 6, 15)), false);
});
