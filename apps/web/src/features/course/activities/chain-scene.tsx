"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { LabeledSlider } from "@/features/lesson/parts";
import { chain } from "./chain";
import { Scene } from "./scene";

export function ChainScene() {
  const t = useTranslations("Activity.chain");
  const format = useFormatter();
  const [accuracy, setAccuracy] = useState(98);
  const [steps, setSteps] = useState(5);
  const percent = (value: number) => format.number(value / 100, { style: "percent", maximumFractionDigits: 1 });
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <output aria-atomic="true" className="block text-xl font-semibold tabular-nums">
            {t("result", { percent: percent(chain(accuracy, steps)) })}
          </output>
          <ol aria-hidden className="mt-4 flex h-32 items-end gap-px">
            {Array.from({ length: steps }, (_, index) => (
              <li key={index} className="flex-1 bg-[var(--learn-lime)]" style={{ height: `${chain(accuracy, index + 1)}%` }} />
            ))}
          </ol>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="grid w-full gap-4">
        <LabeledSlider label={t("accuracy")} text={percent(accuracy)} min={80} max={100} step={1} value={accuracy} onChange={setAccuracy} />
        <LabeledSlider label={t("steps")} text={format.number(steps)} min={1} max={40} step={1} value={steps} onChange={setSteps} />
      </div>
    </Scene>
  );
}
