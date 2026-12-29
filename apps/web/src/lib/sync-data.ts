import { parseRecords } from "../features/usage/usage.ts";
import { parseProgress } from "../features/course/progress.ts";

export const usageKey = "tracko2:usage:v1";
export const profileItem = "tracko2:profile:v1";

export function scoped(user: string | null, key: string) {
  if (!user || key === profileItem + ":" + user) return key;
  return key === profileItem ? key + ":" + user : "account:" + user + ":" + key;
}

function json(raw: string | null) {
  try {
    return JSON.parse(raw ?? "null");
  } catch {
    return null;
  }
}

export function historyOf(raw: string | null) {
  const saved = json(raw);
  return {
    cleared: Number.isFinite(saved?.cleared) ? (saved.cleared as number) : 0,
    records: parseRecords(saved?.records).map(
      ({ time, energy, carbon, model, length, approximated, hiddenReasoning, partial }) => ({
        time,
        energy,
        carbon,
        model,
        length,
        approximated,
        hiddenReasoning,
        partial,
      }),
    ),
  };
}

type Note = { id: string };
function byId(value: unknown) {
  const notes: Note[] = Array.isArray(value) ? value : [];
  return new Map(notes.filter((n) => typeof n?.id === "string").map((n) => [n.id, n]));
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// Reapply only local edits over the newest server version after offline work.
export function mergeValue(key: string, remote: string | null, local: string, base: string | null = null): string {
  const left = json(remote),
    right = json(local),
    previous = json(base);
  if (key === usageKey) {
    const a = historyOf(remote),
      b = historyOf(local);
    const cleared = Math.max(a.cleared, b.cleared);
    const unique = new Map(
      [...a.records, ...b.records].filter((r) => r.time > cleared).map((r) => [JSON.stringify(r), r]),
    );
    return JSON.stringify({ cleared, records: [...unique.values()].sort((x, y) => x.time - y.time).slice(-5000) });
  }
  if (key === "tracko2:highlights:v1") {
    const notes = byId(left),
      before = byId(previous),
      after = byId(right);
    for (const id of before.keys()) if (!after.has(id)) notes.delete(id);
    for (const [id, note] of after) if (!same(note, before.get(id))) notes.set(id, note);
    return JSON.stringify([...notes.values()]);
  }
  if (key === "tracko2:habit-journal:v1") {
    return JSON.stringify(
      Array.from({ length: 7 }, (_, i) =>
        same(right?.[i] ?? null, previous?.[i] ?? null) ? (left?.[i] ?? null) : (right?.[i] ?? null),
      ),
    );
  }
  if (key === "tracko2:badges:v1") return JSON.stringify({ ...right, ...left });
  if (key === profileItem || key === "tracko2:last-course:v1" || key.endsWith(":dc-explorer")) return local;
  const merged = { ...left };
  for (const [field, value] of Object.entries(right ?? {})) {
    if (!same(value, previous?.[field])) merged[field] = value;
  }
  merged.completed = [...new Set([...parseProgress(remote).completed, ...parseProgress(local).completed])];
  return JSON.stringify(merged);
}
