import type { Badge } from "@/content/badges";
import { parseProgress, progressKey } from "../course/progress.ts";

type Rule = Pick<Badge, "id" | "steps">;
type Read = (key: string) => string | null;

/** When each badge was earned. Empty when it came from progress made before badges existed. */
export type Earned = Record<string, string>;
export const earnedKey = "tracko2:badges:v1";

export function parseEarned(raw: string | null): Earned {
  try {
    const saved: unknown = JSON.parse(raw ?? "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, date]) => typeof date === "string"));
  } catch {
    return {};
  }
}

/** Finished steps per badge id. */
export function countSteps(badges: Rule[], read: Read): Record<string, number> {
  const completed = new Map<string, string[]>();
  const isDone = (entry: string) => {
    const [course, lesson] = entry.split("/");
    if (!completed.has(course)) completed.set(course, parseProgress(read(progressKey(course))).completed);
    return completed.get(course)!.includes(lesson);
  };
  return Object.fromEntries(
    badges.map(({ id, steps }) => [id, steps.filter((step) => step.every(isDone)).length]),
  );
}

/** Badges whose steps are all done but that are not in the record yet. */
export function newlyEarned(badges: Rule[], read: Read): string[] {
  const earned = parseEarned(read(earnedKey));
  const done = countSteps(badges, read);
  return badges.filter(({ id, steps }) => !(id in earned) && done[id] === steps.length).map(({ id }) => id);
}

export function withEarned(raw: string | null, ids: string[], date: string) {
  return JSON.stringify({ ...Object.fromEntries(ids.map((id) => [id, date])), ...parseEarned(raw) });
}
