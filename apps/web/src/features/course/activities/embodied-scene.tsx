"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LabeledSlider } from "@/features/lesson/parts";
import { allocate, parts, total } from "./embodied";
import { Scene } from "./scene";

const colors = { chips: "bg-series-b", hardware: "bg-[var(--learn-sun)]", transport: "bg-series-a", building: "bg-[var(--learn-lime)]" };
const initial = { years: 4, percent: 10 };

export function ServerShareScene() {
  const t = useTranslations("Activity.embodied");
  const shared = useTranslations("Activity.shared");
  const format = useFormatter();
  const [use, setUse] = useState(initial);
  const { perYear, yours } = allocate(use.years, use.percent);
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <div aria-hidden className="flex h-8 overflow-hidden rounded-md">
            {parts.map(({ key, kg }) => <span key={key} className={colors[key]} style={{ flex: kg }} />)}
          </div>
          <dl className="my-4 grid gap-2 text-sm tabular-nums">
            {parts.map(({ key, kg }) => (
              <div key={key} className="flex flex-wrap items-center justify-between gap-x-2">
                <dt className="flex items-center gap-2">
                  <span aria-hidden className={`size-3 shrink-0 rounded-sm ${colors[key]}`} />
                  {t(key)}
                </dt>
                <dd>{format.number(kg)} kg CO₂e</dd>
              </div>
            ))}
          </dl>
          <output aria-atomic="true" className="block font-semibold tabular-nums">
            {format.number(total)} kg ÷ {use.years} = {format.number(perYear)} kg CO₂e
            <span className="mt-2 block text-xl">{t("yours", { kg: format.number(yours) })}</span>
          </output>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="grid w-full min-w-0 gap-2">
        <LabeledSlider label={t("lifetime")} text={t("years", { n: use.years })} min={1} max={8} step={1} value={use.years}
          onChange={(years) => setUse({ ...use, years })} />
        <LabeledSlider label={t("share")} text={`${use.percent}%`} min={1} max={100} step={1} value={use.percent}
          onChange={(percent) => setUse({ ...use, percent })} />
      </div>
      <Button variant="outline" onClick={() => setUse(initial)}>{shared("reset")}</Button>
    </Scene>
  );
}
