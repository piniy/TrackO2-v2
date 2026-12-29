import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { navItems } from "../src/components/layout/nav-items.ts";
import { demoRecord, download } from "../src/features/extension/demo.ts";
import { calculate } from "../src/lib/science/calculator.ts";

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

test("the menu opens the extension page", () => {
  assert.ok(navItems.some((item) => item.href === "/ekstensi"));
});

test("the download is the zip of the current extension version", () => {
  assert.equal(download, `/downloads/tracko2-extension-${read("../../extension/package.json").version}.zip`);
  assert.ok(existsSync(new URL(`../public${download}`, import.meta.url)));
});

test("the demo shows CarbsCulator numbers", () => {
  const { energy, carbon } = calculate({ model: "gpt-4o", length: "medium", count: 1, country: "IDN" });
  assert.equal(demoRecord.energy, energy);
  assert.equal(demoRecord.carbon, carbon);
});
