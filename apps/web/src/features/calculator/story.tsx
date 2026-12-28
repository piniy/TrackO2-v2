import { Pause, Play, Server } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Tabs } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { calculate, Input, Length, Model } from "@/lib/science/calculator";
import { countries } from "@/lib/science/calculator";
import { energyRange, equivalents } from "@/lib/science/compare";
import { promptTokens } from "@/lib/science/footprint";
import { carbonUnits, energyUnits, useFormats } from "./format";
import { useModelName, usePlaces } from "./selects";

const steps = ["requests", "electricity", "emissions"] as const;
const stepTime = 4200;
const ease = [0.22, 1, 0.36, 1] as const;
const cleanest = countries.reduce((a, b) => (b.cif < a.cif ? b : a));
const dirtiest = countries.reduce((a, b) => (b.cif > a.cif ? b : a));

type Result = ReturnType<typeof calculate>;

/** Lines in the prompt and the answer, in proportion to their tokens. */
const textLines: Record<Length, [prompt: number, answer: number]> = {
  short: [1, 3],
  medium: [4, 4],
  long: [6, 1],
  published: [2, 2],
};

/** One request, from cause to effect: the prompt is sent, the server works, the answer is written. */
function Request({ length, energy }: { length: Length; energy: string }) {
  const t = useTranslations("Calculator");
  const { exact } = useFormats();
  // Without motion everything is there at once.
  const beat = useReducedMotion() ? 0 : 1;
  const tokens = length === "published" ? null : promptTokens[length];
  const [prompt, answer] = textLines[length];
  const bubble = (lines: number, start: number) => (
    <span className="story-bubble">
      {Array.from({ length: lines }, (_, index) => (
        <motion.i
          key={index}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.3 * beat, ease, delay: (start + index * 0.14) * beat }}
        />
      ))}
    </span>
  );
  const wire = (start: number) => (
    <span className="story-wire">
      <motion.i
        initial={{ x: "0%", opacity: 0 }}
        animate={{ x: "100%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 0.6 * beat, ease: "easeInOut", delay: start * beat }}
      />
    </span>
  );
  return (
    <div className="story-request">
      <div>
        {bubble(prompt, 0)}
        <p>
          {tokens && <b>{t("tokenCount", { count: exact(tokens.input) })}</b>}
          {t("read")}
        </p>
      </div>
      {wire(0.6)}
      <div>
        <span className="story-server">
          <motion.i
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 * beat, delay: 1.1 * beat }}
          />
          <Server aria-hidden />
        </span>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 * beat, delay: 1.1 * beat }}
        >
          <b>{energy}</b>
          {t("server")}
        </motion.p>
      </div>
      {wire(1.6)}
      <div>
        {bubble(answer, 2.1)}
        <p>
          {tokens && <b>{t("tokenCount", { count: exact(tokens.output) })}</b>}
          {t("written")}
        </p>
      </div>
    </div>
  );
}

function Electricity({ energy }: { energy: number }) {
  const t = useTranslations("Calculator");
  const { digits, duration } = useFormats();
  const { phoneCharges, lampMinutes } = equivalents(energy);
  return (
    <div className="story-objects">
      <div>
        <div className="story-battery">
          <motion.i
            initial={{ scaleY: 0 }}
            animate={{ scaleY: Math.min(1, phoneCharges) }}
            transition={{ duration: 0.9, ease }}
          />
        </div>
        <p>
          <b>{phoneCharges < 1 ? `${digits(phoneCharges * 100)}%` : `${digits(phoneCharges)}×`}</b>
          {t("phone")}
        </p>
      </div>
      <div>
        <div className="story-lamp">
          <motion.i initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease }} />
          <Image src="/images/home/bulb.webp" alt="" width={96} height={96} />
        </div>
        <p>
          <b>{duration(lampMinutes)}</b>
          {t("lamp")}
        </p>
      </div>
    </div>
  );
}

