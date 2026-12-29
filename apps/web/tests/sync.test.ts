import assert from "node:assert/strict";
import test from "node:test";
import { scoped, mergeValue, usageKey, historyOf } from "../src/lib/sync-data.ts";

test("guests keep the old key and two accounts cannot share a cache", () => {
  const key = "tracko2:memahami-ai:v1";
  assert.equal(scoped(null, key), key);
  assert.notEqual(scoped("a", key), scoped("b", key));
  assert.equal(scoped("a", "tracko2:profile:v1:a"), "tracko2:profile:v1:a");
});

test("offline completion preserves other devices' progress and plans", () => {
  const result = mergeValue(
    "tracko2:memahami-ai:v1",
    '{"completed":["a"],"plan":["1"]}',
    '{"completed":["b"],"position":"b"}',
  );
  assert.deepEqual(JSON.parse(result), { completed: ["a", "b"], plan: ["1"], position: "b" });
});

test("merge a deleted note without losing a remote addition", () => {
  assert.equal(mergeValue("tracko2:highlights:v1", '[{"id":"x"},{"id":"y"}]', "[]", '[{"id":"x"}]'), '[{"id":"y"}]');
});

test("usage strips extra data, deduplicates and respects deletion on another device", () => {
  const item = {
    time: 20,
    model: "m",
    length: "short",
    energy: 1,
    carbon: 2,
    approximated: false,
    hiddenReasoning: false,
    partial: false,
    text: "private",
  };
  const local = JSON.stringify({ records: [item, item] });
  const value = mergeValue(usageKey, null, local);
  assert.equal(historyOf(value).records.length, 1);
  assert.ok(!value.includes("private"));
  assert.equal(historyOf(mergeValue(usageKey, '{"cleared":25}', local)).records.length, 0);
});

test("a synced record keeps its source and tokens, and replaces the thinner old copy", () => {
  const thin = { time: 20, model: "m", length: "short", energy: 1, carbon: 2, approximated: false, hiddenReasoning: false, partial: false };
  const full = { ...thin, site: "claude", tokens: 300, rawModel: null };
  const value = mergeValue(usageKey, JSON.stringify({ records: [thin] }), JSON.stringify({ records: [full] }));
  assert.deepEqual(historyOf(value).records, [{ ...thin, site: "claude", tokens: 300 }]);
});
