import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import calculator from '../src/features/energy-calculator.js';
import { calculateEnergy } from '../src/science/v2/energy-calculation.js';

test('energy and carbon playback use accessible LaTeX for every step', () => {
  const model = calculator();
  model.$store = { i18n: { locale: 'en' } };
  model.result = calculateEnergy({ modelId: 'gpt-4o', category: 'short', requests: 100000000 });
  const frames = [...model.stages, ...model.carbonStages];
  assert.equal(frames.length, 8);
  for (const { expression } of frames) {
    assert.match(expression, /\\mathrm/);
    assert.match(katex.renderToString(expression, { strict: 'error' }), /<math/);
  }
  assert.match(model.carbonStages[0].expression, /\\frac/);
});