function Emissions({ cif }: { cif: number }) {
  const { exact } = useFormats();
  const places = usePlaces();
  const nameOf = (code: string) => places.find((place) => place.code === code)!.name;
  const position = (value: number) => `${(value / dirtiest.cif) * 100}%`;
  return (
    <div className="story-scale">
      <div className="story-track">
        <motion.div
          className="story-marker"
          initial={{ x: "0%" }}
          animate={{ x: position(cif) }}
          transition={{ duration: 0.9, ease }}
        >
          <b>{exact(cif)}</b>
        </motion.div>
      </div>
      <div className="story-ends">
        <span>
          {nameOf(cleanest.code)} <b>{exact(cleanest.cif)}</b>
        </span>
        <span>
          {nameOf(dirtiest.code)} <b>{exact(dirtiest.cif)}</b>
        </span>
      </div>
      <p>g CO₂e/kWh</p>
    </div>
  );
}

export function Story({ input, model, result }: { input: Input; model: Model; result: Result }) {
  const t = useTranslations("Calculator");
  const { digits, exact, amount } = useFormats();
  const nameOf = useModelName();
  const places = usePlaces();
  const still = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, amount: 0.6 });
  const started = useRef(false);

  // Plays once, the first time the drawing is in view, unless a step was already picked.
  useEffect(() => {
    if (!seen || still || started.current) return;
    started.current = true;
    setPlaying(true);
  }, [seen, still]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step < steps.length - 1) setStep(step + 1);
      else setPlaying(false);
    }, stepTime);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const range = energyRange(input);
  const place = places.find((item) => item.code === input.country)!;
  const wh = (value: number) => `${exact(value)} Wh`;
  const scenes = {
    requests: {
      drawing: <Request length={input.length} energy={wh(result.perRequest)} />,
      text: (
        <>
          <p>{t("requestsText", { model: nameOf(model), each: wh(result.perRequest) })}</p>
          {input.count > 1 && <p>{t("times", { count: exact(input.count) })}</p>}
        </>
      ),
    },
    electricity: {
      drawing: <Electricity energy={result.energy} />,
      text: (
        <>
          <p className="story-sum">
            {exact(input.count)} × {wh(result.perRequest)} = <b>{amount(result.energy, energyUnits)}</b>
          </p>
          <p>
            {range
              ? t("range", { low: amount(range.low, energyUnits), high: amount(range.high, energyUnits) })
              : t("noRange")}
          </p>
        </>
      ),
    },
    emissions: {
      drawing: <Emissions cif={result.country.cif} />,
      text: (
        <>
          <p className="story-sum">
            {digits(result.energy / 1000)} kWh × {exact(result.country.cif)} g = <b>{amount(result.carbon, carbonUnits)}</b>
          </p>
          <p>{t("emissionsText", { country: place.name })}</p>
        </>
      ),
    },
  };

  const toggle = () => {
    if (!playing && step === steps.length - 1) setStep(0);
    setPlaying(!playing);
  };

  return (
    <Tabs.Root
      ref={root}
      className="story"
      value={steps[step]}
      onValueChange={(value) => {
        started.current = true;
        setPlaying(false);
        setStep(steps.indexOf(value as (typeof steps)[number]));
      }}
    >
      <div className="story-bar">
        <Tabs.List className="story-steps" aria-label={t("method")}>
          {steps.map((item, index) => (
            <Tabs.Trigger key={item} value={item}>
              {t(item)}
              <span className="story-time" aria-hidden>
                <i
                  key={`${playing}-${step}`}
                  data-state={index < step || (index === step && !playing) ? "done" : index === step ? "run" : "wait"}
                  style={{ animationDuration: `${stepTime}ms` }}
                />
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Button variant="ghost" size="icon" className="story-play" onClick={toggle} aria-label={t(playing ? "pause" : "play")}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </Button>
      </div>
      {steps.map((item) => (
        <Tabs.Content key={item} value={item} forceMount hidden={item !== steps[step]} className="story-scene">
          <AnimatePresence>
            {item === steps[step] && (
              <motion.div
                className="story-drawing"
                initial={still ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                {scenes[item].drawing}
              </motion.div>
            )}
          </AnimatePresence>
          <div className="story-text">{scenes[item].text}</div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
