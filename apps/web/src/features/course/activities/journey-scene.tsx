"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "cn";
import { LabeledSlider } from "@/features/lesson/parts";
import { Choice } from "./activity";
import { promptJourney } from "./journey";
import { Scene } from "./scene";

const stations = ["device", "network", "router", "queue", "prefill", "decode"] as const;

export function JourneyScene() {
  const t = useTranslations("Activity.journey");
  const format = useFormatter();
  const [users, setUsers] = useState(5);
  const [batch, setBatch] = useState(4);
  const [active, setActive] = useState(0);
  const { occupied, wait, times } = promptJourney(users, batch);
  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <div className="flex justify-between gap-2 text-sm text-night-muted">
            <span>{t("title")}</span>
            <span>{t("elapsed")}</span>
          </div>
          <div className="relative mt-2">
            <div aria-hidden className="absolute inset-y-6 left-2 w-0.5 bg-night-foreground/30" />
            <div
              aria-hidden
              className="pointer-events-none absolute left-2 top-0 grid h-12 -translate-x-1/2 place-items-center motion-safe:transition-transform motion-safe:duration-200"
              style={{ transform: `translateY(${active * 100}%)` }}
            >
              <span className="size-4 rounded-full bg-highlight ring-4 ring-night" />
            </div>
            {stations.map((station, i) => (
              <button
                key={station}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className="flex h-12 w-full items-center justify-between gap-2 rounded-md pl-7 text-left text-sm focus-visible:outline-2 focus-visible:outline-highlight aria-pressed:font-bold aria-pressed:text-highlight sm:text-base"
              >
                <span>{t(station)}</span>
                <span className="shrink-0 tabular-nums">{format.number(times[i])} ms</span>
              </button>
            ))}
          </div>
          <p className="mt-2 min-h-16 text-sm" aria-live="polite">{t(`${stations[active]}Info` as const)}</p>
          <div className="mt-3 flex gap-1" aria-hidden>
            {Array.from({ length: batch }, (_, i) => (
              <span key={i} className={cn("h-4 flex-1 rounded-sm", i < occupied ? "bg-highlight" : "bg-night-foreground/20")} />
            ))}
          </div>
          <p role="status" className="mt-2 text-sm tabular-nums">
            {t("slots", { occupied, batch, wait: format.number(wait), first: format.number(times[4]) })}
          </p>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("users")} text={String(users)} value={users} min={1} max={16} step={1} onChange={setUsers} />
      </div>
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">{t("batch")}</legend>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 4, 8].map((size) => (
            <Choice key={size} action={String(size)} aria-pressed={batch === size} onClick={() => setBatch(size)}>
              {size}
            </Choice>
          ))}
        </div>
      </fieldset>
    </Scene>
  );
}
