/** A logarithmic axis. Both ends are powers of ten. */
export type LogAxis = { from: number; to: number };

export const decades = ({ from, to }: LogAxis) => Math.round(Math.log10(to / from));

/** How far along the axis a value sits, from 0 to 1. */
export function position(value: number, max: number, log?: LogAxis) {
  if (!log) return value / max;
  return Math.max(0, Math.log10(value / log.from) / decades(log));
}
