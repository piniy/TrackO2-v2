import { models } from "../../lib/science/calculator.ts";
import type { Site, Usage } from "./usage.ts";

export const siteNames: Record<Site, string> = { chatgpt: "ChatGPT", claude: "Claude", gemini: "Gemini" };
export const lengths = ["short", "medium", "long"] as const;

export const modelName = (id: string) => models.find((model) => model.id === id)?.name ?? id;

/** Records synced before 0.3.1 have no site: the matched model still tells which app it was. */
export function siteOf({ site, model }: Pick<Usage, "site" | "model">): Site {
  if (site) return site;
  if (model.startsWith("claude")) return "claude";
  return model.startsWith("gemini") ? "gemini" : "chatgpt";
}

export function shownRecords(records: readonly Usage[], now: number, days: number) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));
  return records.filter(({ time }) => time >= start.getTime() && time <= now);
}

/** Replies and energy per key, the biggest energy first. `share` is of the energy. */
export function groupBy<Key extends string>(records: readonly Usage[], keyOf: (record: Usage) => Key) {
  const total = records.reduce((sum, { energy }) => sum + energy, 0);
  const groups = new Map<Key, { key: Key; count: number; energy: number; approximated: number }>();
  for (const record of records) {
    const key = keyOf(record);
    const group = groups.get(key) ?? { key, count: 0, energy: 0, approximated: 0 };
    group.count += 1;
    group.energy += record.energy;
    group.approximated += Number(record.approximated);
    groups.set(key, group);
  }
  return [...groups.values()]
    .map((group) => ({ ...group, share: total > 0 ? group.energy / total : 0 }))
    .sort((a, b) => b.energy - a.energy);
}

/** Reply tokens, over the records that kept a count. */
export function tokensOf(records: readonly Usage[]) {
  const counted = records.flatMap(({ tokens }) => (tokens === undefined ? [] : [tokens]));
  const total = counted.reduce((sum, value) => sum + value, 0);
  return { total, counted: counted.length, mean: counted.length > 0 ? Math.round(total / counted.length) : 0 };
}
