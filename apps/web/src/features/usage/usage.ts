// Shared with apps/extension: keep this file free of imports.

/** Messages between the dashboard page and the extension. */
export const usageMessages = {
  request: "tracko2:usage-request",
  data: "tracko2:usage",
  clear: "tracko2:usage-clear",
  /** Page to extension: the signed-in user id, or null. */
  account: "tracko2:account",
  accountRequest: "tracko2:account-request",
} as const;

export type Usage = {
  time: number;
  energy: number;
  carbon: number;
  approximated: boolean;
  hiddenReasoning: boolean;
  partial: boolean;
  /** CarbsCulator V2 model id and reply length. */
  model: string;
  length: string;
};

const isAmount = (value: unknown) => typeof value === "number" && Number.isFinite(value) && value >= 0;

/** Page messages are untrusted: keep only well-formed records. */
export function parseRecords(value: unknown): Usage[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Usage =>
      typeof item === "object" &&
      item !== null &&
      isAmount(item.time) &&
      isAmount(item.energy) &&
      isAmount(item.carbon) &&
      [item.model, item.length].every((name) => typeof name === "string") &&
      [item.approximated, item.hiddenReasoning, item.partial].every((flag) => typeof flag === "boolean"),
  );
}

/** Energy per hour for one day, else per calendar day. Empty slots stay, so gaps are visible. */
export function energySeries(records: readonly Usage[], now: number, days: number) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (days > 1) start.setDate(start.getDate() - (days - 1));
  const at = (index: number) => {
    const slot = new Date(start);
    if (days > 1) slot.setDate(slot.getDate() + index);
    else slot.setHours(index);
    return slot.getTime();
  };
  return Array.from({ length: days > 1 ? days : 24 }, (_, index) => {
    const [from, to] = [at(index), at(index + 1)];
    return {
      time: from,
      energy: records.reduce((sum, { time, energy }) => (time >= from && time < to && time <= now ? sum + energy : sum), 0),
    };
  });
}

type Totalled = Omit<Usage, "model" | "length">;

/** Totals of the last `days` calendar days, today included. */
export function totalsFor(records: readonly Totalled[], now: number, days: number) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));
  const shown = records.filter((record) => record.time >= start.getTime() && record.time <= now);
  const sum = (pick: (record: Totalled) => number) => shown.reduce((total, record) => total + pick(record), 0);
  return {
    count: shown.length,
    energy: sum((record) => record.energy),
    carbon: sum((record) => record.carbon),
    approximated: sum((record) => Number(record.approximated)),
    lowerBound: sum((record) => Number(record.hiddenReasoning)),
    partial: sum((record) => Number(record.partial)),
  };
}
