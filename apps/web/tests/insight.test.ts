import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { findCourse } from "../src/content/courses/index.ts";
import { adviceFor, intensity, minReplies, tips } from "../src/features/usage/insight.ts";
import { carbonDistances, equivalents } from "../src/lib/science/compare.ts";

const now = new Date(2026, 11, 29, 20).getTime();
const hour = 3_600_000;
const reply = (hoursAgo: number, changes = {}) => ({
  time: now - hoursAgo * hour, energy: 0.423, carbon: 0.3, approximated: false, hiddenReasoning: false, partial: false,
  model: "gpt-4o", length: "short", ...changes,
});
const five = (changes = {}) => [1, 2, 3, 4, 5].map((hours) => reply(hours, changes));

test("comparisons use the published factors", () => {
  assert.ok(Math.abs(equivalents(77).streamMinutes - 60) < 1e-9);
  const { motorbikeKm, carKm } = carbonDistances(1000);
  assert.ok(Math.abs(motorbikeKm - 8.797) < 0.001);
  assert.ok(Math.abs(carKm - 4.095) < 0.001);
});

test("intensity 1 is one short GPT-4o reply, compared with the period before", () => {
  assert.equal(intensity([], now, 7), null);
  const plain = intensity(five(), now, 7)!;
  assert.ok(Math.abs(plain.index - 1) < 1e-9);
  assert.equal(plain.change, null);
  const { index, change } = intensity([...five({ energy: 0.846 }), reply(24 * 8)], now, 7)!;
  assert.ok(Math.abs(index - 2) < 1e-9 && Math.abs(change! - 1) < 1e-9);
});

test("advice follows the pattern in the records", () => {
  const first = (records: ReturnType<typeof reply>[]) => adviceFor(records, now, 7)?.[0]?.tip;
  assert.equal(adviceFor(five().slice(1), now, 7), null);
  assert.equal(first(five()), "steady");
  assert.deepEqual(adviceFor(five({ length: "long" }), now, 7), [{ tip: "long", value: 1 }]);
  assert.equal(first(five({ model: "o3" })), "reasoning");
  assert.equal(first(five({ partial: true })), "stopped");
  assert.equal(first([0, 1, 2, 3, 4].map((minute) => reply(1 + minute / 60))), "rapid");
  assert.equal(adviceFor(five({ length: "long", model: "o3", partial: true }), now, 7)!.length, 2);
  assert.equal(minReplies, 5);
});

test("every tip opens a real lesson and is written in three languages", () => {
  for (const [tip, { course, lesson }] of Object.entries(tips)) {
    assert.ok(findCourse(course)?.lessons.some(({ id }) => id === lesson), tip);
    for (const locale of ["id", "en", "zh-CN"]) {
      const messages = JSON.parse(readFileSync(new URL(`../src/features/usage/messages/${locale}.json`, import.meta.url), "utf8"));
      assert.ok(messages.tips[tip], `${locale} ${tip}`);
    }
  }
});
