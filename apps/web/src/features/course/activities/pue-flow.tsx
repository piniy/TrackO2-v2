"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { LabeledSlider } from "@/features/lesson/parts";
import { Choice } from "./activity";
import { facilityEnergy } from "./pue";
import { Scene } from "./scene";

const itKwh = 600;

export function PueDiagram() {
  const t = useTranslations("Activity.pue");
  const format = useFormatter();
  const [hundredths, setHundredths] = useState(125);
  const { total, overhead } = facilityEnergy(itKwh, hundredths / 100);
  const ratio = (n: number) => format.number(n / 100, { minimumFractionDigits: 2 });
  const energy = (n: number) => `${format.number(n, { maximumFractionDigits: 0 })} kWh`;
  // Each SVG unit represents 6 kWh. The input stays centered as the split moves.
  const width = overhead / 6;
  const split = 140 + (100 - width) / 2;
  return (
    <Scene
      label={t("title")}
      stage={
        <div className="tabular-nums" role="status" aria-atomic="true">
          <p className="text-center text-sm">{t("total")}</p>
          <p className="text-center text-title font-bold">{energy(total)}</p>
          <svg className="mx-auto my-3 w-full max-w-md" viewBox="0 0 280 112" aria-hidden>
            <path fill="var(--highlight)" d={`M${split - 100} 0 h100 v18 C${split} 60 120 52 120 94 v18 H20 V94 C20 52 ${split - 100} 60 ${split - 100} 18 Z`} />
            {width > 0 && (
              <path fill="var(--series-a)" d={`M${split} 0 h${width} v18 C${split + width} 60 ${210 + width / 2} 52 ${210 + width / 2} 94 v18 h${-width} V94 C${210 - width / 2} 52 ${split} 60 ${split} 18 Z`} />
            )}
          </svg>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div><p className="font-bold">{energy(itKwh)}</p><p className="text-sm">{t("it")}</p></div>
            <div><p className="font-bold">{energy(overhead)}</p><p className="text-sm">{t("support")}</p></div>
          </div>
        </div>
      }
    >
      <div className="w-full">
        <LabeledSlider label="PUE" text={ratio(hundredths)} min={100} max={200} step={1} value={hundredths} onChange={setHundredths} />
      </div>
      {[100, 109, 150, 200].map((n) => (
        <Choice key={n} action={String(n)} aria-pressed={hundredths === n} onClick={() => setHundredths(n)}>
          {ratio(n)}
        </Choice>
      ))}
    </Scene>
  );
}
