import { findCountry } from "../../../lib/science/footprint.ts";

/** Illustrative server, 5 kW active and 1 kW idle. */
export function dailyEnergy(hours: number) {
  const active = 5 * hours;
  const idle = 24 - hours;
  return { active, idle, total: active + idle };
}

/** Assume 1 L of water weighs 1 kg and all heat enters the water. */
export function rackHeat(kw: number, litresPerMinute: number) {
  const rise = kw / (4.2 * litresPerMinute / 60);
  const outlet = 20 + rise;
  return { rise, outlet, overLimit: outlet > 35 };
}

// Illustrative site values for the same 2,000 kWh of IT work.
const coolingKwh = { dry: [300, 600], closed: [250, 450], tower: [150, 240] };
export function coolingBalance(kind: keyof typeof coolingKwh, hot: boolean) {
  const intake = kind === "tower" ? (hot ? 5000 : 3000) : 0;
  const returned = kind === "tower" ? (hot ? 1200 : 900) : 0;
  const evaporated = intake - returned;
  return { intake, returned, evaporated, wue: evaporated / 2000, electricity: coolingKwh[kind][Number(hot)] };
}

/** Annual operating emissions in kg CO₂e, with sunk production excluded. */
export function replacement(country: "IDN" | "SWE", saved: number, production: number) {
  const intensity = findCountry(country)!.cif;
  const avoided = saved * intensity / 1000;
  const keep = (years: number) => 6000 * intensity / 1000 * years;
  const replace = (years: number) => production + (6000 - saved) * intensity / 1000 * years;
  return { intensity, avoided, keep, replace, years: production / avoided };
}

export function audioLab(lanes: number) {
  const itWh = 3 * 600 * 20 / 60;
  return { rounds: Math.ceil(24 / lanes), water: itWh / 1000 * 1.9, facilityWh: itWh * 1.4 };
}
