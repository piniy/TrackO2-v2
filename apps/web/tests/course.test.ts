import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { courses, parts } from "../src/content/courses/index.ts";
import * as machine from "../src/features/course/activities/machine.ts";
import { promptJourney, responseSeconds } from "../src/features/course/activities/journey.ts";
import { facilityEnergy } from "../src/features/course/activities/pue.ts";
import { matrixRound, speedup } from "../src/features/course/activities/processor.ts";
import { audioLab, coolingBalance, dailyEnergy, rackHeat, replacement } from "../src/features/course/activities/infrastructure.ts";
import { clues, isDiagnosed, jobs, systems, wrongJob, type Answer } from "../src/features/course/activities/incident.ts";
import { experiments } from "../src/features/course/activities/experiments.ts";
import * as concept from "../src/features/course/activities/concepts.ts";
import { answerJoules, attention, candidateScores, draw, sampleWord, softmax } from "../src/features/course/activities/language-model.ts";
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

test("infrastructure: daya includes all idle hours", () => {
  assert.equal(dailyEnergy(0).total, 24);
  assert.deepEqual(dailyEnergy(2), { active: 10, idle: 22, total: 32 });
  assert.equal(dailyEnergy(24).total, 120);
});

test("infrastructure: panas converts litres per minute before computing the temperature rise", () => {
  assert.equal(rackHeat(42, 60).outlet, 30);
  assert.equal(rackHeat(42, 30).overLimit, true);
  assert.equal(rackHeat(63, 60).overLimit, false);
});

test("infrastructure: pendingin counts consumption and balances the water flows", () => {
  for (const kind of ["dry", "closed", "tower"] as const) {
    for (const hot of [false, true]) {
      const water = coolingBalance(kind, hot);
      assert.equal(water.intake, water.returned + water.evaporated);
      assert.equal(water.wue, water.evaporated / 2000);
    }
  }
  assert.equal(coolingBalance("tower", true).wue, 1.9);
  assert.equal(coolingBalance("closed", true).intake, 0);
});

test("infrastructure: perangkat changes the crossing with avoided annual emissions", () => {
  const id = replacement("IDN", 3000, 1500);
  const se = replacement("SWE", 3000, 1500);
  assert.equal(id.years.toFixed(2), "0.71");
  assert.equal(se.years.toFixed(1), "14.0");
  assert.ok(Math.abs(se.keep(se.years) - se.replace(se.years)) < 1e-8);
  assert.ok(Math.abs(replacement("SWE", 1000, 3000).years - se.years * 6) < 1e-8);
});

test("infrastructure: tantangan separates IT water use from facility electricity", () => {
  assert.equal(audioLab(5).rounds, 5);
  assert.equal(audioLab(6).rounds, 4);
  assert.equal(audioLab(7).rounds, 4);
  assert.equal(audioLab(6).water, 1.14);
  assert.equal(audioLab(6).facilityWh, 840);
});

test("prosesor covers every matrix cell and keeps serial work in the speedup", () => {
  assert.deepEqual(matrixRound(1, 1).values, [5]);
  assert.deepEqual(matrixRound(8, 2).values, [8, 10, 12, 14, 16, 18, 20, 22]);
  assert.deepEqual(matrixRound(6, 11), { start: 60, rounds: 11, values: [34, 36, 38, 40] });
  assert.equal(speedup(0.8, 1), 1);
  assert.equal(speedup(0.8, 4).toFixed(2), "2.50");
  assert.ok(speedup(0.8, 64) < 5);
  const answer = Number(speedup(0.9, 8).toFixed(2));
  assert.equal(answer, 4.71);
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/infrastruktur-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="prosesor">')[1].split("</Chapter>")[0];
    assert.equal(Number(chapter.match(/answer=\{([\d.]+)\}/)?.[1]), answer);
  }
});

test("pusat-data keeps IT demand fixed and compares facility energy over the same period", () => {
  assert.deepEqual(facilityEnergy(600, 1), { total: 600, overhead: 0 });
  assert.deepEqual(facilityEnergy(600, 2), { total: 1200, overhead: 600 });
  assert.deepEqual(facilityEnergy(600, 1.09), { total: 654, overhead: 54 });
  const delta = facilityEnergy(600, 1.5).total - facilityEnergy(600, 1.09).total;
  assert.equal(delta, 246);
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/infrastruktur-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="pusat-data">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<PueFlow\s*\/>/);
    assert.equal(Number(chapter.match(/answer=\{([\d.]+)\}/)?.[1]), delta);
  }
});

