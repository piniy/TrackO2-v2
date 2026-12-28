"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { LabeledSlider } from "@/features/lesson/parts";
import { Bars } from "./activity";
import { clips, experiments, type ExperimentModel, type ExperimentName } from "./experiments";

/** Something to explore. Unlike `Activity`, it never completes the lesson. */
export function Board({ stage, children }: { stage: ReactNode; children: ReactNode }) {
  return (
    <Card className="study-activity mt-5 gap-4 p-3 text-base ring-0 sm:p-5">
      <div className="study-stage grid min-w-0 gap-3 rounded-xl p-4 sm:p-5">{stage}</div>
      {children}
    </Card>
  );
}

export function Experiment({ name }: { name: ExperimentName }) {
  // Each model has its own labels, so the keys are only known at run time.
  const t = useTranslations("Activity.experiment") as unknown as (
    key: string,
    values?: Record<string, number>,
  ) => string;
  const formatter = useFormatter();
  const format = (value: number) => formatter.number(value, { maximumFractionDigits: 2 });
  const { slider, setting, unit, max, bars, formula, note }: ExperimentModel = experiments[name];
  const [n, setN] = useState(slider.start);
  const text = (key: string, values?: Record<string, number>) => t(`${name}.${key}`, values);
  const rows = bars(n).map(([key, value]) => ({ name: text(key), value, label: `${format(value)} ${unit}` }));
  const { min, max: most, step } = slider;

  return (
    <Board
      stage={
        <>
          {rows.length > 0 && <Bars max={max} rows={rows} />}
          {name === "parallel" && <Lanes count={n} />}
          <div role="status">
            {formula && <p className="font-semibold tabular-nums">{formula(n, format)}</p>}
            {note && <p>{text(...note(n))}</p>}
          </div>
        </>
      }
    >
      <LabeledSlider label={text("title")} text={setting?.(n) ?? format(n)} value={n} min={min} max={most} step={step} onChange={setN} />
    </Board>
  );
}

/** One row per round. The result is written out below it. */
function Lanes({ count }: { count: number }) {
  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }} aria-hidden>
      {Array.from({ length: clips }, (_, index) => (
        <span key={index} className="rounded-lg bg-card py-1 text-center font-semibold tabular-nums">
          {index + 1}
        </span>
      ))}
    </div>
  );
}
