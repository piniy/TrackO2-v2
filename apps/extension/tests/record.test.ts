import assert from "node:assert/strict";
import test from "node:test";
import { calculate } from "../../web/src/lib/science/calculator.ts";
import { lengthFor, makeRecord, matchModel, todayTotals } from "../src/record.ts";

test("length follows reply tokens only", () => {
  assert.equal(lengthFor(40), "short");
  assert.equal(lengthFor(547), "short");
  assert.equal(lengthFor(548), "medium");
  assert.equal(lengthFor(1000), "medium");
  assert.equal(lengthFor(1225), "long");
});

test("unknown ChatGPT models are matched to a reference and flagged", () => {
  assert.deepEqual(matchModel("gpt-4o"), { id: "gpt-4o", approximated: false });
  assert.deepEqual(matchModel("gpt-5-5-instant"), { id: "gpt-4o", approximated: true });
  assert.deepEqual(matchModel("gpt-5-5-thinking"), { id: "o3", approximated: true });
  assert.deepEqual(matchModel("gpt-5-t-mini"), { id: "o3-mini", approximated: true });
  assert.deepEqual(matchModel("gpt-5-mini"), { id: "gpt-4o-mini", approximated: true });
  assert.deepEqual(matchModel(null), { id: "gpt-4o", approximated: true });
});

test("a record equals the CarbsCulator V2 result", () => {
  const record = makeRecord({ rawModel: "gpt-4o", tokens: 1000, hiddenReasoning: false, partial: false }, "IDN", 0);
  const expected = calculate({ model: "gpt-4o", length: "medium", count: 1, country: "IDN" });
  assert.equal(record.energy, expected.energy);
  assert.equal(record.carbon, expected.carbon);
});

test("today totals ignore earlier days", () => {
  const now = new Date(2026, 11, 29, 12).getTime();
  const input = { rawModel: "gpt-4o", tokens: 10, hiddenReasoning: false, partial: false };
  const records = [makeRecord(input, "IDN", now), makeRecord(input, "IDN", now - 86_400_000)];
  const totals = todayTotals(records, now);
  assert.equal(totals.count, 1);
  assert.equal(totals.energy, records[0]!.energy);
});

test("Claude and Gemini models are matched within their own provider", () => {
  assert.deepEqual(matchModel("claude-3-7-sonnet-20250219", "claude"), { id: "claude-37-sonnet", approximated: false });
  assert.deepEqual(matchModel("claude-sonnet-4-5-20250929", "claude"), { id: "claude-37-sonnet", approximated: true });
  assert.deepEqual(matchModel("claude-haiku-4-5", "claude"), { id: "claude-35-haiku", approximated: true });
  assert.deepEqual(matchModel("Claude Opus 4.5", "claude"), { id: "claude-4-opus", approximated: true });
  assert.deepEqual(matchModel(null, "claude"), { id: "claude-37-sonnet", approximated: true });
  assert.deepEqual(matchModel("3.5 Flash", "gemini"), { id: "gemini-apps-reference", approximated: true });
  const gemini = makeRecord({ site: "gemini", rawModel: null, tokens: 10, hiddenReasoning: false, partial: false }, "IDN", 0);
  assert.equal(gemini.length, "published");
});
