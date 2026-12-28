/** Reads a typed number with either a decimal comma or a decimal point. */
export function readNumber(text: string) {
  const clean = text.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(clean) ? Number(clean) : undefined;
}

/** Allows for rounding along the way. */
export const within = (value: number, target: number) => Math.abs(value - target) <= target * 0.03;
