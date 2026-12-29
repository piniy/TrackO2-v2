"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Bar, BarChart, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { axis, margin, tip } from "./chart";
import { Button } from "@/components/ui/button";
import { LabeledSlider } from "@/features/lesson/parts";
import { Scene } from "./scene";
import { curve, readyHour, shiftJob } from "./shift";

const clock = (hour: number) => `${String(hour).padStart(2, "0")}:00`;
const initial = { start: readyHour, hours: 2, deadline: 17 };

export function ShiftJobScene() {
  const t = useTranslations("Activity.shift");
  const shared = useTranslations("Activity.shared");
  const format = useFormatter();
  const [job, setJob] = useState(initial);
  const { start, hours, deadline } = job;
  const { grams, now, end, late } = shiftJob(start, hours, deadline);
  const hourly = curve.map((value, hour) => ({ hour, value }));
  return (
    <Scene
      label={t("label")}
      stage={
        <>
          <div aria-hidden className="h-40 cursor-pointer select-none">
            <ResponsiveContainer>
              <BarChart
                data={hourly}
                margin={margin}
                barCategoryGap={1}
                onClick={({ activeLabel }) =>
                  activeLabel !== undefined &&
                  setJob({ ...job, start: Math.min(24 - hours, Math.max(readyHour, Number(activeLabel))) })
                }
              >
                <XAxis {...axis} type="category" dataKey="hour" ticks={[0, 6, 12, 18, 23]} tickFormatter={clock} />
                <YAxis {...axis} />
                <Tooltip {...tip} cursor={{ fillOpacity: 0.15 }} formatter={(value) => [String(value), "g CO₂e/kWh"]} labelFormatter={(hour) => clock(Number(hour))} />
                <ReferenceLine x={deadline - 1} stroke="var(--learn-sun)" strokeWidth={2} />
                <Bar dataKey="value" isAnimationActive={false}>
                  {hourly.map(({ hour }) => (
                    <Cell key={hour} fill={hour >= start && hour < end ? "var(--learn-lime)" : "var(--night-muted)"} fillOpacity={hour >= start && hour < end ? 1 : 0.45} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <output aria-atomic="true" className="mt-4 block font-semibold tabular-nums">
            {clock(start)}–{clock(end)} · {format.number(grams)} g CO₂e
            <span className="mt-1 block text-sm font-normal">{t("now", { grams: format.number(now) })}</span>
            <span className="mt-1 block text-sm">{t(late ? "late" : "onTime", { deadline: clock(deadline) })}</span>
          </output>
          <div className="mt-3 text-sm">{t("note")}</div>
        </>
      }
    >
      <div className="grid w-full min-w-0 gap-2">
        <LabeledSlider label={t("start")} text={clock(start)} min={readyHour} max={24 - hours} step={1} value={start}
          onChange={(value) => setJob({ ...job, start: value })} />
        <LabeledSlider label={t("duration")} text={t("hours", { n: hours })} min={1} max={4} step={1} value={hours}
          onChange={(value) => setJob({ ...job, hours: value, start: Math.min(start, 24 - value) })} />
        <LabeledSlider label={t("deadline")} text={clock(deadline)} min={readyHour + 4} max={24} step={1} value={deadline}
          onChange={(value) => setJob({ ...job, deadline: value })} />
      </div>
      <Button variant="outline" onClick={() => setJob(initial)}>{shared("reset")}</Button>
    </Scene>
  );
}
