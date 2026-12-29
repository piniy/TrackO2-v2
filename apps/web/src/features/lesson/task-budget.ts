import { taskWh } from "../../lib/science/cases.ts";
import { readNumber } from "../course/activities/typed-number.ts";

export function taskBudget(images: number, texts: number) {
  const image = images * taskWh("image");
  const text = texts * taskWh("text");
  return { image, text, total: Math.round((image + text) * 1000) / 1000 };
}

export const assignment = { images: 40, texts: 500 };

export function checkBudget(input: string) {
  const value = readNumber(input);
  if (value === undefined) return "retry";
  const { image, text, total } = taskBudget(assignment.images, assignment.texts);
  const matches = (wh: number) => value === wh || value === Math.round(wh * 10) / 10;
  if (matches(total)) return "correct";
  if (matches(image)) return "onlyImage";
  if (matches(text)) return "onlyText";
  return "retry";
}
