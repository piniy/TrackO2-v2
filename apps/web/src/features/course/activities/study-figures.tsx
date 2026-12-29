import type { Messages } from "next-intl";
import { getFormatter, getLocale } from "next-intl/server";
import { requestWater } from "@/lib/science/cases";

async function figureLabels() {
  const locale = await getLocale();
  const { default: messages } = await import(`./messages/${locale}.json`) as { default: Messages["Activity"] };
  return messages.figures;
}

// Luccioni et al., Table 2. The article supplies the source and measurement boundary.
const bloom = [
  ["dynamic", 109, "bg-primary"],
  ["idle", 64, "bg-series-b"],
  ["facility", 27, "bg-series-a"],
] as const;

export async function BloomEnergy() {
  const labels = await figureLabels();
  const format = await getFormatter();
  const total = bloom.reduce((sum, [, kwh]) => sum + kwh, 0);
  return (
    <figure className="mt-6 rounded-xl bg-card p-4 sm:p-6">
      <figcaption className="font-bold">{labels.bloom}</figcaption>
      <div className="my-4 flex h-8 overflow-hidden rounded-md" aria-hidden>
        {bloom.map(([key, kwh, color]) => (
          <span key={key} className={color} style={{ width: `${100 * kwh / total}%` }} />
        ))}
      </div>
      <dl className="grid gap-2 text-sm tabular-nums">
        {bloom.map(([key, kwh, color]) => (
          <div key={key} className="flex flex-wrap justify-between gap-2">
            <dt className="flex items-center gap-2"><span className={`size-3 rounded-sm ${color}`} />{labels[key]}</dt>
            <dd>{kwh} kWh · {format.number(kwh / total, { style: "percent", maximumFractionDigits: 1 })}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

const sites = ["indonesia", "sweden", "india"] as const;
const maxWater = Math.max(...sites.map((site) => requestWater[site].total));

export async function WaterSites() {
  const labels = await figureLabels();
  const format = await getFormatter();
  const ml = (amount: number) => format.number(amount, { maximumFractionDigits: 2 });
  return (
    <figure className="mt-6 grid gap-4 rounded-xl bg-card p-4 sm:p-6">
      <figcaption className="font-bold">{labels.water}</figcaption>
      {sites.map((site) => {
        const { cooling, power, total } = requestWater[site];
        return (
          <div key={site} className="grid gap-1 tabular-nums">
            <div className="flex justify-between gap-2 font-semibold">
              <span>{labels[site]}</span><span>{ml(total)} mL</span>
            </div>
            <div aria-hidden className="flex h-4 overflow-hidden rounded-sm bg-muted">
              <span className="bg-primary" style={{ width: `${100 * cooling / maxWater}%` }} />
              <span className="bg-series-b" style={{ width: `${100 * power / maxWater}%` }} />
            </div>
            <div className="flex flex-wrap justify-between gap-x-2 text-sm">
              <span>{labels.onsite} {ml(cooling)}</span>
              <span>{labels.power} {ml(power)}</span>
            </div>
          </div>
        );
      })}
    </figure>
  );
}
