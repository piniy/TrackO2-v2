export type Profile = { name: string; avatar: string };

/** Each account has its own profile. Guests have none. */
export const profileKey = (userId: string | null | undefined) =>
  userId ? `tracko2:profile:v1:${userId}` : undefined;
export const nameLimit = 24;

/** Built-in pictures. The ids are saved in the browser. Never rename them. */
export const presets: Record<string, { image: string; color: string }> = {
  earth: { image: "home/earth", color: "teal" },
  sprout: { image: "home/sprout", color: "gold" },
  water: { image: "home/water-drop-3d", color: "leaf" },
  brain: { image: "home/brain", color: "plum" },
  bulb: { image: "home/bulb", color: "blue" },
  search: { image: "home/search", color: "rose" },
  electricity: { image: "journey/electricity", color: "clay" },
};
const fallback = "earth";

export const isPhoto = (avatar: string) => /^data:image\/(webp|png|jpeg);base64,/.test(avatar);

export function parseProfile(raw: string | null): Profile {
  let saved: Partial<Record<keyof Profile, unknown>> | null = null;
  try {
    saved = JSON.parse(raw ?? "{}");
  } catch {}
  const { name, avatar } = saved ?? {};
  return {
    name: typeof name === "string" ? cleanName(name) : "",
    avatar: typeof avatar === "string" && (Object.hasOwn(presets, avatar) || isPhoto(avatar)) ? avatar : fallback,
  };
}

export const cleanName = (name: string) =>
  [...name.replace(/\s+/g, " ").trim()].slice(0, nameLimit).join("");

export const xpPerLesson = 10;
export const xpPerBadge = 50;
export const xpPerLevel = 100;

export function levelOf(lessons: number, badges: number) {
  const xp = lessons * xpPerLesson + badges * xpPerBadge;
  return { xp, level: Math.floor(xp / xpPerLevel) + 1, current: xp % xpPerLevel };
}

/** The centered square of a picture. */
export function centerSquare(width: number, height: number) {
  const size = Math.min(width, height);
  return { x: (width - size) / 2, y: (height - size) / 2, size };
}
