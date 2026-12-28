import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { decades, position } from "../src/features/lab/scale.ts";
import { parseScenario, scenarioQuery } from "../src/features/lab/scenario.ts";
import { estimate, models } from "../src/lib/science/footprint.ts";

const base = { model: "gpt-4o", length: "short", count: 100, country: "IDN" } as const;
const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} ≠ ${expected}`);

test("estimates match Table 4 and the current calculator", () => {
  const result = estimate(base)!;
  near(result.energy.mean, 42.3);
  near(result.energy.low, 33.8);
  near(result.energy.high, 50.8);
  near(result.carbon.mean, (42.3 / 1000) * 705.3);
});

test("the lesson's claims hold in the data", () => {
  for (const length of ["short", "medium", "long"] as const) {
    const full = estimate({ ...base, length, count: 1 })!.energy;
    const mini = estimate({ ...base, model: "gpt-4o-mini", length, count: 1 })!.energy;
    assert.ok(mini.mean > full.mean && mini.low < full.high, length);
  }
  const r1 = (model: string) => estimate({ ...base, model, length: "long", count: 1 })!.energy;
  assert.ok(r1("deepseek-r1-native").low > 10 && r1("deepseek-r1-azure").high < 10);
});

test("missing values stay unknown and bad counts are rejected", () => {
  assert.equal(estimate({ ...base, model: "gpt-4", length: "long" }), null);
  assert.throws(() => estimate({ ...base, count: 0 }));
  assert.ok(models.every((model) => model.std));
});

test("scenarios survive a round trip through the URL, broken links do not", () => {
  const query = new URLSearchParams(scenarioQuery([base, { ...base, model: "o3" }]));
  assert.deepEqual(parseScenario(query.get("a")), base);
  assert.equal(parseScenario(query.get("b"))?.model, "o3");
  for (const bad of [null, "", "gpt-4o", "nope_short_100_IDN", "gpt-4o_huge_100_IDN", "gpt-4o_short_-1_IDN"]) {
    assert.equal(parseScenario(bad), null);
  }
});

test("data files are unchanged copies of the Vite site's", () => {
  for (const file of ["energy-models.json", "country-cif.json"]) {
    const original = new URL(`../../../src/science/v2/${file}`, import.meta.url);
    if (!existsSync(original)) continue;
    const copy = new URL(`../src/lib/science/${file}`, import.meta.url);
    assert.deepEqual(JSON.parse(readFileSync(copy, "utf8")), JSON.parse(readFileSync(original, "utf8")));
  }
});

test("case data matches the Vite site and supports the lessons' answers", async () => {
  const { grid, taskWh, tasks } = await import("../src/lib/science/cases.ts");
  assert.equal(Math.round(taskWh("image") / taskWh("text")), 62);
  near(20 * taskWh("image") + 200 * taskWh("text"), 67.54);
  assert.ok(20 * taskWh("image") + 30 * taskWh("text") > 30, "cutting text alone must not be enough");
  assert.ok(0.6 * grid.jakarta < grid.singapore && 0.7 * grid.jakarta > grid.singapore);
  assert.ok(6.5 * grid.jakarta <= 10 * grid.singapore && 7 * grid.jakarta > 10 * grid.singapore);

  const original = new URL("../../../src/content/education-data.js", import.meta.url);
  if (!existsSync(original)) return;
  const { inferenceTasks } = await import(original.href);
  for (const task of tasks) {
    assert.equal(task.wh, inferenceTasks.find((item: { id: string }) => item.id === task.id).energy, task.id);
  }
});

test("water figures match Li et al. Table 1 and support the lesson's answers", async () => {
  const { requestWater } = await import("../src/lib/science/cases.ts");
  const table = { indonesia: [7.6, 11.992], sweden: [0.36, 27.927], india: [0, 19.704] } as const;
  for (const place of ["indonesia", "sweden", "india"] as const) {
    const { cooling, power, total } = requestWater[place];
    assert.ok(Math.abs(cooling - table[place][0]) < 0.01 && Math.abs(power - table[place][1]) < 0.01, place);
    near(total, cooling + power);
  }
  const { indonesia, sweden, india } = requestWater;
  assert.ok(indonesia.power > indonesia.cooling);
  assert.ok(sweden.cooling < indonesia.cooling && sweden.total > indonesia.total, "adding power plants reverses the order");
  assert.ok(india.cooling === 0 && india.total > indonesia.total);
});

test("the logarithmic axis fits every task and gives equal ratios equal distances", async () => {
  const { tasks } = await import("../src/lib/science/cases.ts");
  const axis = { from: 0.001, to: 10 };
  assert.equal(decades(axis), 4);
  const at = (value: number) => position(value, 0, axis);
  assert.ok(Math.abs(at(0.02) - at(0.002) - 0.25) < 1e-9 && Math.abs(at(2) - at(0.2) - 0.25) < 1e-9);
  for (const { wh } of tasks) assert.ok(at(wh) > 0 && at(wh) < 1);
  assert.equal(position(5, 10), 0.5);
});
