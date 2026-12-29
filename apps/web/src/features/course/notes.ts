/** Highlighted text and its note, kept in this browser. */
export type Note = { id: string; course: string; lesson: string; text: string; nth: number; note: string };

export const notesKey = "tracko2:highlights:v1";

export function parseNotes(raw: string | null): Note[] {
  try {
    const saved: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (item): item is Note =>
        !!item &&
        ["id", "course", "lesson", "text", "note"].every((key) => typeof item[key] === "string") &&
        item.text !== "" &&
        typeof item.nth === "number",
    );
  } catch {
    return [];
  }
}

/** Where the nth (from 0) copy of the quote starts, or -1. */
export function findQuote(full: string, quote: string, nth: number) {
  let at = full.indexOf(quote);
  while (at >= 0 && nth-- > 0) at = full.indexOf(quote, at + 1);
  return at;
}

/** Which copy of the quote starts at this position. */
export function quoteNumber(full: string, quote: string, start: number) {
  let number = 0;
  for (let at = full.indexOf(quote); at >= 0 && at < start; at = full.indexOf(quote, at + 1)) number++;
  return number;
}