test("perjalanan separates queue time, first token and the remaining tokens", () => {
  assert.deepEqual(promptJourney(4, 4).times, [0, 30, 40, 40, 340, 4340]);
  const busy = promptJourney(5, 4);
  assert.deepEqual(busy.times, [0, 30, 40, 340, 640, 4640]);
  assert.equal(busy.occupied, 1);
  assert.equal(promptJourney(5, 8).occupied, 5);
  assert.equal(promptJourney(5, 8).wait, 0);
  const seconds = responseSeconds(40, 100, 300, 200, 50);
  assert.equal(seconds, 4.44);
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/infrastruktur-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="perjalanan">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Journey\s*\/>/);
    assert.equal(Number(chapter.match(/answer=\{([\d.]+)\}/)?.[1]), seconds);
  }
});

test("tantangan compares two delivery options and estimates class energy in Wh", () => {
  const run = machine.runPipeline(["upload", "model", "return", "first", "second", "audit"]);
  assert.ok(run.passed);
  assert.equal(machine.deliveryCalls(run.calls, "resend"), 2);
  assert.equal(machine.deliveryCalls(run.calls, "redo"), 3);
  const wh = answerJoules(200 * 1.55) * 30 / 3600;
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/memahami-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="tantangan">')[1].split("</Chapter>")[0];
    assert.equal(Number(chapter.match(/answer=\{([\d.]+)\}/)?.[1]), Number(wh.toFixed(2)));
  }
});

test("kesalahan distinguishes a tie from a lower score and teaches the two-point threshold", () => {
  assert.deepEqual(concept.examScore(75, 3), { wrong: 25, lost: 75, total: 0 });
  assert.equal(concept.examScore(0, 0).total, 0);
  assert.equal(concept.examScore(70, 3).total, -20);
  assert.equal(concept.examScore(80, 3).total, 20);
  assert.equal(concept.examScore(30, 0).total, 30);
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/memahami-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="kesalahan">')[1].split("</Chapter>")[0];
    const answer = Number(chapter.match(/answer=\{([\d.]+)\}/)?.[1]);
    assert.ok(Math.abs(concept.expected(answer / 100, 2)) < 0.0002);
  }
});

test("inferensi lets learners reach energy parity and convert daily use to days", () => {
  const stops = concept.inferenceStops;
  const index = stops.indexOf(592_570_000);
  assert.ok(index > 0 && index < stops.length - 1);
  assert.ok(stops.every((n, i) => i === 0 || n > stops[i - 1]));
  assert.equal(stops[index] * concept.useEnergy, concept.trainingEnergy);
  const days = (10505 + 543) / (0.000054 * 2_000_000);
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/memahami-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="inferensi">')[1].split("</Chapter>")[0];
    assert.equal(Number(chapter.match(/answer=\{([\d.]+)\}/)?.[1]), Number(days.toFixed(1)));
  }
});

