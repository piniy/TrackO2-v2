import { inferenceTasks } from '../content/education-data.js';

const average = (id) => inferenceTasks.find((task) => task.id === id).energy;
export const imageEnergy = average('image');
export const energy = (requests) => (average('text') * requests) / 1000;
export const crosses = (requests, imageThousands) =>
  energy(requests) > imageEnergy * imageThousands && energy(requests - 1000) <= imageEnergy * imageThousands;
export const headline = (parts) => ['012', '120'].includes(parts.join(''));

export function runPipeline(moves) {
  const expected = ['upload', 'model', 'return'];
  const steps = [],
    marks = new Set();
  for (const action of moves) {
    if (action === 'undo') {
      steps.pop();
      marks.clear();
    } else if (action === expected[steps.length]) steps.push(action);
    else if (steps.length === 3 && ['first', 'failed', 'second'].includes(action)) {
      if (marks.has(action)) marks.delete(action);
      else marks.add(action);
    }
  }
  return {
    steps,
    marks,
    missing: expected[steps.length],
    calls: steps.length >= 2 ? 2 : 1,
    done: steps.length === 3,
    passed:
      steps.length === 3 &&
      moves.at(-1) === 'audit' &&
      marks.has('first') &&
      marks.has('second') &&
      !marks.has('failed'),
  };
}

export const scenes = {
  perched: { tree: true, beak: true },
  sky: { tree: false, beak: false },
  skyBird: { tree: false, beak: true },
  bareTree: { tree: true, beak: false },
};
// Fit one of two candidate rules by training accuracy. Break ties in favour of trees.
export function fitBirds(extra) {
  const samples = [['perched', true], ['sky', false], ...extra];
  const score = (feature) => samples.filter(([key, label]) => scenes[key][feature] === label).length;
  const tree = score('tree'),
    beak = score('beak');
  return { tree, beak, total: samples.length, feature: tree >= beak ? 'tree' : 'beak' };
}

export function predicted(moves) {
  return moves.includes('clue') && moves.includes('wind') && moves.at(-1) === 'pick1';
}

export function trained(moves) {
  return (
    moves.filter((m) => m === 'run' || m === 'train' || m === 'update').join(',') ===
    'train,run,run,run,update,run'
  );
}
