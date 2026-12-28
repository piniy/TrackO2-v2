"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Card } from "@/components/ui/card";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  estimate,
  findCountry,
  findModel,
  lengths,
  models,
  promptTokens,
  type Length,
  type Scenario,
} from "@/lib/science/footprint";
import { Bars } from "./bars";
import { countryCodes, counts } from "./scenario";

const letters = ["A", "B"];

type Control = "model" | "length" | "count" | "country";

type Props = {
  scenarios: Scenario[];
  onChange: (scenarios: Scenario[]) => void;
  controls?: Control[];
  /** "all" applies a change to every scenario, a number edits only that one. */
  edit?: "all" | "each" | number;
  modelIds?: string[];
  range: boolean;
  onRangeChange?: (on: boolean) => void;
  outputs?: ("energy" | "carbon" | "water")[];
};

export function FootprintLab({
  scenarios,
  onChange,
  controls = ["model", "length", "count", "country"],
  edit = "each",
  modelIds,
  range,
  onRangeChange,
  outputs = ["energy"],
}: Props) {
  const t = useTranslations("Lab");
  const locale = useLocale();
  const id = useId();
  const [picked, setPicked] = useState(0);
  const active = typeof edit === "number" ? edit : edit === "all" ? 0 : Math.min(picked, scenarios.length - 1);
  const current = scenarios[active];
  const results = scenarios.map(estimate);

  const update = (change: Partial<Scenario>) =>
    onChange(scenarios.map((item, index) => (edit === "all" || index === active ? { ...item, ...change } : item)));

  const options = modelIds ? models.filter((model) => modelIds.includes(model.id)) : models;
  const providers = [...new Set(options.map((model) => model.provider))];
  const nameOf = (model: { name: string }) => model.name.replace("Native", t("ownServer"));
  const number = new Intl.NumberFormat(locale);
  const countryNames = new Intl.DisplayNames(locale, { type: "region" });

  return (
    <Card className="study-panel gap-0 p-4 text-base ring-0 sm:p-6">
      <div className="study-results space-y-5" aria-live="polite">
        {outputs.includes("energy") && (
          <Bars
            title={t("energy")}
            units={["Wh", "kWh"]}
            values={results.map((result) => result?.energy ?? null)}
            names={scenarios.map((item) => nameOf(findModel(item.model)!))}
            range={range}
          />
        )}
        {outputs.includes("carbon") && (
          <Bars
            title={t("carbon")}
            units={["g CO₂e", "kg CO₂e"]}
            values={results.map((result) => result?.carbon ?? null)}
            names={scenarios.map((item) => nameOf(findModel(item.model)!))}
            range={range}
          />
        )}
        {outputs.includes("water") && (
          <p className="flex flex-wrap justify-between gap-x-4">
            <span className="font-semibold">{t("water")}</span>
            <span className="text-muted-foreground">{t("unknown")}</span>
          </p>
        )}
      </div>

      {onRangeChange && (
        <div className="mt-5 flex min-h-11 items-center gap-3">
          <Switch id={`${id}-range`} checked={range} onCheckedChange={onRangeChange} />
          <label htmlFor={`${id}-range`}>{t("range")}</label>
        </div>
      )}

      {controls.length > 0 && (
        <div className="study-fields mt-5 grid min-w-0 gap-5">
          {edit === "each" && scenarios.length > 1 && (
            <Choice
              label={t("editing")}
              value={String(active)}
              options={scenarios.map((_, index) => [String(index), t("scenario", { letter: letters[index] })])}
              onChange={(value) => setPicked(Number(value))}
            />
          )}

          {controls.includes("model") && (
            <div>
              <label htmlFor={`${id}-model`} className="mb-2 block text-sm font-medium">
                {typeof edit === "number" ? t("modelOf", { letter: letters[edit] }) : t("model")}
              </label>
              <NativeSelect
                id={`${id}-model`}
                className="w-full"
                value={current.model}
                onChange={(event) => update({ model: event.target.value })}
              >
                {providers.map((provider) => (
                  <NativeSelectOptGroup key={provider} label={provider}>
                    {options
                      .filter((model) => model.provider === provider)
                      .map((model) => (
                        <NativeSelectOption key={model.id} value={model.id}>
                          {nameOf(model)}
                        </NativeSelectOption>
                      ))}
                  </NativeSelectOptGroup>
                ))}
              </NativeSelect>
            </div>
          )}

          {controls.includes("length") && (
            <div>
              <Choice
                label={t("length")}
                value={current.length}
                options={lengths.map((length) => [length, t(length)])}
                onChange={(value) => update({ length: value as Length })}
              />
              <p className="mt-2 text-sm text-muted-foreground">
                {t("tokens", {
                  input: number.format(promptTokens[current.length].input),
                  output: number.format(promptTokens[current.length].output),
                })}
              </p>
            </div>
          )}

          {controls.includes("count") && (
            <div>
              <p className="mb-2 flex justify-between text-sm font-medium">
                <span>{t("count")}</span>
                <output>{number.format(current.count)}</output>
              </p>
              <div className="flex h-11 items-center">
                <Slider
                  aria-label={t("count")}
                  aria-valuetext={number.format(current.count)}
                  min={0}
                  max={counts.length - 1}
                  value={[Math.max(0, counts.indexOf(current.count))]}
                  onValueChange={([index]) => update({ count: counts[index] })}
                />
              </div>
            </div>
          )}

          {controls.includes("country") && (
            <div>
              <label htmlFor={`${id}-country`} className="mb-2 block text-sm font-medium">
                {t("country")}
              </label>
              <NativeSelect
                id={`${id}-country`}
                className="w-full"
                value={current.country}
                onChange={(event) => update({ country: event.target.value })}
              >
                {countryCodes.map((code) => (
                  <NativeSelectOption key={code} value={code}>
                    {countryNames.of(regions[code])} · {number.format(findCountry(code)!.cif)} g CO₂e/kWh
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <p className="mt-2 text-sm text-muted-foreground">{t("countryNote")}</p>
            </div>
          )}
        </div>
      )}

      <p className="mt-5 border-t pt-4 text-sm text-muted-foreground">
        <span className="mr-2 inline-block rounded-sm bg-notice px-2 py-0.5 font-medium text-foreground">
          {t("estimated")}
        </span>
        <a
          href="https://arxiv.org/abs/2505.09598"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4"
        >
          {t("source")}
        </a>
      </p>
    </Card>
  );
}

// Intl.DisplayNames needs two-letter codes.
const regions: Record<string, string> = {
  IDN: "ID", SGP: "SG", MYS: "MY", IND: "IN", CHN: "CN", JPN: "JP", AUS: "AU", USA: "US", DEU: "DE", FRA: "FR",
};

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[][];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium">{label}</p>
      <ToggleGroup
        type="single"
        variant="outline"
        spacing={0}
        aria-label={label}
        value={value}
        // Radix reports "" when the active item is pressed again.
        onValueChange={(next) => next && onChange(next)}
        className="w-full"
      >
        {options.map(([key, text]) => (
          <ToggleGroupItem
            key={key}
            value={key}
            className="h-11 flex-1 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {text}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
