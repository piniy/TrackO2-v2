"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { LabeledSlider } from "@/features/lesson/parts";
import { overflowDays, volumes } from "./capacity";
import { Scene } from "./scene";

const max = 30;

export function CapacityScene() {
  const t = useTranslations("Activity.capacity");
  const [capacity, setCapacity] = useState(18);
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <ol className="flex h-40 items-end gap-2 tabular-nums">
            {volumes.map((volume, day) => (
              <li key={day} className="relative flex h-full flex-1 flex-col justify-end text-center text-xs">
                <span>{volume}</span>
                <span aria-hidden className={`block rounded-t-sm ${volume > capacity ? "bg-[var(--learn-sun)]" : "bg-[var(--learn-lime)]"}`} style={{ height: `${(volume / max) * 85}%` }} />
                <span aria-hidden className="absolute inset-x-0 border-t-2 border-dashed border-current" style={{ bottom: `${(capacity / max) * 85}%` }} />
              </li>
            ))}
          </ol>
          <div aria-hidden className="mt-1 flex gap-2 text-xs">
            {volumes.map((_, day) => <span key={day} className="flex-1 text-center">{t("day", { n: day + 1 })}</span>)}
          </div>
          <output aria-atomic="true" className="mt-4 block text-xl font-semibold">{t("overflow", { n: overflowDays(capacity) })}</output>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("capacity")} text={`${capacity} kg`} min={12} max={max} step={1} value={capacity} onChange={setCapacity} />
      </div>
    </Scene>
  );
}
