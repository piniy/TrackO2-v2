/** Parts of an invented committee file, in reading order. */
export const parts = ["event", "place", "time", "name", "role", "class", "phone", "code"] as const;
export type Part = (typeof parts)[number];

const needed: Part[] = ["event", "place", "time"];
const personal: Part[] = ["name", "role", "class", "phone", "code"];

/** Can a reader still tell who the volunteer is? Role plus class fits one person. */
export function guess(masked: string[]) {
  if (!masked.includes("name")) return "direct";
  return masked.includes("role") || masked.includes("class") ? "none" : "combination";
}

export function checkRedaction(masked: string[]) {
  if (needed.some((part) => masked.includes(part))) return "needed";
  return personal.every((part) => masked.includes(part)) ? "ok" : "excess";
}
