import { taskWh } from "../../lib/science/cases.ts";

export type EnergyRound = { game: "energy"; id: "e1" | "e2" | "e3" | "e4" | "e5"; wh: [number, number] };
export type WaterRound = {
  game: "water";
  id: "w1" | "w2" | "w3" | "w4" | "w5";
  place: "us" | "texas" | "indonesia" | "washington";
  requests: number;
  /** The amounts to choose from, in mL. */
  options: number[];
};
export type Round = EnergyRound | WaterRound;
export type GameId = Round["game"];

const device = (watts: number, minutes: number) => (watts * minutes) / 60;

// AI figures are study means (Luccioni et al., Table 2). Devices draw constant
// power, and 22 Wh is the phone charge the paper itself uses.
export const energyRounds: EnergyRound[] = [
  { game: "energy", id: "e1", wh: [taskWh("image"), 22] },
  { game: "energy", id: "e2", wh: [10 * taskWh("image"), device(9, 60)] },
  { game: "energy", id: "e3", wh: [2 * taskWh("image"), device(9, 30)] },
  { game: "energy", id: "e4", wh: [5 * taskWh("image"), device(30, 60)] },
  { game: "energy", id: "e5", wh: [1000 * taskWh("caption"), device(40, 60)] },
];

// mL per GPT-3 request: cooling on site, then electricity supply (Li et al., Table 1).
const water: Record<WaterRound["place"], [number, number]> = {
  us: [2.2, 14.704],
  texas: [1, 6.59],
  indonesia: [7.6, 11.992],
  washington: [3.8, 43.706],
};

export const waterRounds: WaterRound[] = [
  { game: "water", id: "w1", place: "us", requests: 30, options: [50, 500, 5000] },
  { game: "water", id: "w2", place: "texas", requests: 20, options: [150, 1500, 15] },
  { game: "water", id: "w3", place: "indonesia", requests: 20, options: [40, 4000, 400] },
  { game: "water", id: "w4", place: "washington", requests: 20, options: [10000, 1000, 100] },
  { game: "water", id: "w5", place: "us", requests: 1, options: [2, 200, 20] },
];

export const games: Record<GameId, Round[]> = { energy: energyRounds, water: waterRounds };

/** The right option and the amounts to reveal: both activities, or both water paths. */
export function outcomeOf(round: Round): { answer: number; values: [number, number] } {
  if (round.game === "energy") return { answer: round.wh[0] > round.wh[1] ? 0 : 1, values: round.wh };
  const [cooling, supply] = water[round.place];
  const values: [number, number] = [cooling * round.requests, supply * round.requests];
  // Closest by ratio, because the options differ by factors of ten.
  const distance = round.options.map((option) => Math.abs(Math.log(option / (values[0] + values[1]))));
  return { answer: distance.indexOf(Math.min(...distance)), values };
}
