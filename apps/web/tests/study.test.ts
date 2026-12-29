import assert from "node:assert/strict";
import { test } from "node:test";
import { findQuote, parseNotes, quoteNumber } from "../src/features/course/notes.ts";
import { lastCourseKey, pickContinue, progressKey } from "../src/features/course/progress.ts";

test("a highlight finds the same occurrence again", () => {
  const text = "data and more data";
  assert.equal(quoteNumber(text, "data", 14), 1);
  assert.equal(findQuote(text, "data", 1), 14);
  assert.equal(findQuote(text, "gone", 0), -1);
  assert.deepEqual(parseNotes("{broken"), []);
});

test("continue goes to the last course read", () => {
  const courses = [
    { id: "a", lessons: ["a1", "a2"] },
    { id: "b", lessons: ["b1", "b2"] },
  ];
  const saved: Record<string, string> = {
    [lastCourseKey]: "b",
    [progressKey("b")]: JSON.stringify({ position: "b2", completed: [] }),
  };
  assert.deepEqual(pickContinue(courses, (key) => saved[key] ?? null), { course: "b", lesson: "b2", started: true });
  assert.deepEqual(pickContinue(courses, () => null), { course: "a", lesson: "a1", started: false });
});
