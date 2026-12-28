import assert from "node:assert/strict";
import test from "node:test";
import { centerSquare, levelOf, nameLimit, parseProfile } from "../src/features/profile/profile.ts";

test("a saved profile survives, and broken or unsafe values fall back", () => {
  const photo = "data:image/webp;base64,AAAA";
  assert.deepEqual(parseProfile(JSON.stringify({ name: "  Sari   A ", avatar: photo })), { name: "Sari A", avatar: photo });
  for (const raw of [null, "{", "null", "3", "[]", '{"name":4,"avatar":"toString"}', '{"avatar":"https://example.com/a.png"}'])
    assert.deepEqual(parseProfile(raw), { name: "", avatar: "earth" });
  assert.equal([...parseProfile(JSON.stringify({ name: "🌱".repeat(40) })).name].length, nameLimit);
});

test("lessons and badges add up to levels", () => {
  assert.deepEqual(levelOf(0, 0), { xp: 0, level: 1, current: 0 });
  assert.deepEqual(levelOf(5, 1), { xp: 100, level: 2, current: 0 });
  assert.deepEqual(levelOf(8, 1), { xp: 130, level: 2, current: 30 });
});

test("photos are cropped to the centered square", () => {
  assert.deepEqual(centerSquare(400, 300), { x: 50, y: 0, size: 300 });
  assert.deepEqual(centerSquare(300, 500), { x: 0, y: 100, size: 300 });
});
