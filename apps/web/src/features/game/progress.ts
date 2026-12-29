import { gameEntries, type GameId } from "../../content/games.ts";
import { earnedKey, parseEarned } from "../badges/badges.ts";
import { parseProgress, progressKey, withCompleted } from "../course/progress.ts";

type Read = (key: string) => string | null;

export const gameProgressKey = (game: GameId) => progressKey(gameEntries[game].key);

export function finishedParts(game: GameId, raw: string | null) {
  const { completed } = parseProgress(raw);
  return gameEntries[game].parts.filter((part) => completed.includes(part));
}

/** Index of the first part still to play, or 0 when all are done. */
export function nextPart(game: GameId, raw: string | null) {
  const done = finishedParts(game, raw);
  return Math.max(0, gameEntries[game].parts.findIndex((part) => !done.includes(part)));
}

/** Saves a won part. True when it earns the game's badge, whose own celebration then follows. */
export function saveWin(game: GameId, part: string, read: Read, write: (key: string, value: string) => void) {
  const key = gameProgressKey(game);
  const next = withCompleted(read(key), part);
  const earns =
    finishedParts(game, next).length === gameEntries[game].parts.length && !(game in parseEarned(read(earnedKey)));
  write(key, next);
  return earns;
}
