export type Kind = "math" | "fact" | "idea";
export type Tool = "memory" | "calc" | "search" | "mini" | "model";
export type Cond = Kind | "seen" | "hard";
export type Request = { kind: Kind; seen?: boolean; hard?: boolean };
export type Node =
  | { type: "tool"; tool: Tool; id: string }
  | { type: "repeat"; body: Node[]; id: string }
  | { type: "if"; cond: Cond; body: Node[]; else: Node[]; id: string };

/** Game points, not measurements. */
export const cost: Record<Tool, number> = { memory: 0, calc: 1, search: 2, mini: 4, model: 15 };

const bestTool = ({ kind, seen, hard }: Request): Tool =>
  seen ? "memory" : kind === "math" ? "calc" : kind === "fact" ? "search" : hard ? "model" : "mini";

const handles = (tool: Tool, request: Request) =>
  tool === "model" ||
  (tool === "memory" ? !!request.seen
    : tool === "calc" ? request.kind === "math"
    : tool === "search" ? request.kind === "fact"
    : request.kind === "idea" && !request.hard);

const matches = (cond: Cond, request: Request) =>
  cond === "seen" ? !!request.seen : cond === "hard" ? !!request.hard : request.kind === cond;

export type Level = {
  queue: Request[];
  tools: Tool[];
  conditions: Cond[];
  maxBlocks: number;
  budget: number;
};

const level = (queue: Request[], tools: Tool[], conditions: Cond[], maxBlocks: number): Level => ({
  queue,
  tools,
  conditions,
  maxBlocks,
  budget: queue.reduce((sum, request) => sum + cost[bestTool(request)], 0),
});

const math: Request = { kind: "math" };
const fact: Request = { kind: "fact" };
const idea: Request = { kind: "idea" };
const hard: Request = { kind: "idea", hard: true };
const seen = (request: Request): Request => ({ ...request, seen: true });

export const levels: Level[] = [
  level([math, fact, math, math, fact, math, fact, fact], ["calc", "search", "model"], ["math", "fact"], 4),
  level([fact, math, idea, fact, idea, math, fact, math], ["calc", "search", "mini"], ["math", "fact", "idea"], 6),
  level([math, fact, seen(math), idea, hard, seen(fact), fact, hard], ["memory", "calc", "search", "mini", "model"], ["math", "fact", "idea", "seen", "hard"], 10),
  level([hard, seen(idea), math, idea, seen(hard), fact, math, seen(fact), hard, idea], ["memory", "calc", "search", "mini", "model"], ["math", "fact", "idea", "seen", "hard"], 10),
];

export type Step = { at: number; tool: Tool; block: string; ok: boolean };
export type Result = "win" | "wrongTool" | "unfinished" | "overBudget" | "tooLong";

export const countBlocks = (nodes: Node[]): number =>
  nodes.reduce(
    (sum, node) =>
      sum + 1 + (node.type === "repeat" ? countBlocks(node.body) : node.type === "if" ? countBlocks(node.body) + countBlocks(node.else) : 0),
    0,
  );

export function run(program: Node[], { queue, budget, maxBlocks }: Level) {
  const steps: Step[] = [];
  if (countBlocks(program) > maxBlocks) return { steps, points: 0, result: "tooLong" as Result };
  let at = 0;
  let points = 0;
  let failed = false;

  // Inside a repeat, one pass serves one request.
  const walk = (nodes: Node[], served?: { done: boolean }) => {
    for (const node of nodes) {
      if (failed || at >= queue.length || served?.done) return;
      if (node.type === "tool") {
        const ok = handles(node.tool, queue[at]);
        steps.push({ at, tool: node.tool, block: node.id, ok });
        points += cost[node.tool];
        if (!ok) failed = true;
        else if (served) served.done = true;
        else at++;
      } else if (node.type === "if") {
        walk(matches(node.cond, queue[at]) ? node.body : node.else, served);
      } else {
        while (!failed && at < queue.length) {
          const pass = { done: false };
          walk(node.body, pass);
          if (!pass.done) return;
          at++;
        }
      }
    }
  };
  walk(program);

  const result: Result = failed ? "wrongTool" : at < queue.length ? "unfinished" : points > budget ? "overBudget" : "win";
  return { steps, points, result };
}
