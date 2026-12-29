/**
 * Saved like a course: `key` holds the completed `parts`. The badge id is the game id.
 * Keys, parts and ids are part of saved records. Never rename them.
 */
export const gameEntries = {
  "blok-prompt": { key: "game-blok-prompt", parts: ["level-1", "level-2", "level-3", "level-4"] },
  "jalur-bersih": { key: "game-jalur-bersih", parts: ["bot"] },
} as const satisfies Record<string, { key: string; parts: readonly string[] }>;

export type GameId = keyof typeof gameEntries;
