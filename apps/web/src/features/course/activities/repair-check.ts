/** Index of the first wrong pick, or -1 when all match. */
export const checkRepair = (picked: number[], answers: number[]) => answers.findIndex((answer, i) => picked[i] !== answer);
