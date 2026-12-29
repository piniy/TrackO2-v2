import { calculate, lengthsOf, models, type Length } from "../../web/src/lib/science/calculator.ts";

// TraCkO₂ heuristic: nearest reply length, on a log scale, to the Jegham output sizes.
const outputTokens = { short: 300, medium: 1000, long: 1500 } as const;
type Category = keyof typeof outputTokens;

export function lengthFor(tokens: number): Category {
  const distance = (length: Category) => Math.abs(Math.log(Math.max(tokens, 1) / outputTokens[length]));
  return (Object.keys(outputTokens) as Category[]).reduce((best, next) => (distance(next) < distance(best) ? next : best));
}

export type Site = "chatgpt" | "claude" | "gemini";

/** A web model name → a CarbsCulator V2 model. Anything not in the data is approximated. */
export function matchModel(rawModel: string | null, site: Site = "chatgpt") {
  // The data has a single published figure for the Gemini apps.
  if (site === "gemini") return { id: "gemini-apps-reference", approximated: true };
  if (site === "claude") return matchClaude(rawModel);
  const slug = (rawModel ?? "").trim().toLowerCase().replaceAll(".", "-");
  if (models.some((model) => model.provider === "OpenAI" && model.id === slug)) return { id: slug, approximated: false };

  const mini = /-mini(-|$)/.test(slug);
  const reasoning = /^o\d|-thinking(-|$)|-t-mini$|(^|-)pro(-|$)/.test(slug);
  const id = reasoning ? (mini ? "o3-mini" : /(^|-)pro(-|$)/.test(slug) ? "o3-pro" : "o3") : mini ? "gpt-4o-mini" : "gpt-4o";
  return { id, approximated: true };
}

function matchClaude(rawModel: string | null) {
  const slug = (rawModel ?? "").trim().toLowerCase().replace(/[\s._]+/g, "-").replace(/-(\d{8}|latest)$/, "");
  const exact: Record<string, string> = {
    "claude-3-5-haiku": "claude-35-haiku",
    "claude-3-5-sonnet": "claude-35-sonnet",
    "claude-3-7-sonnet": "claude-37-sonnet",
    "claude-opus-4": "claude-4-opus",
  };
  if (Object.hasOwn(exact, slug)) return { id: exact[slug]!, approximated: false };
  const id = slug.includes("haiku") ? "claude-35-haiku" : slug.includes("opus") ? "claude-4-opus" : "claude-37-sonnet";
  return { id, approximated: true };
}

export type Reply = { site?: Site; rawModel: string | null; tokens: number; hiddenReasoning: boolean; partial: boolean };
export type UsageRecord = Reply & {
  time: number;
  model: string;
  length: Length;
  country: string;
  energy: number;
  carbon: number;
  approximated: boolean;
};

export function makeRecord(reply: Reply, country: string, time: number): UsageRecord {
  const match = matchModel(reply.rawModel, reply.site);
  const model = models.find((item) => item.id === match.id)!;
  const wanted = lengthFor(reply.tokens);
  // Some models only publish one length: use it and say so.
  const length: Length = lengthsOf(model).includes(wanted) ? wanted : lengthsOf(model)[0]!;
  const { energy, carbon } = calculate({ model: model.id, length, count: 1, country });
  return { ...reply, time, model: model.id, length, country, energy, carbon, approximated: match.approximated || length !== wanted };
}

export function todayTotals(records: UsageRecord[], now: number) {
  const day = new Date(now).toDateString();
  const today = records.filter((record) => new Date(record.time).toDateString() === day);
  return {
    count: today.length,
    energy: today.reduce((sum, record) => sum + record.energy, 0),
    carbon: today.reduce((sum, record) => sum + record.carbon, 0),
    approximated: today.filter((record) => record.approximated).length,
    lowerBound: today.filter((record) => record.hiddenReasoning).length,
    partial: today.filter((record) => record.partial).length,
  };
}
