"use client";

import { useLocale, useTranslations } from "next-intl";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { energyUnits, useFormats } from "@/features/calculator/format";
import type { energySeries } from "./usage";

/** Energy per day, or per hour when the period is one day. */
export function UsageChart({ series, hourly }: { series: ReturnType<typeof energySeries>; hourly: boolean }) {
  const t = useTranslations("Usage");
  const locale = useLocale();
  const format = useFormats();
  const date = (options: Intl.DateTimeFormatOptions) => {
    const formatter = new Intl.DateTimeFormat(locale, options);
    return (time: number) => formatter.format(time);
  };
  const short = date(hourly ? { hour: "2-digit", minute: "2-digit" } : series.length > 7 ? { day: "numeric", month: "short" } : { weekday: "short" });
  const full = date(hourly ? { hour: "2-digit", minute: "2-digit" } : { weekday: "long", day: "numeric", month: "long" });

  return (
    <figure className="flex h-full flex-col">
      <figcaption className="font-semibold">{t(hourly ? "perHour" : "perDay")}</figcaption>
      <div className="mt-4 min-h-52 flex-1 text-sm" aria-hidden>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={series} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barCategoryGap={2} accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="time" tickFormatter={short} tickLine={false} axisLine={{ stroke: "var(--border)" }} tick={{ fill: "var(--muted-foreground)" }} minTickGap={16} />
            <YAxis tickFormatter={(value: number) => format.amount(value, energyUnits)} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)" }} tickCount={4} width={76} />
            <Tooltip
              cursor={{ fill: "var(--accent)" }}
              isAnimationActive={false}
              content={({ active, payload }) => {
                const slot = payload?.[0]?.payload as (typeof series)[number] | undefined;
                return active && slot ? (
                  <div className="rounded-lg border bg-popover px-3 py-2 shadow-md">
                    <p className="text-muted-foreground">{full(slot.time)}</p>
                    <p className="font-semibold tabular-nums">{format.amount(slot.energy, energyUnits)}</p>
                  </div>
                ) : null;
              }}
            />
            <Bar dataKey="energy" fill="var(--series-a)" radius={[4, 4, 0, 0]} maxBarSize={36} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="sr-only">
        <caption>{t(hourly ? "perHour" : "perDay")}</caption>
        <thead>
          <tr>
            <th scope="col">{t(hourly ? "hour" : "day")}</th>
            <th scope="col">{t("energy")}</th>
          </tr>
        </thead>
        <tbody>
          {series.map(({ time, energy }) => (
            <tr key={time}>
              <th scope="row">{full(time)}</th>
              <td>{format.amount(energy, energyUnits)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
