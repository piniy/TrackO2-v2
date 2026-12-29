// Invented day with a solar dip at midday and an evening peak, g CO₂e/kWh by hour.
export const curve = [600, 590, 580, 580, 590, 600, 580, 520, 430, 340, 260, 210, 200, 200, 220, 290, 400, 540, 670, 700, 690, 660, 640, 620];
export const readyHour = 7;

/** A 1 kW job, so each hour uses 1 kWh. */
export function shiftJob(start: number, hours: number, deadline: number) {
  const emit = (from: number) => curve.slice(from, from + hours).reduce((sum, value) => sum + value, 0);
  const end = start + hours;
  return { grams: emit(start), now: emit(readyHour), end, late: end > deadline };
}
