// Google (May 2025), arXiv:2508.15734, p. 7. Use hundredths of Wh, not rounded percentages.
export const layers = [
  { key: "chip", units: 14, share: 58 },
  { key: "host", units: 6, share: 25 },
  { key: "idle", units: 2, share: 10 },
  { key: "facility", units: 2, share: 8 },
] as const;

export function boundaryWh(index: number) {
  return layers.slice(0, index + 1).reduce((sum, layer) => sum + layer.units, 0) / 100;
}
