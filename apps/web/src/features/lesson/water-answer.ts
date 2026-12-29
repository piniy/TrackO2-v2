import { requestWater } from "../../lib/science/cases.ts";
import { readNumber, within } from "../course/activities/typed-number.ts";

export const bottleMl = 500;
/** GPT-3 requests in Sweden that consume one bottle, counting both water paths. */
export const requestsPerBottle = bottleMl / requestWater.sweden.total;

export function checkRequests(input: string) {
  const value = readNumber(input);
  if (value === undefined) return "retry";
  if (within(value, requestsPerBottle)) return "correct";
  if (within(value, bottleMl / requestWater.sweden.cooling)) return "onlySite";
  return "retry";
}
