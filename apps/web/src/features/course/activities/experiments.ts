import { estimate } from "../../../lib/science/footprint.ts";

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
const gridAt = (hour: number) => (hour < 6 ? 500 : hour < 12 ? 350 : hour < 18 ? 200 : 550);
const requestGrams = estimate({ model: "gpt-4o", length: "medium", count: 1, country: "IDN" })!.carbon.mean;
export const clips = 12;

/** Teaching models with invented inputs, except `requests`, which uses CarbsCulator's data. */
export const experiments = {
  energy: {
    slider: { min: 15, max: 120, step: 15, start: 60 },
    unit: "Wh",
    max: 1000,
    bars: (n) => [["server", (500 * n) / 60]],
    formula: (n, format) => `500 W × ${n}/60 h = ${format((500 * n) / 60)} Wh`,
  },
  heat: {
    slider: { min: 0, max: 5, step: 1, start: 2 },
    unit: "kW",
    max: 5,
    bars: (n) => [["in", 4], ["out", n]],
    formula: (n, format) => `4 kW − ${n} kW = ${format(4 - n)} kW`,
    note: (n) => [n < 4 ? "rising" : n > 4 ? "falling" : "balanced"],
  },
  parallel: {
    slider: { min: 1, max: 8, step: 1, start: 4 },
    unit: "",
    max: clips,
    bars: () => [],
    note: (n) => ["rounds", { rounds: Math.ceil(clips / n), clips }],
  },
  lifetime: {
    slider: { min: 1, max: 8, step: 1, start: 2 },
    unit: "kg CO₂e",
    max: 400,
    bars: (n) => [["production", 200], ["avoided", 50 * n]],
    formula: (n, format) => `200 − ${n} × 50 = ${format(200 - 50 * n)} kg CO₂e`,
  },
  load: {
    slider: { min: 0, max: 100, step: 5, start: 25 },
    setting: (n) => `${n}%`,
    unit: "kW",
    max: 128,
    bars: (n) => {
      const compute = 20 + 0.8 * n;
      return [["compute", compute], ["cooling", compute / 5], ["other", 8], ["total", compute * 1.2 + 8]];
    },
  },
  intensity: {
    slider: { min: 100, max: 900, step: 50, start: 400 },
    setting: (n) => `${n} g CO₂e/kWh`,
    unit: "g CO₂e",
    max: 1800,
    bars: (n) => [["emissions", 2 * n]],
    formula: (n, format) => `2 kWh × ${n} g CO₂e/kWh = ${format(2 * n)} g CO₂e`,
  },
  schedule: {
    slider: { min: 0, max: 23, step: 1, start: 8 },
    setting: (n) => `${String(n).padStart(2, "0")}:00`,
    unit: "g CO₂e",
    max: 1650,
    bars: (n) => [["emissions", 3 * gridAt(n)]],
    formula: (n, format) => `3 kWh × ${gridAt(n)} g CO₂e/kWh = ${format(3 * gridAt(n))} g CO₂e`,
  },
  requests: {
    slider: { min: 1, max: 10, step: 1, start: 5 },
    unit: "g CO₂e",
    max: 10 * requestGrams,
    bars: (n) => [["a", n * requestGrams], ["b", requestGrams]],
    formula: (n, format) => `A = ${n} × ${format(requestGrams)} g CO₂e`,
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
