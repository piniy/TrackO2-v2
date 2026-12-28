import { findCountry, findModel, lengths, type Length, type Scenario } from "../../lib/science/footprint.ts";

export const counts = [1, 5, 10, 50, 100, 500, 1000, 5000, 10000];
export const countryCodes = ["IDN", "SGP", "MYS", "IND", "CHN", "JPN", "AUS", "USA", "DEU", "FRA"];

export const defaultScenario: Scenario = { model: "gpt-4o", length: "short", count: 100, country: "IDN" };

// One scenario per query parameter, for example ?a=gpt-4o_short_100_IDN
export function parseScenario(value: string | null): Scenario | null {
  const [model, length, count, country, ...rest] = value?.split("_") ?? [];
  if (rest.length || !findModel(model) || !findCountry(country)) return null;
  if (!countryCodes.includes(country) || !counts.includes(Number(count))) return null;
  if (!lengths.includes(length as Length)) return null;
  return { model, length: length as Length, count: Number(count), country };
}

export function scenarioQuery(scenarios: Scenario[]) {
  return scenarios
    .map(({ model, length, count, country }, index) => `${"ab"[index]}=${model}_${length}_${count}_${country}`)
    .join("&");
}
