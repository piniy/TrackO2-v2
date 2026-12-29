import { calculate } from "../../lib/science/calculator.ts";

/** Built by `npm run pack` in apps/extension. */
export const download = "/downloads/tracko2-extension-0.3.0.zip";

const country = "IDN";
/** One medium GPT-4o reply: the example shown by the demo, computed by CarbsCulator V2. */
export const demoRecord = {
  ...calculate({ model: "gpt-4o", length: "medium", count: 1, country }),
  country,
  approximated: false,
  hiddenReasoning: false,
  partial: false,
};
