"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Choice } from "./activity";
import { boundaryWh, layers } from "./energy-boundary";
import { Scene } from "./scene";

const colors = ["bg-[var(--learn-lime)]", "bg-series-a", "bg-series-b", "bg-current"];

export function EnergyBoundaryScene() {
  const [limit, setLimit] = useState(0);
  const t = useTranslations("Activity.boundary");
  const format = useFormatter();
  const wh = (value: number) => format.number(value, { minimumFractionDigits: 2 }) + " Wh";
  return (
    <Scene label={t("label")} stage={
      <>
        <output className="block text-xl font-bold tabular-nums">
          {t(layers[limit].key)} · {wh(boundaryWh(limit))}
        </output>
        <div aria-hidden className="my-4 flex h-8 overflow-hidden rounded-md">
          {layers.map(({ key, units }, i) => (
            <span key={key} style={{ flex: units }} className={i <= limit ? colors[i] : "bg-current opacity-15"} />
          ))}
        </div>
        <div className="grid gap-2 text-sm tabular-nums">
          {layers.map(({ key, units, share }, i) => (
            <div key={key} className="flex flex-wrap items-center gap-x-2">
              <span aria-hidden className={`size-3 rounded-sm ${colors[i]}`} />
              <span>{t(`${key}Part` as const)}</span>
              <span className="ml-auto">{wh(units / 100)} · {share}%</span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm">{t("note")}</div>
      </>
    }>
      {layers.map(({ key }, i) => (
        <Choice key={key} action={key} aria-pressed={limit === i} onClick={() => setLimit(i)}>
          {t(key)}
        </Choice>
      ))}
    </Scene>
  );
}
