"use client";

import { FanIcon, DropletsIcon, WindIcon } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { cn } from "cn";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { axis, margin, tip } from "./chart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LabeledSlider } from "@/features/lesson/parts";
import { Choice, Row } from "./activity";
import { audioLab, coolingBalance, dailyEnergy, rackHeat, replacement } from "./infrastructure";
import { Scene } from "./scene";
import { readNumber } from "./typed-number";

export function PowerDayScene() {
  const t = useTranslations("Activity.infrastructure");
  const [hours, setHours] = useState(8);
  const { active, idle, total } = dailyEnergy(hours);
  const day = Array.from({ length: 25 }, (_, hour) => ({ hour, power: hour < hours ? 5 : 1 }));
  return (
    <Scene
      label={t("day")}
      stage={
        <>
          <div role="status" className="flex flex-wrap items-baseline justify-between gap-2">
            <span>{t("daily")}</span>
            <strong className="text-title text-highlight tabular-nums">{total} kWh</strong>
          </div>
          <div className="h-52 cursor-pointer select-none" aria-hidden>
            <ResponsiveContainer>
              <AreaChart data={day} margin={margin} onClick={({ activeLabel }) => activeLabel !== undefined && setHours(Number(activeLabel))}>
                <CartesianGrid stroke="var(--night-muted)" strokeOpacity={0.25} vertical={false} />
                <XAxis {...axis} dataKey="hour" domain={[0, 24]} ticks={[0, 6, 12, 18, 24]} unit=" h" />
                <YAxis {...axis} domain={[0, 5]} ticks={[1, 3, 5]} unit=" kW" width={52} />
                <Tooltip {...tip} formatter={(value) => `${value} kW`} labelFormatter={(hour) => `${hour} h`} />
                <Area dataKey="power" type="stepAfter" stroke="var(--night-foreground)" strokeWidth={2} fill="var(--highlight)" fillOpacity={0.6} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="text-sm tabular-nums">
            <Row label={t("active")}>5 kW × {hours} h = {active} kWh</Row>
            <Row label={t("idle")}>1 kW × {idle} h = {idle} kWh</Row>
          </div>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("hours")} text={`${hours} h`} min={0} max={24} step={1} value={hours} onChange={setHours} />
      </div>
    </Scene>
  );
}

export function HeatRackScene() {
  const t = useTranslations("Activity.infrastructure");
  const format = useFormatter();
  const [power, setPower] = useState(42);
  const [flow, setFlow] = useState(45);
  const { rise, outlet, overLimit } = rackHeat(power, flow);
  const temperature = (value: number) => `${format.number(value, { maximumFractionDigits: 1 })} °C`;
  return (
    <Scene
      label={t("heat")}
      stage={
        <>
          <div className="flex justify-between gap-2 text-sm tabular-nums">
            <span>{t("inlet")} · 20 °C</span>
            <strong className="text-highlight">{t("outlet")} · {temperature(outlet)}</strong>
          </div>
          <svg aria-hidden viewBox="0 0 280 144" className="mx-auto w-full max-w-md">
            <g strokeWidth={flow / 8} fill="none">
              <path d="M6 20H46Q58 20 58 32V104Q58 116 70 116H96" stroke="var(--night-muted)" />
              <path d="M184 28H272" stroke="var(--highlight)" />
            </g>
            <path d="M78 105L94 116L78 127Z" fill="var(--night-muted)" />
            <path d="M258 17L276 28L258 39Z" fill="var(--highlight)" />
            <rect x="94" y="6" width="92" height="132" rx="6" fill="var(--series-a)" />
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i} transform={`translate(101 ${13 + 20 * i})`}>
                <rect width="78" height="16" rx="2" fill="var(--night)" />
                <rect x="6" y="5" width={power * 0.8} height="6" rx="2" fill="var(--highlight)" />
                <circle cx="69" cy="8" r="2" fill="var(--night-foreground)" />
              </g>
            ))}
          </svg>
          <div role="status">
            <Row label={t("rise")}>{temperature(rise)}</Row>
            <p className="mt-2 text-sm text-night-muted">{t(overLimit ? "over" : "under")}</p>
          </div>
        </>
      }
    >
      <div className="grid w-full gap-2">
        <LabeledSlider label={t("power")} text={`${power} kW`} min={21} max={63} step={7} value={power} onChange={setPower} />
        <LabeledSlider label={t("flow")} text={`${flow} L/${t("min")}`} min={30} max={120} step={5} value={flow} onChange={setFlow} />
      </div>
    </Scene>
  );
}

