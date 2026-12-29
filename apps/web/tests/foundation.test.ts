import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { legacyRedirects } from "../src/lib/legacy-redirects.ts";

const siteRoot = new URL("../../../", import.meta.url);

test("every page of the Vite site has a redirect", { skip: !existsSync(new URL("vite.config.js", siteRoot)) }, () => {
  const sources = new Set(legacyRedirects().map((rule) => rule.source));
  const missing = readdirSync(siteRoot)
    .filter((file) => file.endsWith(".html"))
    .filter((file) => !sources.has(`/${file}`));
  assert.deepEqual(missing, []);
});

test("all languages define the same messages", () => {
  type Messages = { [key: string]: string | Messages };
  const keys = (messages: Messages, path = ""): string[] =>
    Object.entries(messages).flatMap(([key, value]) =>
      typeof value === "string" ? `${path}${key}` : keys(value, `${path}${key}.`),
    );
  const load = (file: string) =>
    keys(JSON.parse(readFileSync(new URL(`../src/${file}.json`, import.meta.url), "utf8")));

  for (const folder of [
    "messages",
    "features/course/activities/messages",
    "features/lesson/messages",
    "features/calculator/messages",
    "features/game/messages",
    "features/extension/messages",
    "features/usage/messages",
    "features/home/messages",
  ]) {
    assert.deepEqual(load(`${folder}/en`), load(`${folder}/id`));
    assert.deepEqual(load(`${folder}/zh-CN`), load(`${folder}/id`));
  }
});
