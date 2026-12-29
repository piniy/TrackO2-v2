"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { CartesianGrid, Line, LineChart, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { axis, margin, tip } from "./chart";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { LabeledSlider } from "@/features/lesson/parts";
import { matrix, matrixRound, speedup } from "./processor";
import { Scene } from "./scene";

export function MatrixScene() {
  const t = useTranslations("Activity.processor");
  const [units, setUnits] = useState(4);
  const [round, setRound] = useState(1);
  const { start, rounds, values } = matrixRound(units, round);
  const cell = matrix[start];
  const end = start + values.length;
  return (
    <Scene
      label={t("matrix")}
      stage={
        <div className="mx-auto max-w-sm tabular-nums">
          <div className="mb-3 flex justify-between gap-2 text-sm">
            <span>{t("round", { round, rounds })}</span>
            <span>{t("filled", { end })}</span>
          </div>
          <div className="grid grid-cols-8 gap-1" aria-hidden>
            {matrix.map(({ value }, index) => (
              <span
                key={index}
                className={cn(
                  "grid aspect-square place-items-center rounded-md text-sm font-semibold",
                  index < start ? "bg-night-foreground/20" : index < end ? "bg-highlight text-night" : "bg-night-foreground/5",
                )}
              >
                {index < end ? value : "·"}
              </span>
            ))}
          </div>
          <div className="mt-4" role="status" aria-atomic="true">
            <p className="text-sm">{t("first", { row: cell.row, column: cell.column })}</p>
            <p className="text-lg font-bold">{cell.row} × 3 + 2 × {cell.column} = {cell.value}</p>
            <p className="sr-only">{t("results", { round, rounds, values: values.join(", ") })}</p>
          </div>
        </div>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("units")} text={String(units)} min={1} max={16} step={1} value={units}
          onChange={(value) => { setUnits(value); setRound(1); }} />
      </div>
      <Button onClick={() => setRound(round === rounds ? 1 : round + 1)}>
        {t(round === rounds ? "again" : "next")}
      </Button>
      <Button variant="secondary" onClick={() => setRound(round === rounds ? round - 1 : rounds)}>
        {t(round === rounds ? "previous" : "last")}
      </Button>
    </Scene>
  );
}

const curve = Array.from({ length: 64 }, (_, i) => ({ units: i + 1, speed: speedup(0.8, i + 1) }));

export function SpeedScene() {
  const t = useTranslations("Activity.processor");
  const format = useFormatter();
  const [units, setUnits] = useState(4);
  const factor = format.number(speedup(0.8, units), { maximumFractionDigits: 2 });
  return (
    <Scene
      label={t("curve")}
      stage={
        <>
          <div role="status" className="flex items-baseline justify-between gap-2">
            <span>{t("factor", { units })}</span>
            <strong className="text-title tabular-nums text-highlight">{factor}×</strong>
          </div>
          <div className="h-52" aria-hidden>
            <ResponsiveContainer>
              <LineChart data={curve} margin={margin} onClick={({ activeLabel }) => activeLabel !== undefined && setUnits(Number(activeLabel))}>
                <CartesianGrid stroke="var(--night-muted)" strokeOpacity={0.25} vertical={false} />
                <XAxis {...axis} dataKey="units" domain={[1, 64]} ticks={[1, 16, 32, 48, 64]} />
                <YAxis {...axis} domain={[0, 5]} ticks={[1, 3, 5]} unit="×" />
                <ReferenceLine y={5} stroke="var(--night-muted)" strokeDasharray="4 4" />
                <Tooltip
                  {...tip}
                  formatter={(value) => `${format.number(Number(value), { maximumFractionDigits: 2 })}×`}
                  labelFormatter={(n) => t("factor", { units: Number(n) })}
                />
                <Line dataKey="speed" stroke="var(--highlight)" strokeWidth={3} dot={false} isAnimationActive={false} />
                <ReferenceDot x={units} y={speedup(0.8, units)} r={6} fill="var(--highlight)" stroke="var(--night)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm">{t("limit")}</p>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("units")} text={String(units)} min={1} max={64} step={1} value={units} onChange={setUnits} />
      </div>
    </Scene>
  );
}
