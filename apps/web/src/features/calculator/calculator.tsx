"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useMemo, useState } from "react";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Bars } from "@/features/lab/bars";
import { Evidence } from "@/features/lesson/parts";
import {
  calculate,
  countries,
  isCount,
  lengthsOf,
  maxCount,
  models,
  type Length,
  type Model,
  type Source,
} from "@/lib/science/calculator";
import { promptTokens } from "@/lib/science/footprint";

const sources: Record<Source, string> = {
  jegham: "https://arxiv.org/abs/2505.09598",
  stanford:
    "https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf",
  google: "https://arxiv.org/abs/2508.15734",
};
const providers = [...new Set(models.map((model) => model.provider))];

export function Calculator() {
  const t = useTranslations("Calculator");
  const locale = useLocale();
  const id = useId();
  const [modelId, setModelId] = useState("gpt-4o");
  const [picked, setPicked] = useState<Length>("short");
  const [countText, setCountText] = useState("10");
  const [country, setCountry] = useState("IDN");

  const model = models.find((item) => item.id === modelId)!;
  const available = lengthsOf(model);
  // Keeps the picked length while browsing models that do not have it.
  const length = available.includes(picked) ? picked : available[0];
  const count = countText.trim() === "" ? NaN : Number(countText);
  const valid = isCount(count);
  const result = valid ? calculate({ model: modelId, length, count, country }) : null;

  const places = useMemo(() => {
    const names = new Intl.DisplayNames(locale, { type: "region" });
    return countries
      .map((item) => ({ ...item, name: names.of(item.region)! }))
      .sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [locale]);

  const whole = new Intl.NumberFormat(locale);
  const digits = new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 });
  const exact = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
  const amount = (value: number, small: string, large: string) =>
    value >= 1000 ? `${digits.format(value / 1000)} ${large}` : `${digits.format(value)} ${small}`;
  const nameOf = (item: Model) => item.name.replace("Native", t("ownServer")).replace(" · published median", "");

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-xl border bg-card p-4 sm:p-6">
        <div>
          <label htmlFor={`${id}-model`} className="mb-2 block text-sm font-medium">
            {t("model")}
          </label>
          <NativeSelect
            id={`${id}-model`}
            className="w-full"
            value={modelId}
            onChange={(event) => setModelId(event.target.value)}
          >
            {providers.map((provider) => (
              <NativeSelectOptGroup key={provider} label={provider}>
                {models
                  .filter((item) => item.provider === provider)
                  .map((item) => (
                    <NativeSelectOption key={item.id} value={item.id}>
                      {nameOf(item)}
                    </NativeSelectOption>
                  ))}
              </NativeSelectOptGroup>
            ))}
          </NativeSelect>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">{t("length")}</p>
          {available.length > 1 ? (
            <ToggleGroup
              type="single"
              variant="outline"
              spacing={0}
              aria-label={t("length")}
              value={length}
              // Radix reports "" when the active item is pressed again.
              onValueChange={(next) => next && setPicked(next as Length)}
              className="w-full"
            >
              {available.map((item) => (
                <ToggleGroupItem
                  key={item}
                  value={item}
                  className="h-11 flex-1 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                  {t(item)}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          ) : (
            <p>
              {t(length)}. <span className="text-muted-foreground">{t("onlyOne")}</span>
            </p>
          )}
          {length !== "published" && (
            <p className="mt-2 text-sm text-muted-foreground">
              {t("tokens", {
                input: whole.format(promptTokens[length].input),
                output: whole.format(promptTokens[length].output),
              })}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-count`} className="mb-2 block text-sm font-medium">
            {t("count")}
          </label>
          <input
            id={`${id}-count`}
            type="number"
            inputMode="numeric"
            min={1}
            max={maxCount}
            step={1}
            value={countText}
            onChange={(event) => setCountText(event.target.value)}
            aria-invalid={!valid}
            aria-describedby={valid ? undefined : `${id}-count-error`}
            className="h-11 w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
          />
          {!valid && (
            <p id={`${id}-count-error`} role="alert" className="mt-2 text-sm text-destructive">
              {t("countError", { max: whole.format(maxCount) })}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-country`} className="mb-2 block text-sm font-medium">
            {t("country")}
          </label>
          <NativeSelect
            id={`${id}-country`}
            className="w-full"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          >
            {places.map((place) => (
              <NativeSelectOption key={place.code} value={place.code}>
                {place.name} · {whole.format(place.cif)} g CO₂e/kWh
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <p className="mt-2 text-sm text-muted-foreground">{t("countryNote")}</p>
        </div>
      </div>

      <div className="space-y-6">
        <section
          aria-label={t("result")}
          aria-live="polite"
          className="rounded-xl bg-night p-5 text-night-foreground sm:p-6"
        >
          {result ? (
            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-night-muted">{t("energy")}</dt>
                <dd className="mt-1 text-heading font-bold tabular-nums">{amount(result.energy, "Wh", "kWh")}</dd>
                <dd className="mt-1 text-sm text-night-muted">
                  {result.std === null
                    ? t("perRequest", { energy: `${exact.format(result.perRequest)} Wh` })
                    : t("perRequestStd", {
                        energy: exact.format(result.perRequest),
                        std: `${exact.format(result.std)} Wh`,
                      })}
                </dd>
              </div>
              <div>
                <dt className="text-night-muted">{t("carbon")}</dt>
                <dd className="mt-1 text-heading font-bold text-highlight tabular-nums">
                  {amount(result.carbon, "g CO₂e", "kg CO₂e")}
                </dd>
              </div>
            </dl>
          ) : (
            <p>{t("none")}</p>
          )}
        </section>

        <div className="space-y-6 rounded-xl border bg-card p-4 sm:p-6">
          {result && (
            <section>
              <h2 className="text-lg font-bold">{t("method")}</h2>
              <ol className="mt-3 space-y-2 tabular-nums">
                <li>
                  {t("stepEnergy", {
                    count: whole.format(count),
                    each: `${exact.format(result.perRequest)} Wh`,
                    total: amount(result.energy, "Wh", "kWh"),
                  })}
                </li>
                <li>
                  {t("stepCarbon", {
                    energy: `${digits.format(result.energy / 1000)} kWh`,
                    factor: `${whole.format(result.country.cif)} g CO₂e/kWh`,
                    total: amount(result.carbon, "g CO₂e", "kg CO₂e"),
                  })}
                </li>
              </ol>
            </section>
          )}
          {available.length > 1 && (
            <Bars
              title={t("compare")}
              units={["Wh", "kWh"]}
              values={available.map((item) => {
                const mean = model.energy[item]!;
                return { mean, low: mean, high: mean };
              })}
              names={available.map((item) => t(item))}
              lettered={false}
            />
          )}
          <Evidence
            kind={t(model.source === "google" ? "reported" : "estimated")}
            source={t(model.source)}
            href={sources[model.source]}
          />
        </div>
      </div>
    </div>
  );
}
