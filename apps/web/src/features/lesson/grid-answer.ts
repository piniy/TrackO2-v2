import { grid } from "../../lib/science/cases.ts";
import { readNumber, within } from "../course/activities/typed-number.ts";

/** kWh in Singapore that emit as much as 1 kWh in Jakarta. */
export const equalKwh = grid.jakarta / grid.singapore;

export function checkEqualKwh(input: string) {
  const value = readNumber(input);
  if (value === undefined) return "retry";
  if (within(value, equalKwh)) return "correct";
  if (within(value, 1 / equalKwh)) return "inverted";
  if (within(value, grid.jakarta - grid.singapore)) return "difference";
  return "retry";
}
