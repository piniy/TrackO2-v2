export const size = 50;
export const fullEnergy = 60;
export const aiCost = 20;
export const seconds = 30;

export type Player = { at: number; energy: number; shield: boolean };
export type Event = "wrong" | "ladder" | "snake" | "blocked" | "battery" | "boost" | "shield";

export const ladders: Record<number, number> = { 3: 16, 11: 28, 22: 39, 33: 46 };
export const snakes: Record<number, number> = { 19: 6, 31: 12, 44: 25, 49: 30 };
export const powers: Record<number, "battery" | "boost" | "shield"> = {
  8: "battery",
  14: "boost",
  23: "shield",
  26: "battery",
  35: "boost",
  37: "shield",
  41: "battery",
};

export const newPlayer = (): Player => ({ at: 1, energy: fullEnergy, shield: false });

/** A wrong answer leaves the player where they were; a right one lands and triggers the square. */
export function resolve(player: Player, landing: number, right: boolean, ai: boolean) {
  const spent = { ...player, energy: player.energy - (ai ? aiCost : 0) };
  if (!right) return { player: spent, event: "wrong" as Event };
  const next = { ...spent, at: landing };
  let event: Event | undefined;
  if (ladders[landing]) [next.at, event] = [ladders[landing], "ladder"];
  else if (snakes[landing]) {
    if (next.shield) [next.shield, event] = [false, "blocked"];
    else [next.at, event] = [snakes[landing], "snake"];
  } else if (powers[landing]) {
    event = powers[landing];
    if (event === "battery") next.energy = Math.min(fullEnergy, next.energy + 25);
    if (event === "boost") next.at = Math.min(size, landing + 4);
    if (event === "shield") next.shield = true;
  }
  return { player: next, event };
}

export function mathQuestion(random: () => number) {
  const pick = (from: number, to: number) => from + Math.floor(random() * (to - from + 1));
  const type = pick(0, 2);
  if (type === 0) {
    const [a, b] = [pick(11, 19), pick(6, 14)];
    return { text: `${a} × ${b}`, answer: String(a * b) };
  }
  const [a, b] = [pick(120, 489), pick(27, 98)];
  return type === 1 ? { text: `${a} + ${b}`, answer: String(a + b) } : { text: `${a} − ${b}`, answer: String(a - b) };
}

const tidy = (text: string) => text.trim().toLowerCase().replace(/\s+/g, "");
/** `accepted` lists the answers, separated by "|". */
export const isRight = (given: string, accepted: string) => accepted.split("|").some((item) => tidy(item) === tidy(given));
