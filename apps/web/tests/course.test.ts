import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { courses, parts } from "../src/content/courses/index.ts";
import * as machine from "../src/features/course/activities/machine.ts";
import { clues, isDiagnosed, jobs, systems, wrongJob, type Answer } from "../src/features/course/activities/incident.ts";
import { experiments } from "../src/features/course/activities/experiments.ts";
import * as concept from "../src/features/course/activities/concepts.ts";
import { answerJoules, attention, candidateScores, draw, softmax } from "../src/features/course/activities/language-model.ts";
import { readNumber, within } from "../src/features/course/activities/typed-number.ts";
import { parseJournal, sample, summarize } from "../src/features/course/activities/journal-data.ts";
import { checkPrompt, promptCases, type PromptCase } from "../src/features/course/activities/prompt.ts";
import { parsePlan, parseProgress, withCompleted, withPlan, withPosition } from "../src/features/course/progress.ts";
import { afterCore, coreCourse, corePath } from "../src/features/lesson/core-path.ts";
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

test("every lesson has a chapter or its own page, in order, in every language", () => {
  const own = corePath.map(({ id }) => `${coreCourse}/${id}`);
  for (const course of courses) {
    for (const locale of ["id", "en", "zh-CN"]) {
      const file = new URL(`../src/content/courses/${course.id}/${locale}.mdx`, import.meta.url);
      const ids = [...readFileSync(file, "utf8").matchAll(/<Chapter id="([^"]+)"/g)].map((match) => match[1]);
      assert.deepEqual(ids, course.lessons.map((lesson) => lesson.id).filter((id) => !own.includes(`${course.id}/${id}`)), `${course.id} ${locale}`);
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
  for (const pieces of [["0", "1", "2"], ["1", "2", "0"], ["1", "3", "0"]])
    assert.equal(machine.headline(pieces), old.headline(pieces));
});

test("relabelling a scene replaces its earlier label", () => {
  const moves = ["test", "skyBird", "no", "fit", "skyBird", "yes", "fit"];
  assert.deepEqual(machine.classify(moves).added, [["skyBird", true]]);
  assert.equal(machine.classify(moves).active, "beak");
  assert.equal(machine.classify(moves.slice(0, 4)).active, "tree");
});

test("a core lesson has the course's title and leads to its next lesson", () => {
  const { lessons } = courses.find(({ id }) => id === coreCourse)!;
  for (const { id, title } of corePath) {
    const index = lessons.findIndex((lesson) => lesson.id === id);
    const next = lessons[index + 1].id;
    assert.deepEqual(lessons[index].title, title);
    // The prompt lesson is followed by another core lesson, which its page already links to.
    if (id !== "prompt") assert.equal(afterCore[id], next);
  }
});

test("prompt rules match the Vite site for every selection", async () => {
  const old = await import("../../../src/features/prompt-practice.js" as string);
  for (const name of Object.keys(promptCases) as PromptCase[]) {
    const ids = Object.keys(promptCases[name].choices);
    for (let mask = 0; mask < 2 ** ids.length; mask++) {
      const picked = ids.filter((_, index) => mask & (1 << index));
      assert.equal(checkPrompt(name, picked), old.checkPrompt(name, picked), `${name} ${picked}`);
    }
  }
});

test("experiments show the values their lessons ask about", () => {
  const at = (name: keyof typeof experiments, n: number) =>
    Object.fromEntries<number>(experiments[name].bars(n) as [string, number][]);
  assert.equal(at("energy", 90).server, 750);
  assert.equal(at("lifetime", 4).avoided, at("lifetime", 4).production);
  assert.deepEqual([8, 14, 20].map((hour) => at("schedule", hour).emissions), [1050, 600, 1650]);
  assert.deepEqual(at("load", 25), { compute: 40, cooling: 8, other: 8, total: 56 });
  assert.equal(at("load", 75).total, 104);
  assert.equal(at("requests", 5).a, 5 * at("requests", 5).b);
  assert.ok(at("retries", 1).a < at("retries", 1).b && at("retries", 2).a > at("retries", 2).b);
  assert.deepEqual(at("solar", 7), { need: 12, grid: 5, surplus: 0 });
  assert.deepEqual(at("birds", 50), { found: 3, missed: 2, falseAlarms: 1 });
  assert.deepEqual(at("birds", 80), { found: 2, missed: 3, falseAlarms: 0 });
  assert.equal(at("netEnergy", 15).ai, 103);
  for (const [name, { slider, bars, max }] of Object.entries(experiments))
    for (let n = slider.min; n <= slider.max; n += slider.step)
      for (const [, value] of bars(n)) assert.ok(value >= 0 && value <= max + 1e-9, `${name} ${n}`);
});

test("only one diagnosis fits each data center incident", () => {
  const matched = { server: "compute", power: "supply", network: "connect", cooling: "heat" };
  assert.equal(wrongJob({ ...matched, fault: "", evidence: "" }), undefined);
  assert.equal(wrongJob({ ...matched, network: jobs[0], fault: "", evidence: "" }), "network");
  for (const variant of [0, 1]) {
    const accepted = systems.flatMap((fault) =>
      clues.filter((evidence) => isDiagnosed({ ...matched, fault, evidence } as Answer, variant)).map((evidence) => [fault, evidence]),
    );
    assert.deepEqual(accepted, [variant ? ["server", "capacity"] : ["network", "link"]]);
  }
});

test("journal entries and plans from the Vite site are read", () => {
  assert.deepEqual(parseJournal("[[3,1],null,[0,1],[2,5]]").slice(0, 4), [[3, 1], null, null, null]);
  for (const broken of [null, "{", "{}", "3"]) assert.equal(parseJournal(broken).filter(Boolean).length, 0);
  assert.equal(summarize(sample.slice(0, 3))?.average, 3);
  assert.deepEqual(summarize(sample.slice(3)), { average: 1.5, met: 3, total: 4 });
  assert.deepEqual(parsePlan(withPlan('{"completed":["target"]}', ["0", "1"])), ["0", "1"]);
  assert.deepEqual(parsePlan('{"plan":3}'), []);
});

test("the language model scenes compute what the lesson says", () => {
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  for (const temperature of [0.2, 1, 2]) assert.ok(Math.abs(sum(softmax(candidateScores, temperature)) - 1) < 1e-9);
  assert.ok(softmax(candidateScores, 0.2)[0] > 0.95 && softmax(candidateScores, 2)[0] < 0.45);
  assert.deepEqual([0, 0.49, 0.5, 0.99, 1].map((random) => draw([0.5, 0.5], random)), [0, 0, 1, 1, 1]);
  const roles = { subject: 0, verb: 2, object: 3, last: 6 };
  const top = (about: "subject" | "object") => {
    const weights = attention(6, roles, about);
    return weights.indexOf(Math.max(...weights));
  };
  assert.deepEqual([top("subject"), top("object")], [0, 3]);
  assert.equal(attention(2, roles, "subject").length, 3);
  assert.deepEqual([50, 400].map((tokens) => Math.round(answerJoules(tokens))), [80, 682]);
  assert.ok(within((answerJoules(300) * 20) / 3600, 2.83));
  assert.deepEqual(["2,83", " 2.83 ", "10.190", "", "2,8,3", "abc"].map(readNumber), [2.83, 2.83, 10.19, undefined, undefined, undefined]);
});

test("the learning path holds every course once, in catalogue order", () => {
  assert.deepEqual(parts.flatMap((part) => part.courses), courses.map((course) => course.id));
});

test("the Course 01 visuals compute what the lessons say", () => {
  assert.equal(concept.correct({ size: -1, speed: 1, bias: 0 }), 8);
  assert.equal(concept.correct({ size: 1, speed: 1, bias: -8 }), 5);
  const after = (rate: number, steps: number) => Array.from({ length: steps }).reduce<number>((weight) => concept.descend(weight, rate), 0.2);
  assert.ok(Math.abs(after(0.05, 10) - 1.99) < 0.01);
  assert.ok(concept.loss(after(0.14, 3)) > concept.loss(0.2));
  assert.ok(Math.abs(concept.trainingEnergy / concept.useEnergy - 592_570_000) < 1);
  assert.ok(Math.abs(concept.expected(0.75, 3)) < 1e-9 && Math.abs(concept.expected(2 / 3, 2)) < 1e-9);
  assert.deepEqual([0, 1].map((time) => Math.round(concept.signal(time))), [1, 0]);
});

test("the example sentences and words work in every language", () => {
  const target = { id: "ayah membeli sayur segar", en: "Dad bought bread today", "zh-CN": "爸爸 买了 菜 吃" };
  for (const [locale, sentence] of Object.entries(target)) {
    const file = new URL(`../src/features/course/activities/messages/${locale}.json`, import.meta.url);
    const texts = JSON.parse(readFileSync(file, "utf8"));
    const lines = texts.bigram.sentences.split("/").map((line: string) => line.split("|"));
    const words = sentence.split(" ");
    const chance = words.slice(1).reduce((total, word, index) => total * concept.follows(lines, words[index]).find(({ next }) => next === word)!.share, 1);
    assert.ok(Math.abs(chance - 1 / 6) < 1e-9, locale);
    assert.ok(!lines.some((line: string[]) => line.join() === words.join()), locale);
    let pieces: string[][] = texts.merges.words.split("|").map((word: string) => Array.from(word));
    const before = pieces.flat().length;
    for (let round = concept.mergePair(pieces); round; round = concept.mergePair(pieces)) pieces = round.words;
    assert.equal(pieces.map((word) => word.join("")).join("|"), texts.merges.words);
    assert.ok(pieces.flat().length < before / 1.4, `${locale} ${before} ${pieces.flat().length}`);
  }
});
