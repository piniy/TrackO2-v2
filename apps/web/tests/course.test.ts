import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { courses } from "../src/content/courses/index.ts";
import * as machine from "../src/features/course/activities/machine.ts";
import { parseProgress, withCompleted, withPosition } from "../src/features/course/progress.ts";
import { legacyPages } from "../src/lib/legacy-redirects.ts";

test("progress saved by the Vite site is read and keeps unknown fields", () => {
  const old = JSON.stringify({ position: "token", completed: ["kenali"], plan: ["a"] });
  assert.deepEqual(parseProgress(old), { position: "token", completed: ["kenali"] });
  assert.deepEqual(JSON.parse(withCompleted(withPosition(old, "contoh"), "contoh")), {
    position: "contoh",
    completed: ["kenali", "contoh"],
    plan: ["a"],
  });
  for (const broken of [null, "", "{", "null", "[]", '{"completed":3}'])
    assert.deepEqual(parseProgress(broken).completed, []);
});

test("ready courses have every lesson, in order, in every language", () => {
  for (const course of courses.filter((item) => item.ready)) {
    for (const locale of ["id", "en", "zh-CN"]) {
      const file = new URL(`../src/content/courses/${course.id}/${locale}.mdx`, import.meta.url);
      const ids = [...readFileSync(file, "utf8").matchAll(/<Chapter id="([^"]+)"/g)].map((match) => match[1]);
      assert.deepEqual(ids, course.lessons.map((lesson) => lesson.id), `${course.id} ${locale}`);
    }
  }
});

test("redirects into courses point at real lessons", () => {
  for (const path of Object.values(legacyPages).filter((item) => item.startsWith("/belajar/"))) {
    const [, , course, lesson] = path.split("/");
    const found = courses.find((item) => item.id === course);
    assert.ok(found, path);
    if (lesson) assert.ok(found.lessons.some((item) => item.id === lesson), path);
  }
});

const oldLab = new URL("../../../src/features/inference-lab.js", import.meta.url);
test("activity rules agree with the Vite site", { skip: !existsSync(oldLab) }, async () => {
  const old = await import(oldLab.href);
  assert.equal(machine.imageEnergy, old.imageEnergy);
  for (let text = 1; text <= 200; text++) {
    assert.ok(Math.abs(machine.textEnergy * text - old.energy(text * 1000)) < 1e-9);
    for (const images of [1, 2, 3])
      assert.equal(machine.crosses(text, images), old.crosses(text * 1000, images), `${text}/${images}`);
  }
  const sequences = (moves: string[], length: number): string[][] =>
    length === 0 ? [[]] : sequences(moves, length - 1).flatMap((past) => [past, ...moves.map((move) => [...past, move])]);
  for (const past of sequences(["upload", "model", "return", "undo", "train"], 5)) {
    for (const marks of [[], ["first", "second"], ["first", "failed", "second"], ["first", "first"]]) {
      const moves = [...past, ...marks, "audit"];
      const mine = machine.runPipeline(moves);
      const theirs = old.runPipeline(moves);
      assert.deepEqual([mine.steps, mine.calls, mine.passed], [theirs.steps, theirs.calls, theirs.passed]);
    }
  }
  for (const extra of [[], [["skyBird", true]], [["skyBird", false]], [["bareTree", false]]] as machine.Example[][])
    assert.deepEqual(machine.fitBirds(extra), old.fitBirds(extra));
  for (const moves of [["2", "clue"], ["2", "clue", "wind", "pick1"], ["2", "clue", "wind", "pick0"]])
    assert.equal(machine.predicted(moves), old.predicted(moves));
  for (const moves of [["train", "run", "run", "run"], ["train", "run", "unneeded", "run", "run", "update", "run"]])
    assert.equal(machine.trained(moves), old.trained(moves));
  for (const pieces of [["0", "1", "2"], ["1", "2", "0"], ["1", "3", "0"]])
    assert.equal(machine.headline(pieces), old.headline(pieces));
});

test("relabelling a scene replaces its earlier label", () => {
  const moves = ["test", "skyBird", "no", "fit", "skyBird", "yes", "fit"];
  assert.deepEqual(machine.classify(moves).added, [["skyBird", true]]);
  assert.equal(machine.classify(moves).active, "beak");
  assert.equal(machine.classify(moves.slice(0, 4)).active, "tree");
});
