import test from 'node:test';
import assert from 'node:assert/strict';
import { foundations } from '../src/content/courses.js';
import { renderCourse } from '../src/build/course-reader.js';
import { runPipeline, energy } from '../src/features/inference-lab.js';
import * as lab from '../src/features/inference-lab.js';

test('both headline orders preserve counts, species claims do not', () => {
  assert.ok(lab.headline(['0', '1', '2']));
  assert.ok(lab.headline(['1', '2', '0']));
  assert.ok(!lab.headline(['1', '3', '0']));
});
test('doubling image requests shifts the first crossing to 124 thousand', () => {
  assert.ok(!lab.crosses(62000, 2));
  assert.ok(lab.crosses(124000, 2));
  assert.ok(!lab.crosses(125000, 2));
});

test('a rejected step never blocks recovery and undo restores the simulated count', () => {
  assert.equal(runPipeline(['model', 'upload']).missing, 'model');
  assert.equal(runPipeline(['upload', 'model', 'undo']).calls, 1);
  assert.equal(runPipeline(['train', 'upload', 'model', 'return']).done, true);
  assert.equal(runPipeline(['upload', 'model', 'return', 'first', 'failed', 'second']).passed, false);
  assert.equal(runPipeline(['upload', 'model', 'return', 'first', 'second', 'audit']).passed, true);
  assert.equal(
    runPipeline(['upload', 'model', 'return', 'first', 'failed', 'second', 'audit']).passed,
    false,
  );
});
test('a competing feature wins only after a useful labelled example', () => {
  assert.equal(lab.fitBirds([]).feature, 'tree');
  assert.equal(lab.fitBirds([['skyBird', false]]).feature, 'tree');
  assert.equal(lab.fitBirds([['skyBird', true]]).feature, 'beak');
  assert.equal(lab.fitBirds([['bareTree', false]]).feature, 'beak');
});
test('completion needs a new prediction and a valid training timeline', () => {
  assert.equal(lab.predicted(['2', 'clue']), false);
  assert.equal(lab.predicted(['2', 'clue', 'wind', 'pick1']), true);
  assert.equal(lab.trained(['train', 'run', 'run', 'run']), false);
  assert.equal(lab.trained(['train', 'run', 'run', 'run', 'update', 'run']), true);
});

test('all three readers replace quizzes with working spaces and keep anchors', () => {
  const html = renderCourse(foundations);
  assert.equal(html.match(/data-example=/g)?.length, 24);
  assert.ok(!html.includes('data-lesson-check'));
});
test('failed uploads consume no extra inference and lost replies are recoverable', () => {
  assert.equal(runPipeline([], 1).calls, 1);
  assert.equal(runPipeline(['upload', 'model'], 1).calls, 2);
  assert.equal(runPipeline(['model', 'upload', 'return'], 1).done, false);
  assert.equal(runPipeline(['upload', 'model', 'return'], 2).calls, 2);
  assert.equal(runPipeline(['upload', 'model', 'return'], 1).done, true);
});
test('benchmark averages scale with workload', () => {
  assert.equal(energy(1000), 0.047);
  assert.ok(energy(61000) < 2.907 && energy(62000) > 2.907);
});
