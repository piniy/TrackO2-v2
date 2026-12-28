export type Progress = { position?: string; completed: string[] };

/** Same key and shape as the Vite site, so earlier progress carries over. */
export const progressKey = (course: string) => `tracko2:${course}:v1`;

function read(raw: string | null): Record<string, unknown> {
  try {
    const saved: unknown = JSON.parse(raw ?? "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? { ...saved } : {};
  } catch {
    return {};
  }
}

export function parseProgress(raw: string | null): Progress {
  const { position, completed } = read(raw);
  return {
    position: typeof position === "string" ? position : undefined,
    completed: Array.isArray(completed) ? completed.filter((id) => typeof id === "string") : [],
  };
}

/** Keeps fields this page does not know, such as the saved habit plan. */
export function withPosition(raw: string | null, position: string) {
  return JSON.stringify({ ...read(raw), position, completed: parseProgress(raw).completed });
}

export function withCompleted(raw: string | null, lesson: string) {
  return JSON.stringify({
    ...read(raw),
    completed: [...new Set([...parseProgress(raw).completed, lesson])],
  });
}

/** The choices of a saved plan, or none. */
export function parsePlan(raw: string | null): string[] {
  const { plan } = read(raw);
  return Array.isArray(plan) && plan.every((choice) => typeof choice === "string") ? plan : [];
}

export function withPlan(raw: string | null, plan: string[]) {
  return JSON.stringify({ ...read(raw), completed: parseProgress(raw).completed, plan });
}
