import countryData from "./country-cif.json" with { type: "json" };
import energyModels from "./energy-models.json" with { type: "json" };

export const lengths = ["short", "medium", "long"] as const;
export type Length = (typeof lengths)[number];

export const promptTokens: Record<Length, { input: number; output: number }> = {
  short: { input: 100, output: 300 },
  medium: { input: 1000, output: 1000 },
  long: { input: 10000, output: 1500 },
};

type PerLength = Record<Length, number | null>;

// Jegham et al. (2025), Table 4: Wh per request, mean and standard deviation.
// The values already include PUE, so facility overhead must not be added again.
export const models = energyModels
  .filter((model) => model.source === "jegham")
  .map(({ id, provider, name, energy, std }) => ({
    id,
    provider,
    name,
    energy: energy as PerLength,
    std: std as PerLength,
  }));

// Average grid carbon intensity per country, g CO2e/kWh (Ember, 2025).
export const countries = countryData;

export type Scenario = { model: string; length: Length; count: number; country: string };
export type Range = { mean: number; low: number; high: number };

export const findModel = (id: string) => models.find((model) => model.id === id);
export const findCountry = (code: string) => countries.find((country) => country.code === code);

/** Returns null when the study has no value for this model and prompt length. */
export function estimate({ model: id, length, count, country: code }: Scenario) {
  const model = findModel(id);
  const country = findCountry(code);
  if (!model || !country) throw new RangeError(`Unknown model or country: ${id}, ${code}`);
  if (!Number.isSafeInteger(count) || count < 1) throw new RangeError("Count must be a positive integer");

  const mean = model.energy[length];
  const std = model.std[length];
  if (mean === null || std === null) return null;

  // The spread comes from unknowns shared by every request, so it grows with the
  // count instead of averaging out.
  const energy: Range = { mean: mean * count, low: Math.max(0, mean - std) * count, high: (mean + std) * count };
  const toGrams = (wh: number) => (wh / 1000) * country.cif;
  const carbon: Range = { mean: toGrams(energy.mean), low: toGrams(energy.low), high: toGrams(energy.high) };
  return { energy, carbon };
}
