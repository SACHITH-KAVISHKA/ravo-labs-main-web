import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeason } from './season';

test('New Year runs from 30 December to 10 January, with no Christmas season', () => {
  assert.equal(getSeason(new Date(2026, 11, 25)), null);
  assert.equal(getSeason(new Date(2026, 11, 29)), null);
  assert.equal(getSeason(new Date(2026, 11, 30)), 'new-year');
  assert.equal(getSeason(new Date(2027, 0, 10)), 'new-year');
  assert.equal(getSeason(new Date(2027, 0, 11)), null);
});

test('Sinhala and Tamil New Year runs from 8 to 18 April', () => {
  assert.equal(getSeason(new Date(2027, 3, 7)), null);
  assert.equal(getSeason(new Date(2027, 3, 8)), 'avurudu');
  assert.equal(getSeason(new Date(2030, 3, 18)), 'avurudu');
  assert.equal(getSeason(new Date(2027, 3, 19)), null);
});

test('Vesak and Deepavali follow the dates listed for each year', () => {
  assert.equal(getSeason(new Date(2027, 4, 20)), 'vesak');
  assert.equal(getSeason(new Date(2028, 4, 20)), null);
  assert.equal(getSeason(new Date(2028, 4, 8)), 'vesak');
  assert.equal(getSeason(new Date(2027, 9, 28)), 'deepavali');
  assert.equal(getSeason(new Date(2027, 6, 15)), null);
});
