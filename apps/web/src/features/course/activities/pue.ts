/** Both energy readings cover the same period and are expressed in kWh. */
export function facilityEnergy(itKwh: number, pue: number) {
  const total = itKwh * pue;
  return { total, overhead: total - itKwh };
}
