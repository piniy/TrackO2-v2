import { models } from "../../lib/science/calculator.ts";
import type { Usage } from "./usage.ts";

/** Index 1: one short GPT-4o reply, 0.423 Wh in the CarbsCulator V2 data (Jegham et al., 2025). */
export const referenceWh = models.find((model) => model.id === "gpt-4o")!.energy.short!;

const dayStart = (now: number, daysBack: number) => {
  const date = new Date(now);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - daysBack);
  return date.getTime();
};
const between = (records: readonly Usage[], from: number, to: number) => records.filter(({ time }) => time >= from && time < to);
const energyOf = (records: readonly Usage[]) => records.reduce((sum, { energy }) => sum + energy, 0);

/** Energy per reply against the reference, and its change from the equally long period before. */
export function intensity(records: readonly Usage[], now: number, days: number) {
  const start = dayStart(now, days - 1);
  const shown = between(records, start, now + 1);
  if (shown.length === 0) return null;
  const before = between(records, dayStart(now, days * 2 - 1), start);
  const mean = energyOf(shown) / shown.length;
  return { index: mean / referenceWh, change: before.length > 0 ? mean / (energyOf(before) / before.length) - 1 : null };
}

/** The lesson behind each tip. */
export const tips = {
  long: { course: "ai-efisien", lesson: "format" },
  reasoning: { course: "memilih-alat", lesson: "model" },
  rapid: { course: "ai-efisien", lesson: "revisi" },
  stopped: { course: "ai-efisien", lesson: "hasil" },
  steady: { course: "kebiasaan-berkelanjutan", lesson: "target" },
} as const;
export type Tip = keyof typeof tips;

// TraCkO₂ rules of thumb, not published limits. Described in METHODOLOGY.md.
export const minReplies = 5;
const rapidGap = 2 * 60_000;
const limits = { long: 1 / 3, reasoning: 1 / 3, rapid: 1 / 2, stopped: 1 / 5 };
const reasoningModels = /^o\d/;

/** At most two tips, strongest pattern first. Null when there are too few replies to see one. */
export function adviceFor(records: readonly Usage[], now: number, days: number): { tip: Tip; value: number }[] | null {
  const shown = between(records, dayStart(now, days - 1), now + 1).sort((a, b) => a.time - b.time);
  if (shown.length < minReplies) return null;
  const energyShare = (match: (record: Usage) => boolean) => energyOf(shown.filter(match)) / (energyOf(shown) || 1);
  const countShare = (match: (record: Usage, index: number) => boolean) => shown.filter(match).length / shown.length;
  const found = [
    { tip: "long", value: energyShare(({ length }) => length === "long") },
    { tip: "reasoning", value: energyShare(({ model }) => reasoningModels.test(model)) },
    { tip: "rapid", value: countShare(({ time }, index) => index > 0 && time - shown[index - 1].time < rapidGap) },
    { tip: "stopped", value: countShare(({ partial }) => partial) },
  ] as const;
  const strong = found
    .filter(({ tip, value }) => value >= limits[tip])
    .sort((a, b) => b.value / limits[b.tip] - a.value / limits[a.tip])
    .slice(0, 2);
  return strong.length > 0 ? strong : [{ tip: "steady", value: 0 }];
}