test("the token lesson requires whole pages without changing rounding for other exercises", () => {
  const pages = Math.floor(8000 / (500 * 1.55));
  assert.ok(within(10.2, pages));
  assert.ok(!within(10.2, pages, 0));
  assert.ok(!within(9.9, pages, 0));
  assert.ok(within(10, pages, 0));
  for (const locale of ["id", "en", "zh-CN"]) {
    const course = readFileSync(new URL(`../src/content/courses/memahami-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="token">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Merges\s*\/>/);
    assert.match(chapter, /relativeTolerance=\{0\}/);
    assert.equal(Number(chapter.match(/answer=\{(\d+)\}/)?.[1]), pages);
  }
});

test("bigram sampling respects unequal shares and stops at the last word", () => {
  const lines = [["buys", "fish"], ["buys", "bread"], ["buys", "fish"]];
  const choices = concept.follows(lines, "buys");
  assert.equal(sampleWord(choices, 0.65), "fish");
  assert.equal(sampleWord(choices, 2 / 3), "bread");
  assert.equal(sampleWord(concept.follows(lines, "bread"), 0), undefined);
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
    const course = readFileSync(new URL(`../src/content/courses/memahami-ai/${locale}.mdx`, import.meta.url), "utf8");
    const chapter = course.split('<Chapter id="generatif">')[1].split("</Chapter>")[0];
    assert.equal(Number(chapter.match(/<Solve\b[^]*?answer=\{([\d.]+)\}/)?.[1]), Number((chance * 100).toFixed(2)), locale);
    assert.ok(!lines.some((line: string[]) => line.join() === words.join()), locale);
    let pieces: string[][] = texts.merges.words.split("|").map((word: string) => Array.from(word));
    const before = pieces.flat().length;
    for (let round = concept.mergePair(pieces); round; round = concept.mergePair(pieces)) pieces = round.words;
    assert.equal(pieces.map((word) => word.join("")).join("|"), texts.merges.words);
    assert.ok(pieces.flat().length < before / 1.4, `${locale} ${before} ${pieces.flat().length}`);
  }
});
import { boundaryWh } from "../src/features/course/activities/energy-boundary.ts";

test("energi adds each layer once and recovers the whole from the chip share", () => {
  assert.deepEqual([0, 1, 2, 3].map(boundaryWh), [0.14, 0.20, 0.22, 0.24]);
  const whole = 0.29 / 0.58;
  for (const locale of ["id", "en", "zh-CN"]) {
    const lesson = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split("</Chapter>")[0];
    assert.match(lesson, /<EnergyBoundary \/>/);
    assert.ok(lesson.includes(`answer={${whole}}`));
    for (const wrong of [0.168, 0.41]) {
      assert.ok(!within(wrong, whole));
      assert.ok(lesson.includes(`value: ${wrong},`));
    }
  }
});

test("tugas counts both task types and diagnoses partial totals", async () => {
  const { taskBudget, checkBudget } = await import("../src/features/lesson/task-budget.ts");
  assert.deepEqual(taskBudget(40, 500), { image: 116.28, text: 23.5, total: 139.78 });
  assert.equal(taskBudget(20, 200).total, 67.54);
  for (const value of ["139,8", "139.78"]) assert.equal(checkBudget(value), "correct");
  assert.equal(checkBudget("23.5"), "onlyText");
  assert.equal(checkBudget("116,3"), "onlyImage");
  for (const value of ["", "139", "139.9", "-139.8"]) assert.equal(checkBudget(value), "retry");
});

test("karbon balances the generation mix and weights electricity by energy share", async () => {
  const { sources, changeShare, mixImpact } = await import("../src/features/course/activities/power-mix.ts");
  const start = { coal: 40, gas: 25, hydro: 15, solar: 20 };
  const exercise = changeShare(start, "coal", 60);
  assert.deepEqual(exercise, { coal: 60, gas: 25, hydro: 15, solar: 0 });
  assert.deepEqual(mixImpact(exercise, 2), { intensity: 618.1, grams: 1236.2 });
  assert.equal(mixImpact(start, 1).intensity, 463.7);
  let mix = start;
  for (const source of sources) {
    for (const target of [100, 0, 35, 95, 10]) {
      mix = changeShare(mix, source, target);
      assert.equal(mix[source], target);
      assert.equal(Object.values(mix).reduce((a, b) => a + b), 100);
      assert.ok(Object.values(mix).every(n => n >= 0 && n <= 100));
    }
  }
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split('<Chapter id="karbon">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<PowerMix \/>/);
    assert.match(chapter, /answer=\{618\} relativeTolerance=\{0\.0002\}/);
    assert.ok(chapter.includes("value: 445,") && chapter.includes("value: 820,"));
  }
});

test("lokasi equalises emissions with the Google factors and diagnoses common slips", async () => {
  const { checkEqualKwh, equalKwh } = await import("../src/features/lesson/grid-answer.ts");
  assert.equal(Math.round(equalKwh * 100) / 100, 1.53);
  for (const value of ["1,53", "1.528"]) assert.equal(checkEqualKwh(value), "correct");
  assert.equal(checkEqualKwh("0,65"), "inverted");
  assert.equal(checkEqualKwh("194"), "difference");
  for (const value of ["", "1", "1.4", "-1.53"]) assert.equal(checkEqualKwh(value), "retry");
});

test("waktu finds cleaner hours within the deadline and the lesson asks for the percent saved", async () => {
  const { curve, readyHour, shiftJob } = await import("../src/features/course/activities/shift.ts");
  assert.equal(curve.length, 24);
  assert.deepEqual(shiftJob(readyHour, 2, 24), { grams: curve[7] + curve[8], now: curve[7] + curve[8], end: 9, late: false });
  assert.ok(shiftJob(12, 2, 24).grams < shiftJob(readyHour, 2, 24).grams);
  assert.ok(shiftJob(12, 2, 13).late);
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split('<Chapter id="waktu">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<ShiftJob \/>/);
    assert.match(chapter, /answer=\{63\.6\}/);
    assert.ok(chapter.includes("value: 36.4,") && chapter.includes("value: 700,"));
  }
});

test("air counts both water paths when sharing 500 mL between requests", async () => {
  const { checkRequests, requestsPerBottle } = await import("../src/features/lesson/water-answer.ts");
  assert.equal(Math.round(requestsPerBottle * 10) / 10, 17.7);
  assert.equal(checkRequests("17,7"), "correct");
  assert.equal(checkRequests("1389"), "onlySite");
  for (const value of ["", "28.29", "14", "-17.7"]) assert.equal(checkRequests(value), "retry");
});

test("produksi spreads manufacturing emissions over years and share of use", async () => {
  const { parts, total, allocate } = await import("../src/features/course/activities/embodied.ts");
  assert.equal(parts.reduce((sum, part) => sum + part.kg, 0), total);
  assert.deepEqual(allocate(4, 2), { perYear: 300, yours: 6 });
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split('<Chapter id="produksi">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<ServerShare \/>/);
    assert.match(chapter, /answer=\{6\}/);
    assert.ok(chapter.includes("value: 24,") && chapter.includes("value: 300,"));
  }
});

test("siklus totals the chosen BLOOM stages and asks what dynamic power leaves out", async () => {
  const { stages, counted } = await import("../src/features/course/activities/lifecycle.ts");
  assert.deepEqual(counted(stages.map((stage) => stage.key)), { tonnes: 50.5, share: 100 });
  assert.deepEqual(counted(["dynamic"]), { tonnes: 24.7, share: 48.9 });
  assert.deepEqual(counted([]), { tonnes: 0, share: 0 });
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split('<Chapter id="siklus">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<BloomStages \/>/);
    assert.match(chapter, /answer=\{51\.1\}/);
    assert.ok([48.9, 28.9, 22.2].every((value) => chapter.includes(`value: ${value},`)));
  }
});

test("prompt converts joules per token to watt-hours and spots unit slips", async () => {
  const { answerWh, checkAnswerWh } = await import("../src/features/lesson/token-answer.ts");
  assert.equal(Math.round(answerWh * 1000) / 1000, 0.389);
  assert.equal(checkAnswerWh("0,389"), "correct");
  assert.equal(checkAnswerWh("1,4"), "kilojoules");
  assert.equal(checkAnswerWh("1400"), "joules");
  for (const value of ["", "0.35", "3.89", "-0.389"]) assert.equal(checkAnswerWh(value), "retry");
});

test("klaim divides the claimed phone charge by the median prompt", async () => {
  const { timesTooBig, checkTimes } = await import("../src/features/lesson/claim-answer.ts");
  assert.equal(Math.round(timesTooBig), 79);
  assert.equal(checkTimes("79"), "correct");
  assert.equal(checkTimes("4,56"), "multiplied");
  assert.equal(checkTimes("18.8"), "subtracted");
  for (const value of ["", "24", "0.0126", "-79"]) assert.equal(checkTimes(value), "retry");
});

test("kalkulator ranks factors and takes the exercise answer from calculate()", async () => {
  const { rankFactors, scenarios, scenarioRatio, ratioTraps, base } = await import("../src/features/course/activities/sensitivity.ts");
  const ranked = rankFactors(base);
  assert.deepEqual(ranked.map((row) => row.ratio), ranked.map((row) => row.ratio).toSorted((a, b) => b - a));
  assert.deepEqual(ranked.map((row) => row.by).toSorted(), ["country", "length", "model"]);
  const { calculate } = await import("../src/lib/science/calculator.ts");
  assert.equal(scenarioRatio, calculate(scenarios.a).carbon / calculate(scenarios.b).carbon);
  for (const trap of Object.values(ratioTraps)) assert.ok(!within(trap, scenarioRatio));
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split('<Chapter id="kalkulator">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Sensitivity \/>/);
    assert.match(chapter, /<ScenarioRatio /);
    for (const s of [scenarios.a, scenarios.b]) assert.ok(chapter.includes(`(/${locale}/kalkulator?model=${s.model}&length=${s.length}&count=${s.count}&country=${s.country})`));
  }
});

test("tantangan audit puts both labs on the facility boundary before comparing", async () => {
  const { audit } = await import("../src/features/course/activities/audit.ts");
  assert.deepEqual(audit(false), { a: 800, b: 600, difference: 200 });
  assert.deepEqual(audit(true), { a: 1200, b: 600, difference: 600 });
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/jejak-lingkungan-ai/${locale}.mdx`, "utf8").split('<Chapter id="tantangan">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<LabAudit \/>/);
    assert.match(chapter, /answer=\{600\}/);
    assert.ok(chapter.includes("value: 200,") && chapter.includes("value: 1200,"));
  }
});

test("tujuan counts overflow days and finds the smallest capacity allowing one", async () => {
  const { volumes, overflowDays } = await import("../src/features/course/activities/capacity.ts");
  assert.deepEqual(volumes, [14, 22, 19, 27, 24]);
  assert.deepEqual([23, 24, 27].map(overflowDays), [2, 1, 0]);
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/memilih-alat/${locale}.mdx`, "utf8").split('<Chapter id="tujuan">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Capacity \/>/);
    assert.match(chapter, /answer=\{24\} relativeTolerance=\{0\}/);
    assert.ok(chapter.includes("value: 27,") && chapter.includes("value: 21.2,"));
  }
});

test("alat multiplies the accuracy of every step", async () => {
  const { chain } = await import("../src/features/course/activities/chain.ts");
  assert.equal(chain(98, 1), 98);
  assert.equal(chain(98, 30).toFixed(1), "54.5");
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/memilih-alat/${locale}.mdx`, "utf8").split('<Chapter id="alat">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<ToolChain \/>/);
    assert.match(chapter, /answer=\{54\.5\}/);
    assert.ok(chapter.includes("value: 98,") && chapter.includes("value: 40,"));
  }
});

test("model cascade counts the small model on every task", async () => {
  const { cascade } = await import("../src/features/course/activities/cascade.ts");
  assert.equal(cascade(0.2).wh, 4);
  assert.equal(cascade(0.2).saving, 60);
  assert.equal(Math.round(cascade(1).saving), -20);
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/memilih-alat/${locale}.mdx`, "utf8").split('<Chapter id="model">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Cascade \/>/);
    assert.match(chapter, /answer=\{60\}/);
    assert.ok(chapter.includes("value: 80,") && chapter.includes("value: 40,") && chapter.includes("2305.05176"));
  }
});

test("akurasi retrieval misses the revision until enough documents are fetched", async () => {
  const { retrieve } = await import("../src/features/course/activities/retrieval.ts");
  assert.deepEqual(retrieve("pickup", 1), ["monday"]);
  assert.deepEqual(retrieve("pickup", 2), ["monday", "wednesday"]);
  assert.deepEqual(retrieve("poster", 1), ["poster"]);
  const { checkRepair } = await import("../src/features/course/activities/repair-check.ts");
  assert.equal(checkRepair([1, 0], [1, 0]), -1);
  assert.equal(checkRepair([1, 1], [1, 0]), 1);
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/memilih-alat/${locale}.mdx`, "utf8").split('<Chapter id="akurasi">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Retriever \/>/);
    assert.match(chapter, /<Repair /);
    assert.ok(chapter.includes("2005.11401") && chapter.includes("2310.03214"));
  }
});

