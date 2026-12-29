import { readNumber, within } from "../course/activities/typed-number.ts";

export const phoneWh = 19; // EPA equivalencies calculator, one full phone charge.
export const promptWh = 0.24; // Google 2025, median Gemini Apps text prompt.
export const timesTooBig = phoneWh / promptWh;

export function checkTimes(input: string) {
  const value = readNumber(input);
  if (value === undefined) return "retry";
  if (within(value, timesTooBig)) return "correct";
  if (within(value, phoneWh * promptWh)) return "multiplied";
  if (within(value, phoneWh - promptWh)) return "subtracted";
  return "retry";
}
