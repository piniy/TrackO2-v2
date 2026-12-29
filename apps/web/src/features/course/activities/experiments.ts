
type Format = (value: number) => string;
type Note = [key: string, values?: Record<string, number>];
export type ExperimentModel = {
  slider: { min: number; max: number; step: number; start: number };
  /** Shown next to the slider's label. */
  setting?: (n: number) => string;
  unit: string;
  /** Full width of the bars, fixed so that moving the slider never rescales them. */
  max: number;
  bars: (n: number) => [key: string, value: number][];
  formula?: (n: number, format: Format) => string;
  note?: (n: number) => Note;
};

const count = (scores: number[], threshold: number) => scores.filter((score) => score >= threshold).length;
const birdPhotos = [95, 85, 60, 40, 20];
const emptyPhotos = [75, 45, 30, 15, 5];

/** Teaching models with invented inputs. */
export const experiments = {
  energy: {
    slider: { min: 15, max: 120, step: 15, start: 60 },
    unit: "Wh",
    max: 1000,
    bars: (n) => [["server", (500 * n) / 60]],
    formula: (n, format) => `500 W × ${n}/60 h = ${format((500 * n) / 60)} Wh`,
  },
  retries: {
    slider: { min: 0, max: 5, step: 1, start: 1 },
    unit: "Wh",
    max: 420,
    bars: (n) => [["a", 120 + 60 * n], ["b", 210]],
    formula: (n, format) => `A = 120 + ${n} × 60 = ${format(120 + 60 * n)} Wh`,
  },
  solar: {
    slider: { min: 0, max: 16, step: 1, start: 8 },
    setting: (n) => `${n} kWh`,
    unit: "kWh",
    max: 16,
    bars: (n) => [["need", 12], ["grid", Math.max(0, 12 - n)], ["surplus", Math.max(0, n - 12)]],
  },
  birds: {
    slider: { min: 0, max: 100, step: 10, start: 50 },
    unit: "/ 5",
    max: 5,
    bars: (n) => [
      ["found", count(birdPhotos, n)],
      ["missed", 5 - count(birdPhotos, n)],
      ["falseAlarms", count(emptyPhotos, n)],
    ],
  },
  netEnergy: {
    slider: { min: 0, max: 20, step: 1, start: 4 },
    setting: (n) => `${n} kWh`,
    unit: "kWh",
    max: 108,
    bars: (n) => [["timer", 100], ["ai", 88 + n]],
    formula: (n, format) => `100 − (88 + ${n}) = ${format(12 - n)} kWh`,
    note: (n) => [n < 12 ? "saves" : n > 12 ? "adds" : "same"],
  },
} satisfies Record<string, ExperimentModel>;

export type ExperimentName = keyof typeof experiments;
