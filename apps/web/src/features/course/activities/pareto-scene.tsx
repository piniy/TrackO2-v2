"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { LabeledSlider } from "@/features/lesson/parts";
import { options, passing, perAccepted } from "./pareto";
import { Scene } from "./scene";

export function ParetoScene() {
  const t = useTranslations("Activity.pareto");
  const format = useFormatter();
  const [deadline, setDeadline] = useState(20);
  const [quality, setQuality] = useState(30);
  const pass = passing(deadline, quality).toSorted((a, b) => perAccepted(a) - perAccepted(b));
  const number = (value: number) => format.number(value, { maximumFractionDigits: 2 });
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <div aria-hidden className="relative h-48 border-b border-l border-current">
            <span className="absolute inset-x-0 border-t-2 border-dashed border-current" style={{ bottom: `${quality}%` }} />
            {options.map((option) => (
              <span
                key={option.id}
                className={`absolute grid size-7 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full text-sm font-semibold ${pass.includes(option) ? "bg-[var(--learn-lime)] text-primary" : "border border-current opacity-60"}`}
                style={{ left: `${(perAccepted(option) / 11) * 100}%`, bottom: `${option.accept}%` }}
              >
                {option.id}
              </span>
            ))}
          </div>
          <p aria-hidden className="mt-4 text-xs">{t("axes")}</p>
          <ul className="mt-3 grid gap-1 text-sm tabular-nums">
            {options.map((option) => (
              <li key={option.id}>{t("row", { id: option.id, wh: number(perAccepted(option)), accept: option.accept, minutes: option.minutes })}</li>
            ))}
          </ul>
          <output aria-atomic="true" className="mt-3 block text-xl font-semibold">
            {pass.length ? t("best", { id: pass[0].id }) : t("none")}
          </output>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="grid w-full gap-4">
        <LabeledSlider label={t("deadline")} text={t("minutes", { n: deadline })} min={5} max={20} step={1} value={deadline} onChange={setDeadline} />
        <LabeledSlider label={t("quality")} text={`${quality}%`} min={30} max={95} step={5} value={quality} onChange={setQuality} />
      </div>
    </Scene>
  );
}
