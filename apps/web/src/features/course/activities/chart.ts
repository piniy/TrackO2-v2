/** Shared look of the charts on a dark stage. */
export const axis = {
  stroke: "var(--night-muted)",
  tick: { fill: "var(--night-muted)", fontSize: 12 },
  type: "number",
} as const;

export const tip = {
  contentStyle: { background: "var(--card)", borderRadius: "var(--radius-lg)", color: "var(--foreground)" },
  isAnimationActive: false,
} as const;

export const margin = { top: 10, right: 12, bottom: 0, left: -16 };
