import assert from "node:assert/strict";
import { test } from "node:test";
import { aiCost, isRight, mathQuestion, newPlayer, resolve, size } from "../src/features/game/board/rules.ts";

const at = (square: number, energy = 60, shield = false) => ({ at: square, energy, shield });

test("a wrong answer goes back, a right one triggers the square", () => {
  assert.equal(resolve(at(1), 4, false, false).player.at, 1);
  assert.equal(resolve(newPlayer(), 3, true, false).player.at, 16);
  assert.equal(resolve(at(17), 19, true, false).player.at, 6);
  assert.deepEqual(resolve(at(17, 60, true), 19, true, false).player, at(19));
  assert.equal(resolve(at(5, 10), 8, true, false).player.energy, 35);
  assert.equal(resolve(at(10), 14, true, false).player.at, 18);
});

test("the AI pass spends energy, and only if there is enough", () => {
  assert.equal(resolve(at(1), 2, true, true).player.energy, 60 - aiCost);
  assert.equal(resolve(at(1), size, true, false).player.at, size);
});

test("answers ignore case and spaces; math is checkable", () => {
  assert.equal(isRight("  TOKYO ", "Tokyo|Tokio"), true);
  assert.equal(isRight("", "1945"), false);
  for (const roll of [0, 0.5, 0.99]) {
    const { text, answer } = mathQuestion(() => roll);
    assert.equal(String(eval(text.replace("×", "*").replace("−", "-"))), answer);
  }
});
