import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { energyUnits, useFormats } from "@/features/calculator/format";
import { groupBy, lengths, modelName, siteNames, siteOf, tokensOf } from "./breakdown";
import type { Site, Usage } from "./usage";

const siteColors: Record<Site, string> = { chatgpt: "bg-series-a", claude: "bg-series-b", gemini: "bg-primary" };
const firstRows = 6;

/** A share of the energy. Grows from the left and follows the chosen period. */
function Share({ value, color }: { value: number; color: string }) {
  return (
    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-secondary" aria-hidden>
      <div
        className={`h-full origin-left rounded-full motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-strong motion-safe:starting:scale-x-0 ${color}`}
        style={{ transform: `scaleX(${value})` }}
      />
    </div>
  );
}

/** Where the replies came from, which models wrote them and what was detected in each. */
export function Breakdown({ records }: { records: Usage[] }) {
  const t = useTranslations("Usage");
  const locale = useLocale();
  const format = useFormats();
  const [all, setAll] = useState(false);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const when = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const tokens = tokensOf(records);
  const byLength = groupBy(records, ({ length }) => length);
  const flags = (["hiddenReasoning", "approximated", "partial"] as const).map((flag) => ({
    flag,
    count: records.filter((record) => record[flag]).length,
  }));
  const recent = records.toReversed();

  const rows = (items: ReturnType<typeof groupBy<string>>, name: (key: string) => string, color: (key: string) => string) => (
    <ul className="mt-4 space-y-4">
      {items.map(({ key, count, energy, share, approximated }) => (
        <li key={key}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 font-medium wrap-anywhere">{name(key)}</span>
            <strong className="tabular-nums">{percent.format(share)}</strong>
          </div>
          <Share value={share} color={color(key)} />
          <p className="mt-1 text-sm text-muted-foreground tabular-nums">
            {t("rowDetail", { count, energy: format.amount(energy, energyUnits) })}
            {approximated > 0 && ` · ${t("estimatedModel")}`}
          </p>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="glass-solid rounded-2xl p-5 sm:p-6">
          <h3 className="font-semibold">{t("sources")}</h3>
          {rows(groupBy(records, siteOf), (key) => siteNames[key as Site], (key) => siteColors[key as Site])}
        </section>
        <section className="glass-solid rounded-2xl p-5 sm:p-6">
          <h3 className="font-semibold">{t("models")}</h3>
          {rows(groupBy(records, ({ model }) => model), modelName, () => "bg-primary")}
        </section>
      </div>

      <section className="glass mt-4 rounded-2xl p-5 sm:p-6">
        <h3 className="font-semibold">{t("traits")}</h3>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <ul className="space-y-3">
            {lengths.map((length) => {
              const group = byLength.find(({ key }) => key === length);
              return (
                <li key={length}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-medium">{t(`lengths.${length}`)}</span>
                    <span className="tabular-nums">{t("replyCount", { count: group?.count ?? 0 })}</span>
                  </div>
                  <Share value={(group?.count ?? 0) / records.length} color="bg-series-a" />
                </li>
              );
            })}
          </ul>
          <dl className="grid grid-cols-2 gap-3">
            {[
              ...flags.map(({ flag, count }) => [t(`flags.${flag}`), format.exact(count)]),
              [t("meanTokens"), tokens.counted > 0 ? format.exact(tokens.mean) : "–"],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col justify-between gap-1 rounded-xl bg-card/70 p-3">
                <dt className="text-sm">{label}</dt>
                <dd className="text-title font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="glass-solid mt-4 rounded-2xl p-5 sm:p-6">
        <h3 className="font-semibold">{t("recent")}</h3>
        <ul className="mt-2 divide-y">
          {(all ? recent.slice(0, 50) : recent.slice(0, firstRows)).map((record) => {
            const site = siteOf(record);
            return (
              <li key={record.time} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-medium">
                    <span className={`size-2.5 shrink-0 rounded-full ${siteColors[site]}`} aria-hidden />
                    {siteNames[site]} · {modelName(record.model)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {[
                      when.format(record.time),
                      record.rawModel && t("detected", { model: record.rawModel }),
                      t(`lengths.${record.length as (typeof lengths)[number]}`),
                      record.tokens !== undefined && t("tokens", { count: record.tokens }),
                      ...(["hiddenReasoning", "approximated", "partial"] as const)
                        .filter((flag) => record[flag])
                        .map((flag) => t(`flags.${flag}`)),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <p className="font-semibold tabular-nums">{format.amount(record.energy, energyUnits)}</p>
              </li>
            );
          })}
        </ul>
        {recent.length > firstRows && (
          <Button variant="outline" className="mt-3" aria-expanded={all} onClick={() => setAll(!all)}>
            {t(all ? "fewer" : "more")}
          </Button>
        )}
      </section>
    </>
  );
}
