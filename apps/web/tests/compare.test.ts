import assert from "node:assert/strict";
import test from "node:test";
import { calculate, countries, defaultScenario, lengthsOf, models } from "../src/lib/science/calculator.ts";
import { alternatives, comparisons, countStops, energyRange, equivalents, nearestStop } from "../src/lib/science/compare.ts";

test("every comparison changes one choice and keeps the current scenario in it", () => {
  for (const model of models) {
    for (const length of lengthsOf(model)) {
      const input = { ...defaultScenario, model: model.id, length };
      const result = calculate(input);
      for (const by of comparisons) {
        const rows = alternatives(input, by);
        const selected = rows.filter((row) => row.selected);
        assert.equal(selected.length, 1);
        assert.equal(selected[0].value, by === "country" ? result.carbon : result.energy);
        for (const row of rows) assert.deepEqual({ ...row.input, [by]: input[by] }, input);
      }
      const sources = alternatives(input, "model").map((row) => models.find((item) => item.id === row.input.model)!.source);
      assert.deepEqual([...new Set(sources)], [model.source]);
    }
  }
  for (const { code } of countries) {
    assert.ok(alternatives({ ...defaultScenario, country: code }, "country").some((row) => row.selected));
  }
});

test("the slider reaches every allowed size of count", () => {
  assert.equal(countStops.at(-1), 1_000_000);
  assert.equal(countStops[nearestStop(90)], 100);
});

test("everyday equivalents and the range follow the energy", () => {
  const { phoneCharges, lampMinutes } = equivalents(19);
  assert.deepEqual({ phoneCharges, lampMinutes }, { phoneCharges: 1, lampMinutes: 114 });
  const range = energyRange(defaultScenario)!;
  assert.ok(Math.abs(range.low - 3.38) < 1e-9 && Math.abs(range.high - 5.08) < 1e-9);
  assert.equal(energyRange({ model: "gemini-apps-reference", length: "published", count: 1, country: "IDN" }), null);
});
