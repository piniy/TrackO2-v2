/** Reads a typed number with either a decimal comma or a decimal point. */
export function readNumber(text: string) {
  const clean = text.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(clean) ? Number(clean) : undefined;
}

/** Allows for rounding along the way. */
export const within = (value: number, target: number, relativeTolerance = 0.03) =>
  Math.abs(value - target) <= target * relativeTolerance;
