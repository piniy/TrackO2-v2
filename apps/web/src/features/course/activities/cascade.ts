export const smallWh = 2;
export const largeWh = 10;

/** Illustrative: every task runs on the small model, a share is then redone by the large one.
 *  The hardest tasks are forwarded first, so quality gains shrink as the share grows. */
export function cascade(share: number) {
  const wh = smallWh + share * largeWh;
  return { wh, saving: (1 - wh / largeWh) * 100, quality: 70 + 20 * (1 - (1 - share) ** 2) };
}
