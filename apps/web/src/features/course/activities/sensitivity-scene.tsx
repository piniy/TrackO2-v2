"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { usePlaces } from "@/features/calculator/selects";
import { models } from "@/lib/science/calculator";
import { Choice } from "./activity";
import { Scene } from "./scene";
import { base, rankFactors } from "./sensitivity";

const ranked = rankFactors(base);

export function SensitivityScene() {
  const t = useTranslations("Activity.sensitivity");
  const format = useFormatter();
  const places = usePlaces();
  const [by, setBy] = useState<(typeof ranked)[number]["by"]>("length");
  const { rows, ratio } = ranked.find((row) => row.by === by)!;
  const max = Math.max(...rows.map((row) => row.value));
  const number = (value: number) => format.number(value, { maximumSignificantDigits: 3 });
  const nameOf = (input: (typeof rows)[number]["input"]) =>
    by === "length" ? t(input.length as "short" | "medium" | "long")
      : by === "model" ? models.find((model) => model.id === input.model)!.name.replace("Native", t("ownServer")).replace(" · published median", "")
      : places.find((place) => place.code === input.country)!.name;
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <output aria-atomic="true" className="block text-xl font-semibold tabular-nums">
            {t(by)} · {t("ratio", { ratio: number(ratio) })}
          </output>
          <dl className="mt-4 grid gap-3 text-sm tabular-nums">
            {rows.map((row) => (
              <div key={row.input[by]}>
                <div className="flex flex-wrap justify-between gap-x-2">
                  <dt>{nameOf(row.input)}{row.selected && ` · ${t("start")}`}</dt>
                  <dd>{number(row.value)} {by === "country" ? "g CO₂e" : "Wh"}</dd>
                </div>
                <span aria-hidden className="mt-1 block h-3 rounded-sm bg-[var(--learn-lime)]" style={{ width: `${(row.value / max) * 100}%` }} />
              </div>
            ))}
          </dl>
          <div className="mt-4 text-sm">{t("note")}</div>
        </>
      }
    >
      {ranked.map((row, index) => (
        <Choice key={row.by} action={row.by} aria-pressed={by === row.by} onClick={() => setBy(row.by)}>
          {index + 1}. {t(row.by)}
        </Choice>
      ))}
    </Scene>
  );
}
