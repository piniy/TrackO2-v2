import { calculate } from "../../../lib/science/calculator.ts";
import { alternatives, comparisons } from "../../../lib/science/compare.ts";

export const base = { model: "gpt-4o", length: "medium", count: 1, country: "IDN" } as const;

/** How far apart the choices of each factor are, the largest first. */
export function rankFactors(input: Parameters<typeof alternatives>[0]) {
  return comparisons
    .map((by) => {
      const rows = alternatives(input, by);
      const values = rows.map((row) => row.value);
      return { by, rows, ratio: Math.max(...values) / Math.min(...values) };
    })
    .sort((a, b) => b.ratio - a.ratio);
}

export const scenarios = {
  a: { ...base, length: "long", count: 50 },
  b: { ...base, length: "short", count: 100 },
} as const;

const a = calculate(scenarios.a).carbon;
const b = calculate(scenarios.b).carbon;
export const scenarioRatio = a / b;
export const ratioTraps = {
  inverted: b / a,
  perRequest: scenarioRatio * (scenarios.b.count / scenarios.a.count),
};
