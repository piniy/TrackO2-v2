"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { counted, stages, type Stage } from "./lifecycle";
import { Scene } from "./scene";

const colors = { embodied: "bg-[var(--learn-sun)]", dynamic: "bg-series-b", idle: "bg-series-a" };

export function BloomStagesScene() {
  const t = useTranslations("Activity.lifecycle");
  const format = useFormatter();
  const [chosen, setChosen] = useState<Stage[]>(["dynamic"]);
  const { tonnes, share } = counted(chosen);
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <div aria-hidden className="flex h-8 overflow-hidden rounded-md">
            {stages.map((stage) => (
              <span key={stage.key} style={{ flex: stage.tonnes }} className={chosen.includes(stage.key) ? colors[stage.key] : "bg-current opacity-15"} />
            ))}
          </div>
          <output aria-atomic="true" className="mt-4 block text-xl font-semibold tabular-nums">
            {t("counted", { tonnes: format.number(tonnes), share: format.number(share) })}
          </output>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="grid w-full gap-2">
        {stages.map((stage) => (
          <div key={stage.key} className="flex min-h-11 items-center gap-3">
            <Switch id={`stage-${stage.key}`} checked={chosen.includes(stage.key)}
              onCheckedChange={(on) => setChosen(on ? [...chosen, stage.key] : chosen.filter((key) => key !== stage.key))} />
            <span aria-hidden className={`size-3 shrink-0 rounded-sm ${colors[stage.key]}`} />
            <label htmlFor={`stage-${stage.key}`} className="flex flex-1 flex-wrap justify-between gap-x-2">
              <span>{t(stage.key)}</span>
              <span className="tabular-nums">{format.number(stage.tonnes)} t</span>
            </label>
          </div>
        ))}
      </div>
    </Scene>
  );
}
