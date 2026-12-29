// IPCC AR5 WGIII (2014), Table A.III.2, lifecycle medians in g CO₂e/kWh.
export const factors = { coal: 820, gas: 490, hydro: 24, solar: 48 } as const;
export const sources = ["coal", "gas", "hydro", "solar"] as const;
type Source = typeof sources[number];
type Mix = Record<Source, number>;

export const initialMix: Mix = { coal: 40, gas: 25, hydro: 15, solar: 20 };

// Balance from the bottom of the controls so earlier choices stay fixed when possible.
export function changeShare(mix: Mix, source: Source, target: number): Mix {
  const next = { ...mix, [source]: target };
  let remaining = target - mix[source];
  for (const other of [...sources].reverse()) {
    if (other === source || remaining === 0) continue;
    const transfer = Math.min(remaining, mix[other]);
    next[other] -= transfer;
    remaining -= transfer;
  }
  return next;
}

export function mixImpact(mix: Mix, kWh: number) {
  const weighted = sources.reduce((sum, key) => sum + mix[key] * factors[key], 0);
  return { intensity: weighted / 100, grams: weighted * kWh / 100 };
}
