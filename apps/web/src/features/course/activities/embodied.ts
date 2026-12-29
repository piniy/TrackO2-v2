// Invented breakdown of one server, kg CO₂e.
export const parts = [
  { key: "chips", kg: 600 },
  { key: "hardware", kg: 350 },
  { key: "transport", kg: 100 },
  { key: "building", kg: 150 },
] as const;
export const total = 1200;

/** Spreads manufacturing over the lifetime, then takes your percentage of one year. */
export function allocate(years: number, percent: number) {
  const perYear = total / years;
  return { perYear, yours: (perYear * percent) / 100 };
}