test("privasi flags combined clues, excess data and missing poster facts", async () => {
  const { guess, checkRedaction } = await import("../src/features/course/activities/redaction.ts");
  const all = ["name", "role", "class", "phone", "code"];
  assert.equal(guess([]), "direct");
  assert.equal(guess(["name"]), "combination");
  assert.equal(guess(["name", "class"]), "none");
  assert.equal(checkRedaction(all), "ok");
  assert.equal(checkRedaction(["name", "phone", "code"]), "excess");
  assert.equal(checkRedaction([...all, "place"]), "needed");
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/memilih-alat/${locale}.mdx`, "utf8").split('<Chapter id="privasi">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Redact \/>/);
    assert.ok(chapter.includes("2012.07805") && chapter.includes("27/2022"));
  }
});

test("prioritas filters on requirements before comparing energy per accepted result", async () => {
  const { options, perAccepted, passing, dominated } = await import("../src/features/course/activities/pareto.ts");
  const by = (id: string) => options.find((option) => option.id === id)!;
  assert.equal(perAccepted(by("A")), 5);
  assert.equal(perAccepted(by("B")).toFixed(2), "4.44");
  assert.ok(dominated(by("D")) && !dominated(by("A")) && !dominated(by("B")));
  assert.deepEqual(passing(15, 30).map((option) => option.id), ["A", "B", "D"]);
  assert.deepEqual(passing(8, 80).map((option) => option.id), []);
  for (const locale of ["id", "en", "zh-CN"]) {
    const chapter = readFileSync(`src/content/courses/memilih-alat/${locale}.mdx`, "utf8").split('<Chapter id="prioritas">')[1].split("</Chapter>")[0];
    assert.match(chapter, /<Tradeoff \/>/);
    assert.match(chapter, /answer=\{4\.44\}/);
    for (const trap of [5, 2, 3.6]) assert.ok(chapter.includes(`value: ${trap},`));
  }
});
