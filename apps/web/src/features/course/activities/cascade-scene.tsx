"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { LabeledSlider } from "@/features/lesson/parts";
import { cascade, largeWh, smallWh } from "./cascade";
import { Scene } from "./scene";

export function CascadeScene() {
  const t = useTranslations("Activity.cascade");
  const format = useFormatter();
  const [share, setShare] = useState(20);
  const { wh, saving, quality } = cascade(share / 100);
  const number = (value: number) => format.number(value, { maximumFractionDigits: 1 });
  const rows = [
    { key: "quality", text: `${number(quality)}%`, width: quality },
    { key: "energy", text: `${number(wh)} Wh`, width: (wh / (smallWh + largeWh)) * 100 },
  ] as const;
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <dl aria-live="polite" className="grid gap-3 tabular-nums">
            {rows.map((row) => (
              <div key={row.key}>
                <div className="flex justify-between gap-2"><dt>{t(row.key)}</dt><dd>{row.text}</dd></div>
                <span aria-hidden className="mt-1 block h-3 rounded-sm bg-[var(--learn-lime)]" style={{ width: `${row.width}%` }} />
              </div>
            ))}
          </dl>
          <output aria-atomic="true" className="mt-4 block text-xl font-semibold">
            {saving >= 0 ? t("saving", { n: number(saving) }) : t("extra", { n: number(-saving) })}
          </output>
          <div className="mt-3 text-sm">{t("note", { small: smallWh, large: largeWh })}</div>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("share")} text={`${share}%`} min={0} max={100} step={5} value={share} onChange={setShare} />
      </div>
    </Scene>
  );
}
