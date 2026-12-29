import assert from "node:assert/strict";
import test from "node:test";
import { energySeries, parseRecords, totalsFor } from "../src/features/usage/usage.ts";

const record = { time: 0, energy: 2, carbon: 1, approximated: true, hiddenReasoning: false, partial: false, model: "gpt-4o", length: "short" };
const now = new Date(2026, 11, 29, 12).getTime();
const daysAgo = (days: number) => ({ ...record, time: new Date(2026, 11, 29 - days, 1).getTime() });

test("periods count calendar days including today", () => {
  const records = [0, 6, 7, 29, 30].map(daysAgo);
  assert.equal(totalsFor(records, now, 1).count, 1);
  assert.equal(totalsFor(records, now, 7).count, 2);
  assert.deepEqual(totalsFor(records, now, 30), { count: 4, energy: 8, carbon: 4, approximated: 4, lowerBound: 0, partial: 0 });
});

test("broken records from the page channel are dropped", () => {
  assert.deepEqual(parseRecords([record, null, 3, { ...record, energy: "2" }, { ...record, carbon: -1 }]), [record]);
  assert.deepEqual(parseRecords("x"), []);
});

test("the chart adds up to the period total, by day or by hour", () => {
  const records = [0, 0, 6, 7].map(daysAgo);
  assert.deepEqual(energySeries(records, now, 7).map(({ energy }) => energy), [2, 0, 0, 0, 0, 0, 4]);
  const today = energySeries(records, now, 1);
  assert.equal(today.length, 24);
  assert.equal(today[1].energy, 4);
});
