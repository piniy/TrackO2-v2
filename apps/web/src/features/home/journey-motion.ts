export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const smooth = (value: number) => clamp(value) ** 2 * (3 - 2 * clamp(value));

/** Progress that shows each step's still scene when nothing is pinned. */
export const stops = [0.215, 0.36, 0.735, 0.94];
/** The scene, from 0 to 5: laptop, network, server, electricity, cooling, emissions. */
export const stageAt = (progress: number) =>
  [0.155, 0.28, 0.46, 0.64, 0.82].filter((boundary) => progress >= boundary).length;
/** The copy step for a scene. The network joins the question, and cooling joins electricity. */
export const stepAt = (progress: number) => [0, 0, 1, 2, 2, 3][stageAt(progress)];

export const segment = (p: number, start: number, end: number) => clamp((p - start) / (end - start));

// In the 800 × 440 view, move the objects instead of panning past their edges.
export function sceneAt(progress: number) {
  const transition = (start: number, end: number) => smooth(segment(progress, start, end));
  const send = transition(0.09, 0.155);
  const process = transition(0.28, 0.35);
  const power = transition(0.405, 0.49);
  const cool = transition(0.594, 0.68);
  const emit = transition(0.775, 0.865);

  return {
    laptop: {
      x: 400 - 220 * send,
      y: 210 + 12 * send,
      width: 576 - 260 * send,
      height: 330 - 149 * send,
      opacity: 1 - process,
    },
    server: {
      x: 630 - 230 * process + 230 * power,
      y: 207,
      width: 260 + 64 * (process - power),
      height: 260 + 64 * (process - power),
      opacity: send * (1 - emit),
    },
    power: power - cool + emit,
    water: cool - emit,
    emissions: emit,
    transfer: segment(progress, 0.155, 0.28),
  };
}
