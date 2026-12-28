import countryData from "./country-cif.json" with { type: "json" };
import countryRegions from "./country-regions.json" with { type: "json" };
import energyModels from "./energy-models.json" with { type: "json" };

// CarbsCulator V2: every model with published data, not only the ones in the
// lab. Figures already include PUE, so facility overhead must not be added again.
export const lengths = ["short", "medium", "long", "published"] as const;
export type Length = (typeof lengths)[number];
export type Source = "jegham" | "stanford" | "google";

type Values = Partial<Record<Length, number | null>>;
export type Model = { id: string; provider: string; name: string; source: Source; energy: Values; std?: Values };

export const models = energyModels as Model[];
/** `region` is the two-letter code that Intl.DisplayNames needs. */
export const countries = countryData
  // The source table lists ten countries twice, with the same figure.
  .filter(({ code }, index) => countryData.findIndex((item) => item.code === code) === index)
  .map(({ code, cif }) => ({ code, cif, region: (countryRegions as Record<string, string>)[code] }));

export const maxCount = 1_000_000;
export const lengthsOf = (model: Model) => lengths.filter((length) => model.energy[length] != null);
export const isCount = (count: number) => Number.isSafeInteger(count) && count >= 1 && count <= maxCount;

export type Input = { model: string; length: Length; count: number; country: string };

export function calculate({ model: id, length, count, country: code }: Input) {
  const model = models.find((item) => item.id === id);
  const country = countries.find((item) => item.code === code);
  if (!model || !country) throw new RangeError(`Unknown model or country: ${id}, ${code}`);
  if (!isCount(count)) throw new RangeError("Count must be a positive integer");
  const perRequest = model.energy[length];
  if (perRequest == null) throw new RangeError(`No data for ${id}, ${length}`);

  const energy = perRequest * count;
  return { model, country, perRequest, std: model.std?.[length] ?? null, energy, carbon: (energy / 1000) * country.cif };
}

export const defaultScenario: Input = { model: "gpt-4o", length: "short", count: 10, country: "IDN" };

export function scenarioFrom(query: Record<string, string | string[] | undefined>): Input | null {
  const model = models.find((item) => item.id === query.model);
  const country = countries.find((item) => item.code === query.country);
  const count = typeof query.count === "string" ? Number(query.count) : NaN;
  const length = model && lengthsOf(model).find((item) => item === query.length);
  if (!model || !country || !length || !isCount(count)) return null;
  return { model: model.id, country: country.code, count, length };
}
