const requirements = ["source", "facts", "purpose", "format"] as const;
type Requirement = (typeof requirements)[number];
type Case = { choices: Record<string, Requirement[]>; unsupported: string; irrelevant: string };

export const promptCases = {
  cleanup: {
    choices: { D: ["format"], F: [], B: ["facts"], G: [], A: ["purpose"], E: ["format"], C: ["source"] },
    unsupported: "F",
    irrelevant: "G",
  },
  library: {
    choices: { M: [], J: ["source"], L: ["format"], H: ["purpose", "format"], N: [], I: ["facts"], K: ["purpose"] },
    unsupported: "M",
    irrelevant: "N",
  },
} satisfies Record<string, Case>;
export type PromptCase = keyof typeof promptCases;

/** The first problem with the chosen snippets, or "passed". Each code has a message. */
export function checkPrompt(name: PromptCase, picked: string[]) {
  const { choices, unsupported, irrelevant }: Case = promptCases[name];
  if (picked.includes(unsupported)) return "unsupported";
  if (picked.includes(irrelevant)) return "irrelevant";
  const covered = (need: Requirement) => picked.filter((id) => choices[id]?.includes(need)).length;
  const repeated = requirements.find((need) => covered(need) > 1);
  if (repeated) return `duplicate-${repeated}`;
  const missing = requirements.find((need) => covered(need) === 0);
  return missing ? `missing-${missing}` : "passed";
}
