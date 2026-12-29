/** Chance in percent that every step is right, if the steps are independent. */
export const chain = (accuracy: number, steps: number) => (accuracy / 100) ** steps * 100;