export function CoolingTowerScene() {
  const t = useTranslations("Activity.infrastructure");
  const format = useFormatter();
  const [kind, setKind] = useState<"dry" | "closed" | "tower">("tower");
  const [hot, setHot] = useState(false);
  const { intake, evaporated, returned, wue, electricity } = coolingBalance(kind, hot);
  const Icon = kind === "dry" ? FanIcon : kind === "closed" ? DropletsIcon : WindIcon;
  return (
    <Scene
      label={t("cooling")}
      stage={
        <div className="text-sm tabular-nums" role="status">
          <p className="text-center">{t("evaporated")} <strong>{format.number(evaporated)} L</strong></p>
          <svg viewBox="0 0 280 124" className="mx-auto w-full max-w-md" aria-hidden>
            {kind === "tower" ? (
              <>
                <g stroke="var(--highlight)" strokeWidth={evaporated / 900} fill="none" strokeLinecap="round">
                  {[120, 140, 160].map((x) => <path key={x} d={`M${x} 29c-13 -10 10 -14 0 -25`} />)}
                </g>
                <path d="M110 38H170Q160 74 190 115H90Q120 74 110 38Z" fill="var(--night-muted)" />
                <path d="M8 94H105" stroke="var(--highlight)" strokeWidth={intake / 300} />
                <path d="M175 94H264" stroke="var(--highlight)" strokeWidth={returned / 300} />
                <path d="M82 80L104 94L82 108Z M258 86L274 94L258 102Z" fill="var(--highlight)" />
              </>
            ) : (
              <rect x="101" y="36" width="78" height="78" rx="15" fill="var(--night-muted)" />
            )}
            <Icon x="124" y="59" width="32" height="32" className="text-night" />
          </svg>
          <div className="mb-4 grid grid-cols-2 gap-2">
            <p>{t("intake")}<strong className="block text-lg">{format.number(intake)} L</strong></p>
            <p className="text-right">{t("returned")}<strong className="block text-lg">{format.number(returned)} L</strong></p>
          </div>
          <Row label="WUE">{format.number(wue)} L/kWh</Row>
          <Row label={t("electricity")}>{electricity} kWh</Row>
          <p className="mt-3 text-night-muted">{t(`${kind}Note` as const)}</p>
        </div>
      }
    >
      <fieldset className="w-full min-w-0">
        <legend className="mb-2 font-medium">{t("system")}</legend>
        <div className="flex flex-wrap gap-2">
          {(["dry", "closed", "tower"] as const).map((item) => (
            <Choice key={item} action={item} aria-pressed={kind === item} onClick={() => setKind(item)}>{t(item)}</Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">{t("weather")}</legend>
        <div className="flex gap-2">
          {(["mild", "hot"] as const).map((item) => (
            <Choice key={item} action={item} aria-pressed={hot === (item === "hot")} onClick={() => setHot(item === "hot")}>{t(item)}</Choice>
          ))}
        </div>
      </fieldset>
    </Scene>
  );
}

export function ReplacementScene() {
  const t = useTranslations("Activity.infrastructure");
  const format = useFormatter();
  const [country, setCountry] = useState<"IDN" | "SWE">("IDN");
  const [saved, setSaved] = useState(3000);
  const [production, setProduction] = useState(1500);
  const { keep, replace, intensity, avoided, years } = replacement(country, saved, production);
  const horizon = years <= 2 ? 2 : years <= 5 ? 5 : years <= 20 ? 20 : 100;
  const max = keep(horizon);
  const lines = Array.from({ length: 21 }, (_, step) => {
    const year = (horizon * step) / 20;
    return { year, keep: keep(year), replace: replace(year) };
  });
  const number = (value: unknown) => format.number(Number(value), { maximumFractionDigits: 1 });
  return (
    <Scene
      label={t("replacement")}
      stage={
        <div className="text-sm tabular-nums">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="flex items-center gap-2"><span className="w-6 border-t-2 border-dashed" />{t("keep")}</span>
            <span className="flex items-center gap-2 text-highlight"><span className="w-6 border-t-2" />{t("replace")}</span>
          </div>
          <p aria-hidden>kg CO₂e</p>
          <div className="h-52" aria-hidden>
            <ResponsiveContainer>
              <LineChart data={lines} margin={margin}>
                <XAxis {...axis} dataKey="year" domain={[0, horizon]} />
                <YAxis {...axis} domain={[0, max]} tickFormatter={number} width={60} />
                <Tooltip {...tip} formatter={number} labelFormatter={(year) => `${number(year)} ${t("years")}`} />
                <Line name={t("keep")} dataKey="keep" stroke="var(--night-muted)" strokeWidth={2} strokeDasharray="6 4" dot={false} animationDuration={250} />
                <Line name={t("replace")} dataKey="replace" stroke="var(--highlight)" strokeWidth={3} dot={false} animationDuration={250} />
                <ReferenceDot x={years} y={keep(years)} r={5} fill="var(--highlight)" stroke="var(--night)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div role="status">
            <Row label={t(country)}>{format.number(intensity)} g CO₂e/kWh</Row>
            <Row label={t("avoided")}>{format.number(avoided)} kg CO₂e</Row>
            <div className="mt-2 text-base text-highlight">
              <Row label={t("parity")}>{format.number(years, { maximumFractionDigits: 2 })} {t("years")}</Row>
            </div>
          </div>
        </div>
      }
    >
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">{t("country")}</legend>
        <div className="flex gap-2">
          {(["IDN", "SWE"] as const).map((code) => (
            <Choice key={code} action={code} aria-pressed={country === code} onClick={() => setCountry(code)}>{t(code)}</Choice>
          ))}
        </div>
      </fieldset>
      <div className="grid w-full gap-2">
        <LabeledSlider label={t("saved")} text={`${format.number(saved)} kWh`} min={1000} max={5000} step={500} value={saved} onChange={setSaved} />
        <LabeledSlider label={t("production")} text={`${format.number(production)} kg CO₂e`} min={500} max={3000} step={100} value={production} onChange={setProduction} />
      </div>
    </Scene>
  );
}

export function AudioLabScene() {
  const t = useTranslations("Activity.infrastructure");
  const id = useId();
  const [lanes, setLanes] = useState(4);
  const [draft, setDraft] = useState("");
  const [checked, setChecked] = useState(false);
  const { rounds, water } = audioLab(lanes);
  const answer = readNumber(draft);
  return (
    <Scene
      label={t("lab")}
      stage={
        <>
          <Row label={t("rounds")}>{rounds}</Row>
          <div className="my-4 grid gap-1" style={{ gridTemplateColumns: `repeat(${lanes}, minmax(0, 1fr))` }} aria-hidden>
            {Array.from({ length: rounds * lanes }, (_, index) => (
              <span key={index} className={cn("rounded-md text-center text-sm font-semibold tabular-nums",
                index >= 24 ? "bg-night-foreground/10" : index < 4 * lanes ? "bg-highlight text-night" : "bg-night-foreground/30"
              )}>{index < 24 ? index + 1 : "·"}</span>
            ))}
          </div>
          <p role="status">{t(rounds > 4 ? "few" : lanes > 6 ? "many" : "fit")}</p>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider label={t("lanes")} text={String(lanes)} min={1} max={8} step={1} value={lanes} onChange={setLanes} />
      </div>
      <form className="flex w-full flex-wrap items-center gap-3" onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}>
        <label className="w-full font-medium" htmlFor={id}>{t("water")}</label>
        <Input id={id} inputMode="decimal" className="w-28 text-base" autoComplete="off" value={draft} onChange={(event) => {
          setDraft(event.target.value);
          setChecked(false);
        }} />
        <Button type="submit" disabled={answer === undefined}>{t("check")}</Button>
        <p className="w-full empty:hidden" role="status">{checked && t(answer === water ? "correct" : "retry")}</p>
      </form>
    </Scene>
  );
}
