"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LabeledSlider } from "@/features/lesson/parts";
import { changeShare, factors, initialMix, mixImpact, sources } from "./power-mix";
import { Scene } from "./scene";

const colors = { coal: "bg-series-b", gas: "bg-[var(--learn-sun)]", hydro: "bg-series-a", solar: "bg-[var(--learn-lime)]" };
const taskKWh = 2;

export function PowerMixScene() {
  const t = useTranslations("Activity.powerMix");
  const shared = useTranslations("Activity.shared");
  const format = useFormatter();
  const [mix, setMix] = useState(initialMix);
  const { intensity, grams } = mixImpact(mix, taskKWh);
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <div className="flex h-8 overflow-hidden rounded-md" aria-hidden>
            {sources.map(key => (
              <span key={key} className={colors[key]} style={{ width: mix[key] + "%" }} />
            ))}
          </div>
          <dl className="my-4 grid gap-2 text-sm tabular-nums">
            {sources.map(key => (
              <div key={key} className="flex flex-wrap items-center justify-between gap-x-2">
                <dt className="flex items-center gap-2">
                  <span aria-hidden className={`size-3 shrink-0 rounded-sm ${colors[key]}`} />
                  {t(key)} · {mix[key]}%
                </dt>
                <dd>{format.number(mix[key] * factors[key] / 100)} g CO₂e/kWh</dd>
              </div>
            ))}
          </dl>
          <output aria-atomic="true" className="block font-semibold tabular-nums">
            {t("intensity")} · {format.number(intensity)} g CO₂e/kWh
            <span className="mt-2 block text-xl">{taskKWh} kWh × {format.number(intensity)} g CO₂e/kWh = {format.number(grams)} g CO₂e</span>
          </output>
        </>
      }
    >
      <div className="grid w-full min-w-0 gap-2 sm:grid-cols-2 sm:gap-x-6">
        {sources.map(key => (
          <LabeledSlider
            key={key}
            label={t(key) + " · " + factors[key] + " g CO₂e/kWh"}
            text={mix[key] + "%"}
            min={0}
            max={100}
            step={5}
            value={mix[key]}
            onChange={value => setMix(previous => changeShare(previous, key, value))}
          />
        ))}
      </div>
      <Button variant="outline" onClick={() => setMix(initialMix)}>{shared("reset")}</Button>
    </Scene>
  );
}
