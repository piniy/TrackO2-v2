import assert from "node:assert/strict";
import test from "node:test";
import { badgesFor, finalProject } from "../src/content/badges.ts";
import { courses } from "../src/content/courses/index.ts";
import { countSteps, earnedKey, newlyEarned, withEarned } from "../src/features/badges/badges.ts";
import { progressKey } from "../src/features/course/progress.ts";

const badges = badgesFor("id");

function storage(completed: Record<string, string[]>, earned: string | null = null) {
  const items = new Map<string, string | null>([[earnedKey, earned]]);
  for (const [course, lessons] of Object.entries(completed))
    items.set(progressKey(course), JSON.stringify({ completed: lessons }));
  return (key: string) => items.get(key) ?? null;
}
const all = Object.fromEntries(courses.map((course) => [course.id, course.lessons.map((lesson) => lesson.id)]));

test("a course badge needs every lesson and is announced once", () => {
  const lessons = all["memahami-ai"];
  const almost = storage({ "memahami-ai": lessons.slice(1) });
  assert.deepEqual(newlyEarned(badges, almost), []);
  assert.equal(countSteps(badges, almost)["memahami-ai"], lessons.length - 1);
  assert.deepEqual(newlyEarned(badges, storage({ "memahami-ai": lessons })), ["memahami-ai"]);
  const record = withEarned(null, ["memahami-ai"], "2026-12-28T00:00:00.000Z");
  assert.deepEqual(newlyEarned(badges, storage({ "memahami-ai": lessons }, record)), []);
  assert.equal(withEarned(record, ["memahami-ai"], "later"), record);
});

test("the final medal needs all courses and the project", () => {
  assert.ok(!newlyEarned(badges, storage(all)).includes("ai-auditor"));
  const [course, lesson] = finalProject.split("/");
  assert.equal(newlyEarned(badges, storage({ ...all, [course]: [lesson] })).length, badges.length);
});

test("badges point at real lessons, have unique ids and survive broken storage", () => {
  const real = new Set([finalProject, ...Object.entries(all).flatMap(([id, list]) => list.map((lesson) => `${id}/${lesson}`))]);
  assert.equal(new Set(badges.map(({ id }) => id)).size, 12);
  for (const { id, steps } of badges) for (const entry of steps.flat()) assert.ok(real.has(entry), `${id} ${entry}`);
  for (const broken of ["{", "null", "[]", '{"memahami-ai":3}'])
    assert.deepEqual(newlyEarned(badges, storage({ "memahami-ai": all["memahami-ai"] }, broken)), ["memahami-ai"]);
});
