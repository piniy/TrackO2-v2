/** Attempts on the day's task, and 1 when the result met the criteria. */
export type Entry = [attempts: number, met: 0 | 1];

/** Same key and shape as the Vite site. */
export const journalKey = "tracko2:habit-journal:v1";
/** Days before the learner tries the new habit. */
export const changedAfter = 3;
export const sample: Entry[] = [[3, 1], [2, 0], [4, 1], [2, 1], [1, 1], [2, 0], [1, 1]];

const isEntry = (row: unknown): row is Entry =>
  Array.isArray(row) && Number.isSafeInteger(row[0]) && row[0] > 0 && (row[1] === 0 || row[1] === 1);

/** Always seven days. Missing or broken ones are null. */
export function parseJournal(raw: string | null): (Entry | null)[] {
  let saved: unknown;
  try {
    saved = JSON.parse(raw ?? "[]");
  } catch {}
  return Array.from({ length: 7 }, (_, day) => {
    const row: unknown = Array.isArray(saved) ? saved[day] : null;
    return isEntry(row) ? row : null;
  });
}

export function summarize(entries: (Entry | null)[]) {
  const filled = entries.filter((entry) => entry !== null);
  if (!filled.length) return null;
  return {
    average: filled.reduce((sum, [attempts]) => sum + attempts, 0) / filled.length,
    met: filled.filter(([, met]) => met).length,
    total: filled.length,
  };
}
