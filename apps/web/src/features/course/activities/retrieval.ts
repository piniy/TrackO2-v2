export type Query = "pickup" | "poster";

/** Illustrative similarity order. It ranks by topic words and ignores which notice is newer. */
const ranking = {
  pickup: ["monday", "wednesday", "poster"],
  poster: ["poster", "monday", "wednesday"],
} as const;

export const retrieve = (query: Query, count: number) => ranking[query].slice(0, count);
