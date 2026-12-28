export const systems = ["server", "power", "network", "cooling"] as const;
export const jobs = ["heat", "compute", "connect", "supply"] as const;
export const clues = ["capacity", "link", "temperature"] as const;

const jobOf = { server: "compute", power: "supply", network: "connect", cooling: "heat" } as const;
const causes = [
  { fault: "network", evidence: "link" },
  { fault: "server", evidence: "capacity" },
] as const;

export type System = (typeof systems)[number];
export type Answer = Record<System | "fault" | "evidence", string>;

export const wrongJob = (answer: Answer) => systems.find((system) => answer[system] !== jobOf[system]);
export const isDiagnosed = (answer: Answer, variant: number) =>
  answer.fault === causes[variant].fault && answer.evidence === causes[variant].evidence;
