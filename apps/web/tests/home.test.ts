import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { team } from "../src/content/team.ts";
import { sceneAt, stageAt, stepAt, stops } from "../src/features/home/journey-motion.ts";

test("every prompt scene has a title and description in each language", () => {
  for (const locale of ["id", "en", "zh-CN"]) {
    const copy = JSON.parse(readFileSync(new URL(`../src/features/home/messages/${locale}.json`, import.meta.url), "utf8"));
    for (const step of copy.steps) assert.ok(step.title && step.text);
    assert.deepEqual(stops.map(stepAt), [0, 1, 2, 3]);
    assert.equal(copy.steps.length, stops.length);
  }
});

test("the team features only Rafi, Vania and Hisyam in their revised roles", () => {
  assert.deepEqual(team.map(({ photo, role }) => [photo, role]), [
    ["rafi", "development"],
    ["carissa", "creative"],
    ["hisyam", "research"],
  ]);
});

test("the data chapter keeps the laptop and server entirely inside the 800 by 440 scene", () => {
  for (let tick = 0; tick <= 1000; tick++) {
    const progress = tick / 1000;
    if (stageAt(progress) !== 1) continue;
    const { laptop, server } = sceneAt(progress);
    for (const node of [laptop, server]) {
      assert.ok(node.opacity >= 0.9);
      assert.ok(node.x - node.width / 2 >= 0 && node.x + node.width / 2 <= 800);
      assert.ok(node.y - node.height / 2 >= 0 && node.y + node.height / 2 <= 440);
    }
    assert.ok(laptop.x + laptop.width / 2 < server.x - server.width / 2);
  }
});
