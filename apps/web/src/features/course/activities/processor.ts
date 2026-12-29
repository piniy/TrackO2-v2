// Multiply the 8 rows [i, 2] by the 8 columns [3, j], using one-based i and j.
export const matrix = Array.from({ length: 64 }, (_, index) => {
  const row = Math.floor(index / 8) + 1;
  const column = index % 8 + 1;
  return { row, column, value: row * 3 + 2 * column };
});

export function matrixRound(units: number, round: number) {
  const start = (round - 1) * units;
  const values = matrix.slice(start, start + units).map((cell) => cell.value);
  return { start, rounds: Math.ceil(matrix.length / units), values };
}

/** Amdahl's ideal speedup for a fixed workload with no scheduling overhead. */
export const speedup = (parallel: number, units: number) => 1 / (1 - parallel + parallel / units);
