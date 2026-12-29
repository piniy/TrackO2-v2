import { calculate, countries, lengthsOf, models, type Input } from "./calculator.ts";

/**
 * Wh to charge one smartphone: 0.019 kWh in the EPA equivalencies calculator.
 * https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references
 */
export const phoneChargeWh = 19;
export const lampWatts = 10;
/** Wh per hour of streamed video, device and network included: 0.077 kWh for Netflix in 2019 (IEA, 2020). */
export const streamWhPerHour = 77;
/** g CO₂e per km. Motorbike: UK average, 2025 factors. Car: US average, 3.93 × 10⁻⁴ t per mile. Fuel burned while riding only. */
export const motorbikeGramsPerKm = 113.67;
export const carGramsPerKm = 393 / 1.609344;

export const equivalentSources = {
  defra: "https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2025",
  epaCar: "https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references",
  iea: "https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines",
  epaPhone: "https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references",
} as const;

export const equivalents = (energy: number) => ({
  phoneCharges: energy / phoneChargeWh,
  lampMinutes: (energy / lampWatts) * 60,
  streamMinutes: (energy / streamWhPerHour) * 60,
});

/** Kilometres that emit the same amount, from grams of CO₂e. */
export const carbonDistances = (carbon: number) => ({
  motorbikeKm: carbon / motorbikeGramsPerKm,
  carKm: carbon / carGramsPerKm,
});

/** 1, 2, 5, 10, 20 … 1,000,000. The stops of the request slider. */
export const countStops = Array.from({ length: 19 }, (_, index) => [1, 2, 5][index % 3] * 10 ** Math.floor(index / 3));

export function nearestStop(count: number) {
  const distance = (stop: number) => Math.abs(Math.log(stop / count));
  return countStops.reduce((best, stop, index) => (distance(stop) < distance(countStops[best]) ? index : best), 0);
}

/** The spread is shared by every request, so it grows with the count. */
export function energyRange(input: Input) {
  const { energy, std } = calculate(input);
  if (std === null) return null;
  return { low: Math.max(0, energy - std * input.count), high: energy + std * input.count };
}

export const comparisons = ["length", "model", "country"] as const;
export type Comparison = (typeof comparisons)[number];
export type Alternative = { input: Input; value: number; selected: boolean };

const referenceCountries = ["SWE", "USA", "CHN", "IDN"];

/** The same scenario with one choice changed. Energy in Wh, or emissions in g for countries. */
export function alternatives(input: Input, by: Comparison): Alternative[] {
  const toRow = (next: Input): Alternative => {
    const result = calculate(next);
    return { input: next, value: by === "country" ? result.carbon : result.energy, selected: next[by] === input[by] };
  };
  const ascending = (rows: Alternative[]) => rows.sort((a, b) => a.value - b.value);
  const current = models.find((model) => model.id === input.model)!;

  if (by === "length") return lengthsOf(current).map((length) => toRow({ ...input, length }));
  if (by === "country") {
    const codes = new Set([...referenceCountries, input.country]);
    return ascending(countries.filter(({ code }) => codes.has(code)).map(({ code }) => toRow({ ...input, country: code })));
  }
  // Studies measure differently, so only models from the same study are compared.
  const pool = ascending(
    models
      .filter((model) => model.source === current.source && model.energy[input.length] != null)
      .map((model) => toRow({ ...input, model: model.id })),
  );
  const last = pool.length - 1;
  const kept = new Set([0, Math.round(last / 3), Math.round((last * 2) / 3), last]);
  return pool.filter((row, index) => kept.has(index) || row.selected);
}
