/** Turns scores into probabilities. A higher temperature flattens them. */
export function softmax(scores: number[], temperature = 1) {
  const top = Math.max(...scores);
  const weights = scores.map((score) => Math.exp((score - top) / temperature));
  const sum = weights.reduce((total, weight) => total + weight, 0);
  return weights.map((weight) => weight / sum);
}

/** The index a random number from 0 to 1 lands on. */
export function draw(probabilities: number[], random: number) {
  let left = random;
  const index = probabilities.findIndex((probability) => (left -= probability) < 0);
  return index < 0 ? probabilities.length - 1 : index;
}

export function sampleWord(choices: { next: string; share: number }[], random = Math.random()) {
  const index = draw(choices.map(({ share }) => share), random);
  return choices[index]?.next;
}

/** Where the words that matter sit in the example sentence. The last word is `last`. */
export type Roles = { subject: number; verb: number; object: number; last: number };

/**
 * Illustrative attention of one word over itself and the words before it.
 * Later words are masked, as in GPT-style models.
 */
export function attention(word: number, roles: Roles, about: "subject" | "object") {
  const scores = Array.from({ length: word + 1 }, (_, other) => {
    const near = 0.8 / (word - other + 1);
    const linked =
      (word === roles.last && other === roles[about]) ||
      (word === roles.object && other === roles.verb) ||
      (word === roles.verb && other === roles.subject);
    return near + (linked ? 2.6 : 0);
  });
  return softmax(scores);
}

/** Scores the example model gives its five candidates. */
export const candidateScores = [4.2, 3.4, 2.9, 2.2, 0.6];

/**
 * Net GPU energy in joules, from the line fitted in arXiv 2512.01644, section 4.3.1
 * (one A100, 64 input tokens). It is not meant for very short answers.
 */
export const joulesPerToken = 1.72;
export const answerJoules = (tokens: number) => joulesPerToken * tokens - 6.48;
