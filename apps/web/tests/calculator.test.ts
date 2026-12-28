import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { energyRounds, outcomeOf, waterRounds } from "../src/features/game/rounds.ts";
import { calculate, countries, lengthsOf, models } from "../src/lib/science/calculator.ts";

const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} ≠ ${expected}`);

test("CarbsCulator gives the same results as the Vite site for every model", async (t) => {
  const original = new URL("../../../src/science/v2/energy-calculation.js", import.meta.url);
  if (!existsSync(original)) return t.skip();
  const old = await import(original.href);
  for (const model of models) {
    for (const length of lengthsOf(model)) {
      const result = calculate({ model: model.id, length, count: 7, country: "IDN" });
      const before = old.calculateEnergy({ modelId: model.id, category: length, requests: 7 });
      near(result.energy, before.totalWh);
      near(result.carbon, old.calculateCountryCarbon(before, "IDN").carbonTotalG);
      assert.equal(result.std, before.stdWh);
    }
  }
});

test("bad input is rejected and every country can be named", () => {
  const input = { model: "gpt-4o", length: "short", count: 1, country: "IDN" } as const;
  for (const count of [0, -1, 1.5, NaN]) assert.throws(() => calculate({ ...input, count }));
  assert.throws(() => calculate({ ...input, model: "gpt-4", length: "long" }));
  assert.equal(new Set(countries.map(({ code }) => code)).size, countries.length);
  const names = new Intl.DisplayNames("en", { type: "region" });
  for (const { code, region } of countries) assert.notEqual(names.of(region), region, code);
});

test("each game round has the answer the studies support", () => {
  assert.deepEqual(energyRounds.map((round) => outcomeOf(round).answer), [1, 0, 0, 1, 0]);
  assert.deepEqual(waterRounds.map((round) => outcomeOf(round).answer), [1, 0, 2, 1, 2]);
  near(outcomeOf(waterRounds[2]).values.reduce((sum, value) => sum + value), 391.84);
});

test("CarbsCulator restores the homepage scenario, including model-specific lengths", async () => {
  const { scenarioFrom } = await import("../src/lib/science/calculator.ts");
  const query = { model: "gpt-4", length: "medium", count: "27", country: "USA" };
  assert.deepEqual(scenarioFrom(query), { ...query, count: 27 });
  for (const invalid of [{ count: "0" }, { model: ["gpt-4"] }, { country: "?" }, { length: "long" }]) {
    assert.equal(scenarioFrom({ ...query, ...invalid }), null);
  }
});
