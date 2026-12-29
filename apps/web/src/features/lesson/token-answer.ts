import { readNumber, within } from "../course/activities/typed-number.ts";

export const assignment = { joulesPerToken: 3.5, tokens: 400 };
const joules = assignment.joulesPerToken * assignment.tokens;
export const answerWh = joules / 3600;

export function checkAnswerWh(input: string) {
  const value = readNumber(input);
  if (value === undefined) return "retry";
  if (within(value, answerWh)) return "correct";
  if (within(value, joules / 1000)) return "kilojoules";
  if (within(value, joules)) return "joules";
  return "retry";
}
