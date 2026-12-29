"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { carbonUnits, energyUnits, useFormats } from "@/features/calculator/format";
import { shownRecords, tokensOf } from "./breakdown";
import { intensity, referenceWh } from "./insight";
import { energySeries, totalsFor, type Usage } from "./usage";
import { Breakdown } from "./usage-breakdown";
import { UsageChart } from "./usage-chart";
import { Advice, Equivalents } from "./usage-insight";

const periods = [
  { key: "today", days: 1 },
  { key: "week", days: 7 },
  { key: "month", days: 30 },
] as const;

/** Totals and chart of one period. Sits on a `glass-scene`. */
export function UsageView({ records, now, heading }: { records: Usage[]; now: number; heading?: React.ReactNode }) {
  const t = useTranslations("Usage");
  const format = useFormats();
  const [days, setDays] = useState<number>(7);
  const totals = totalsFor(records, now, days);
  const shown = shownRecords(records, now, days);
  const tokens = tokensOf(shown);
  const perReply = intensity(records, now, days);
  const notes = (["approximated", "lowerBound", "partial"] as const).filter((flag) => totals[flag] > 0);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {heading}
        <div role="group" aria-label={t("period")} className="glass flex rounded-full p-1">
          {periods.map((period) => (
            <Button
              key={period.key}
              variant={period.days === days ? "default" : "ghost"}
              aria-pressed={period.days === days}
              className="rounded-full"
              onClick={() => setDays(period.days)}
            >
              {t(period.key)}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_3fr]">
        <div className="glass flex flex-col justify-between gap-6 rounded-2xl p-5 sm:p-6">
          <div>
            <h3 className="font-semibold">{t("estimate")}</h3>
            <p className="mt-1 text-display font-bold tracking-tight text-primary tabular-nums">
              {format.amount(totals.energy, energyUnits)}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {[
              [t("carbon"), format.amount(totals.carbon, carbonUnits)],
              [t("replies"), format.exact(totals.count)],
              [t("totalTokens"), tokens.counted > 0 ? format.exact(tokens.total) : "–"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm">{label}</dt>
                <dd className="text-lg font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {perReply && (
            <div>
              <h4 className="text-sm">{t("intensity")}</h4>
              <p className="text-lg font-bold tabular-nums">{format.digits(perReply.index)}×</p>
              <p className="text-sm">
                {t("intensityNote", { energy: `${format.digits(referenceWh)} Wh` })}
                {perReply.change !== null && ` ${t("intensityChange", { change: format.change(perReply.change) })}`}
              </p>
            </div>
          )}
          {notes.length > 0 && (
            <ul className="space-y-1 text-sm">
              {notes.map((flag) => (
                <li key={flag}>{t(flag, { count: totals[flag] })}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="glass-solid min-w-0 rounded-2xl p-5 sm:p-6">
          {totals.count > 0 ? (
            <UsageChart series={energySeries(records, now, days)} hourly={days === 1} />
          ) : (
            <p className="grid h-full min-h-60 place-items-center text-center">{t("empty")}</p>
          )}
        </div>
      </div>

      {totals.count > 0 && (
        <>
          <Breakdown records={shown} />
          <Equivalents energy={totals.energy} carbon={totals.carbon} />
          <Advice records={records} now={now} days={days} />
        </>
      )}
    </>
  );
}
