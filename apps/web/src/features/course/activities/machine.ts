// Rules behind the Course 01 activities. Every activity keeps the list of moves
// the learner made, and these functions work out where that leaves them.

/** Pieces are date, count, unit, wrong unit. The date can go first or last. */
export const headline = (pieces: string[]) => ["012", "120"].includes(pieces.join(""));

export type Clip = "first" | "failed" | "second";
export type Step = "upload" | "model" | "return";
const route: Step[] = ["upload", "model", "return"];
const clips = ["first", "failed", "second"];

/** Compare alternatives from the same completed pair of transcripts. */
export const deliveryCalls = (calls: number, option: "resend" | "redo") =>
  option === "redo" ? calls + 1 : calls;

export function runPipeline(moves: string[]) {
  const steps: Step[] = [];
  const marks = new Set<Clip>();
  for (const move of moves) {
    if (move === "undo") {
      steps.pop();
      marks.clear();
    } else if (move === route[steps.length]) {
      steps.push(move as Step);
    } else if (steps.length === route.length && clips.includes(move)) {
      if (!marks.delete(move as Clip)) marks.add(move as Clip);
    }
  }
  const done = steps.length === route.length;
  const audited = done && moves.at(-1) === "audit";
  return {
    steps,
    marks,
    missing: route[steps.length] as Step | undefined,
    calls: steps.includes("model") ? 2 : 1,
    done,
    audited,
    passed: audited && marks.has("first") && marks.has("second") && !marks.has("failed"),
  };
}

export const scenes = {
  perched: { tree: true, beak: true },
  sky: { tree: false, beak: false },
  skyBird: { tree: false, beak: true },
  bareTree: { tree: true, beak: false },
};
export type Scene = keyof typeof scenes;
export type Example = [scene: Scene, isBird: boolean];

/** Picks whichever single feature matches more labels. A tie goes to the tree. */
export function fitBirds(added: Example[]) {
  const examples: Example[] = [["perched", true], ["sky", false], ...added];
  const score = (feature: "tree" | "beak") =>
    examples.filter(([scene, isBird]) => scenes[scene][feature] === isBird).length;
  const tree = score("tree");
  const beak = score("beak");
  return { tree, beak, total: examples.length, feature: tree >= beak ? ("tree" as const) : ("beak" as const) };
}

export function classify(moves: string[]) {
  let added: Example[] = [];
  let labelling: Scene | null = null;
  for (const move of moves) {
    if (move in scenes) labelling = move as Scene;
    else if (labelling && (move === "yes" || move === "no")) {
      const scene: Scene = labelling;
      added = [...added.filter(([other]) => other !== scene), [scene, move === "yes"]];
      labelling = null;
    }
  }
  const model = fitBirds(added);
  const fitted = moves.at(-1) === "fit";
  return {
    added,
    labelling,
    model,
    fitted,
    tested: moves.includes("test"),
    // Until it is retrained, the model keeps using the rule it started with.
    active: fitted ? model.feature : ("tree" as const),
  };
}
