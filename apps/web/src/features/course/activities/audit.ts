// Invented reports. A measured its servers only, B its whole facility.
export const labA = { serverKwh: 2, pue: 1.5, intensity: 400 };
export const labB = { facilityKwh: 3, intensity: 200 };

/** Emissions in g CO₂e, with or without A's cooling and power overhead. */
export function audit(facility: boolean) {
  const a = labA.serverKwh * (facility ? labA.pue : 1) * labA.intensity;
  const b = labB.facilityKwh * labB.intensity;
  return { a, b, difference: a - b };
}
