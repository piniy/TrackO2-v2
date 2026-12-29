"use client";

import { Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { carbonUnits, energyUnits, useFormats } from "@/features/calculator/format";
import { totalsFor } from "@/features/usage/usage";
import { demoRecord } from "./demo";

const steps = ["chat", "count", "popup", "dashboard"] as const;
const stepTime = 4000;
// Example history for the dashboard: today, 3 days ago and 20 days ago.
const exampleNow = Date.UTC(2026, 11, 29, 12);
const history = [0, 3, 20].map((days) => ({ ...demoRecord, time: exampleNow - days * 86_400_000 }));

const rise = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } };

function Chat() {
  const t = useTranslations("Extension");
  const words = t("reply").match(/[\u4e00-\u9fff]|[^\s\u4e00-\u9fff]+\s*/g) ?? [];

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <motion.p {...rise} className="self-end rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
        {t("prompt")}
      </motion.p>
      <p className="rounded-2xl border bg-card px-4 py-3">
        {words.map((word, index) => (
          <motion.span key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + index * 0.12 }}>
            {word}
          </motion.span>
        ))}
      </p>
    </div>
  );
}

function Count() {
  const t = useTranslations("Extension");

  return (
    <div className="w-full max-w-md text-center">
      <div aria-hidden className="mx-auto mb-4 flex h-20 items-end justify-center gap-1.5">
        {[40, 70, 55, 90, 65, 80, 45, 75, 60].map((height, index) => (
          <motion.span
            key={index}
            className="w-3 origin-bottom rounded-full bg-primary"
            style={{ height: `${height}%` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: index * 0.1 }}
          />
        ))}
      </div>
      <motion.dl {...rise} transition={{ delay: 1 }} className="flex justify-center gap-8 rounded-xl border bg-card p-4">
        {[
          [t("model"), "GPT-4o"],
          [t("length"), t("medium")],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </motion.dl>
      <p className="mt-3 text-sm text-muted-foreground">{t("discarded")}</p>
    </div>
  );
}

/** Same rows as the extension's popup. */
function Popup() {
  const t = useTranslations("Extension");
  const usage = useTranslations("Usage");
  const format = useFormats();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="w-72 origin-top-right rounded-xl border bg-background p-3 shadow-lg"
    >
      <p className="mb-3 text-lg font-semibold text-primary">{t("popupTitle")}</p>
      <dl className="rounded-lg bg-card px-3">
        {[
          [usage("replies"), format.exact(1)],
          [usage("energy"), format.amount(demoRecord.energy, energyUnits)],
          [usage("carbon"), format.amount(demoRecord.carbon, carbonUnits)],
        ].map(([label, value], index) => (
          <motion.div
            key={label}
            {...rise}
            transition={{ delay: 0.4 + index * 0.35 }}
            className="flex justify-between gap-3 py-2"
          >
            <dt>{label}</dt>
            <dd className="font-bold">{value}</dd>
          </motion.div>
        ))}
      </dl>
    </motion.div>
  );
}

/** The three totals of the profile's tracker, on its glass panels. */
function Dashboard() {
  const usage = useTranslations("Usage");
  const format = useFormats();

  return (
    <div className="glass-scene grid w-full gap-3 rounded-2xl p-4 sm:grid-cols-3">
      {([["today", 1], ["week", 7], ["month", 30]] as const).map(([period, days]) => {
        const totals = totalsFor(history, exampleNow, days);
        return (
          <div key={period} className="glass rounded-xl p-4">
            <p className="text-sm font-semibold">{usage(period)}</p>
            <p className="mt-1 text-lg font-bold text-primary tabular-nums">{format.amount(totals.energy, energyUnits)}</p>
            <p className="text-sm tabular-nums">{format.amount(totals.carbon, carbonUnits)}</p>
          </div>
        );
      })}
    </div>
  );
}

const scenes = { chat: Chat, count: Count, popup: Popup, dashboard: Dashboard };
const addresses = { chat: "chatgpt.com", count: "chatgpt.com", popup: "chatgpt.com", dashboard: "TraCkO₂" };

export function DemoPlayer() {
  const t = useTranslations("Extension");
  const still = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame, { amount: 0.5 });
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<boolean>();
  const playing = choice ?? !still;
  const name = steps[step]!;
  const Scene = scenes[name];

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(() => setStep((current) => (current + 1) % steps.length), stepTime);
    return () => window.clearTimeout(timer);
  }, [playing, visible, step]);

  return (
    <div ref={frame} className="overflow-hidden rounded-2xl bg-card shadow-xl shadow-primary/15">
      <div className="flex items-center gap-2 border-b px-4 py-2">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden className="size-3 rounded-full bg-border" />
        ))}
        <span className="mx-auto rounded-full bg-muted px-6 py-1 text-sm text-muted-foreground">{addresses[name]}</span>
      </div>
      <div className="grid min-h-[26rem] place-items-center bg-muted/40 p-4 sm:min-h-72">
        <AnimatePresence mode="wait">
          <motion.div key={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid w-full justify-items-center">
            <Scene />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t p-3">
        <Button variant="secondary" size="icon" aria-label={t(playing ? "pause" : "play")} onClick={() => setChoice(!playing)}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </Button>
        <ol className="flex flex-1 flex-wrap gap-1">
          {steps.map((item, index) => (
            <li key={item}>
              <Button
                variant={index === step ? "default" : "ghost"}
                aria-current={index === step ? "step" : undefined}
                className="h-auto min-h-11 whitespace-normal"
                onClick={() => {
                  setStep(index);
                  setChoice(false);
                }}
              >
                {index + 1}. {t(`steps.${item}`)}
              </Button>
            </li>
          ))}
        </ol>
        <p className="w-full text-sm text-muted-foreground">{t("example")}</p>
      </div>
    </div>
  );
}
