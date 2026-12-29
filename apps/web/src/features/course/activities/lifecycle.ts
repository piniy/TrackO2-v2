// BLOOM, arXiv 2211.02001, Table 3: final training run, t CO₂e.
export const stages = [
  { key: "embodied", tonnes: 11.2 },
  { key: "dynamic", tonnes: 24.69 },
  { key: "idle", tonnes: 14.6 },
] as const;
export type Stage = (typeof stages)[number]["key"];

export function counted(chosen: readonly Stage[]) {
  const sum = (keys: readonly Stage[]) => stages.reduce((total, stage) => total + (keys.includes(stage.key) ? stage.tonnes : 0), 0);
  const tonnes = sum(chosen);
  const round = (value: number) => Math.round(value * 10) / 10;
  return { tonnes: round(tonnes), share: round((tonnes / sum(stages.map((stage) => stage.key))) * 100) };
}
