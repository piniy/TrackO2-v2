import type { Range } from "./footprint.ts";

// Luccioni et al. (2024), Table 2: mean Wh per inference on the models tested
// (the paper reports kWh per 1,000, which is the same number).
export const tasks = [
  { id: "image", wh: 2.907 },
  { id: "caption", wh: 0.063 },
  { id: "summary", wh: 0.049 },
  { id: "text", wh: 0.047 },
  { id: "object", wh: 0.038 },
  { id: "image-classification", wh: 0.007 },
  { id: "token", wh: 0.004 },
  { id: "qa", wh: 0.003 },
  { id: "masked", wh: 0.003 },
  { id: "classification", wh: 0.002 },
] as const;
export type TaskId = (typeof tasks)[number]["id"];
export const taskWh = (id: TaskId) => tasks.find((task) => task.id === id)!.wh;

/** Standard deviations from the same table, larger than the mean for images. */
export const taskSpread = { image: 3.31, text: 0.03 };

// Google Cloud region data 2024, average grid intensity in g CO2e/kWh.
export const grid = { jakarta: 560.55, singapore: 366.85 };

export const exact = (value: number): Range => ({ mean: value, low: value, high: value });
export const spread = (mean: number, deviation: number): Range => ({
  mean,
  low: Math.max(0, mean - deviation),
  high: mean + deviation,
});
