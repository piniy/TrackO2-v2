// The small, real calculations behind the visuals in Course 01.

/** Size and speed of what the camera saw, from 0 to 10. Illustrative. */
export const sightings = [
  { size: 2, speed: 7, bird: true },
  { size: 3, speed: 8, bird: true },
  { size: 4, speed: 6, bird: true },
  { size: 1, speed: 5, bird: true },
  { size: 7, speed: 3, bird: false },
  { size: 8, speed: 5, bird: false },
  { size: 6, speed: 2, bird: false },
  { size: 5, speed: 1, bird: false },
];
export type Weights = { size: number; speed: number; bias: number };
export const score = (at: { size: number; speed: number }, weights: Weights) =>
  weights.size * at.size + weights.speed * at.speed + weights.bias;
export const correct = (weights: Weights) =>
  sightings.filter((item) => score(item, weights) > 0 === item.bird).length;

/** Hours the camera ran and photos it took. Illustrative. */
export const readings = [[1, 2.1], [2, 3.9], [3, 6.2], [4, 7.8]] as const;
const mean = (of: (x: number, y: number) => number) =>
  readings.reduce((total, [x, y]) => total + of(x, y), 0) / readings.length;
export const loss = (weight: number) => mean((x, y) => (weight * x - y) ** 2);
export const gradient = (weight: number) => mean((x, y) => 2 * x * (weight * x - y));
export const descend = (weight: number, rate: number) => weight - rate * gradient(weight);

/** What follows a word in the sentences, with its share. This is a whole bigram model. */
export function follows(sentences: string[][], word: string) {
  const counts = new Map<string, number>();
  for (const words of sentences)
    words.forEach((item, index) => {
      if (item === word && index + 1 < words.length) counts.set(words[index + 1], (counts.get(words[index + 1]) ?? 0) + 1);
    });
  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
  return [...counts].map(([next, count]) => ({ next, share: count / total }));
}

/** Repeatable normal noise, so the server and the browser draw the same picture. */
export function noise(length: number) {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length }, () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random()));
}
/** Share of the original signal left at a point from 0 (picture) to 1 (noise). Cosine schedule. */
export const signal = (time: number) => Math.cos((time * Math.PI) / 2) ** 2;
export const blend = (pixel: number, grain: number, time: number) =>
  Math.sqrt(signal(time)) * pixel + Math.sqrt(1 - signal(time)) * grain;

/** One round of byte pair encoding: joins the most frequent pair, or gives nothing when none repeats. */
export function mergePair(words: string[][]) {
  const counts = new Map<string, number>();
  for (const word of words)
    for (let index = 1; index < word.length; index++) {
      const pair = `${word[index - 1]}\n${word[index]}`;
      counts.set(pair, (counts.get(pair) ?? 0) + 1);
    }
  const [best, count] = [...counts].reduce((top, item) => (item[1] > top[1] ? item : top), ["", 1]);
  if (count < 2) return;
  const [left, right] = best.split("\n");
  const merged = words.map((word) => {
    const next: string[] = [];
    for (const piece of word) {
      // A piece that was just joined cannot match `left` again, because it is longer.
      if (piece === right && next.at(-1) === left) next[next.length - 1] = left + right;
      else next.push(piece);
    }
    return next;
  });
  return { words: merged, pair: left + right, count };
}

/** kWh for BLOOMz-7B. Luccioni et al. 2024, Table 5. */
export const trainingEnergy = 51686 + 7571;
export const useEnergy = 1e-4;
export const parityUses = Math.round(trainingEnergy / useEnergy);
// Keep the logarithmic range, with whole kWh at each stop and an exact match.
export const inferenceStops = [
  ...Array.from({ length: 41 }, (_, i) => Math.round(10 ** (2 + i / 10)) * 10_000),
  parityUses,
].sort((a, b) => a - b);

/** Expected points for answering: 1 when right, minus the penalty when wrong. */
export const expected = (confidence: number, penalty: number) => confidence - (1 - confidence) * penalty;

/** Illustrative batch of 100 questions, one point per correct answer. */
export function examScore(correctCount: number, penalty: number) {
  const wrong = 100 - correctCount;
  const lost = wrong * penalty;
  return { wrong, lost, total: correctCount - lost };
}
