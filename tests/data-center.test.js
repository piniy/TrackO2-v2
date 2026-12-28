import test from 'node:test';
import assert from 'node:assert/strict';
import { power, assess, award, compareLoad, readyToDiagnose } from '../src/features/data-center.js';
import { renderLab } from '../src/build/data-center.js';

test('facility includes supporting equipment and rejects impossible loads', () => {
  assert.deepEqual([25,50,75].map(n => power(n).total), [56,80,104]);
  assert.throws(() => power(-1));
  assert.throws(() => power(NaN));
});
test('a correct diagnosis alone cannot unlock a badge, retries preserve award date', () => {
  const answer = {server:'compute', power:'supply', network:'connect', cooling:'heat', fault:'network', evidence:'link'};
  assert.equal(assess({...answer, power:''}, 0), 'power');
  assert.equal(assess({...answer, evidence:'capacity'}, 0), 'evidence');
  assert.equal(award(null, {}, 0, 5), null);
  assert.equal(award(null, answer, 0, 5), 5);
  assert.equal(award(5, answer, 0, 6), 5);
  assert.equal(assess(answer, 1), 'fault');
  assert.equal(assess({...answer, fault:'server', evidence:'capacity'}, 1), null);
});
test('three localized lessons with six panels and no automatic external player', () => {
  const html = renderLab();
  assert.equal(html.match(/data-step=/g).length,18);
  assert.doesNotMatch(html, /<iframe/);
  assert.equal(html.match(/data-video-slot/g)?.length, 3);
});
test('load comparison separates computing from cooling relative to 25%', () => {
  assert.deepEqual(compareLoad(75),{compute:40,cooling:8,total:48});
  assert.deepEqual(compareLoad(20),{compute:-4,cooling:-0.8,total:-4.8});
});
test('matching unlocks diagnosis without awarding completion', () => {
  const pairs={server:'compute', power:'supply', network:'connect', cooling:'heat'};
  assert.equal(readyToDiagnose({...pairs, cooling:'connect'}),false);
  assert.equal(readyToDiagnose(pairs),true);
  assert.equal(award(null,pairs,0,123),null);
});
