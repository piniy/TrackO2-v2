import test from 'node:test';
import assert from 'node:assert/strict';
import { gridCaseResults, assessGridAnswer } from '../src/content/grid-case.js';

test('one facility kWh uses the published 2024 grid factors for Jakarta and Singapore', () => {
  assert.deepEqual(gridCaseResults(1).map(result => result.grams), [560.55, 366.85]);
  assert.deepEqual(gridCaseResults(2, 2).map(result => result.grams), [1121.1, 733.7]);
});

test('the transfer case changes Jakarta energy and reverses the comparison', () => {
  const [jakarta, singapore] = gridCaseResults(0.5);
  assert.equal(jakarta.energy, 0.5);
  assert.equal(singapore.energy, 1);
  assert.ok(Math.abs(jakarta.grams - 280.275) < 0.000001);
  assert.equal(assessGridAnswer('practice', 'singapore'), true);
  assert.equal(assessGridAnswer('transfer', 'jakarta'), true);
  assert.equal(assessGridAnswer('transfer', 'singapore'), false);
});

test('catalog predictions accept only the three editable choices', async () => {
  const { readPrediction } = await import('../src/content/grid-case.js');
  for (const choice of ['jakarta', 'singapore', 'equal']) assert.equal(readPrediction(choice), choice);
  for (const choice of [null, 'unknown', 'constructor']) assert.equal(readPrediction(choice), null);
});

test('exploration uses the same valid half-step input in both regions', async () => {
  const { exploreGrid } = await import('../src/content/grid-case.js');
  for (const energy of [.5, 1, 1.5, 2]) assert.deepEqual(exploreGrid(energy), gridCaseResults(energy, energy));
  for (const invalid of ['', null, NaN, 0, 1.2, 2.5]) assert.equal(exploreGrid(invalid), null);
});
