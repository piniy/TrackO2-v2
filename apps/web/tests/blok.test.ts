import assert from "node:assert/strict";
import { test } from "node:test";
import { levels, run, type Cond, type Node, type Tool } from "../src/features/game/blok/run.ts";

const use = (tool: Tool): Node => ({ type: "tool", tool, id: tool });
const when = (cond: Cond, body: Node[], other: Node[]): Node => ({ type: "if", cond, body, else: other, id: cond });
const repeat = (body: Node[]): Node[] => [{ type: "repeat", body, id: "loop" }];
const full = repeat([
  when("seen", [use("memory")], [
    when("math", [use("calc")], [
      when("fact", [use("search")], [when("hard", [use("model")], [use("mini")])]),
    ]),
  ]),
]);

test("each level is solvable within its block limit", () => {
  const solutions = [
    repeat([when("math", [use("calc")], [use("search")])]),
    repeat([when("math", [use("calc")], [when("fact", [use("search")], [use("mini")])])]),
    full,
    full,
  ];
  solutions.forEach((program, at) => assert.equal(run(program, levels[at]).result, "win", `level ${at + 1}`));
});

test("shortcuts fail", () => {
  assert.equal(run(repeat([use("model")]), levels[0]).result, "overBudget");
  assert.equal(run(levels[0].queue.map(() => use("model")), levels[0]).result, "tooLong");
  assert.equal(run(repeat([use("calc")]), levels[0]).result, "wrongTool");
  assert.equal(run([use("calc")], levels[0]).result, "unfinished");
});
