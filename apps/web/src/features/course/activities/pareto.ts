/** Invented options. `accept` is the percent of attempts that pass the check. */
export const options = [
  { id: "A", wh: 2, accept: 40, minutes: 6 },
  { id: "B", wh: 4, accept: 90, minutes: 12 },
  { id: "C", wh: 9, accept: 95, minutes: 18 },
  { id: "D", wh: 6, accept: 80, minutes: 13 },
] as const;
export type Option = (typeof options)[number];

export const perAccepted = (option: Option) => option.wh / (option.accept / 100);

/** Worse or equal on time, quality and energy than another option. */
export const dominated = (option: Option) =>
  options.some(
    (other) =>
      other.id !== option.id &&
      other.minutes <= option.minutes &&
      other.accept >= option.accept &&
      perAccepted(other) <= perAccepted(option),
  );

export const passing = (deadline: number, quality: number) =>
  options.filter((option) => option.minutes <= deadline && option.accept >= quality);
