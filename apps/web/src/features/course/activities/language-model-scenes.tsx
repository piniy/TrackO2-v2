"use client";

import { PauseIcon, PlayIcon, StepForwardIcon } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { LabeledSlider } from "@/features/lesson/parts";
import { Choice } from "./activity";
import { attention, candidateScores, draw, joulesPerToken, softmax } from "./language-model";
import { Scene } from "./scene";

const percent = { style: "percent", maximumFractionDigits: 0 } as const;

/** Text, tokens, numbers and vectors: the same sentence at each step. */
export function Embedding() {
  const t = useTranslations("Activity.embedding");
  const [step, setStep] = useState(0);
  const tokens = t("tokens").split("|");
  const steps = ["text", "token", "id", "vector"] as const;

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <ol className={cn("flex flex-wrap items-start transition-[gap] duration-200", step > 0 ? "gap-2" : "gap-0")}>
            {tokens.map((token, index) => (
              <li key={index} className="grid justify-items-center gap-2">
                <span
                  className={cn(
                    "rounded-lg border py-1.5 text-lg font-semibold whitespace-pre transition-[background-color,padding] duration-200",
                    step > 0 ? "border-night-muted/40 bg-night-foreground/10 px-2.5" : "border-transparent px-0",
                  )}
                >
                  {token}
                </span>
                {step > 1 && (
                  <span className="model-enter text-sm text-highlight tabular-nums" style={{ animationDelay: `${index * 40}ms` }}>
                    {1200 + ((index * 7919 + 431) % 48000)}
                  </span>
                )}
                {step > 2 && (
                  <span className="model-enter grid gap-0.5" style={{ animationDelay: `${index * 40}ms` }} aria-hidden>
                    {Array.from({ length: 8 }, (_, cell) => (
                      <span
                        key={cell}
                        className="h-2.5 w-8 rounded-sm bg-highlight"
                        style={{ opacity: 0.12 + ((index * 37 + cell * 53 + index * cell * 17) % 89) / 100 }}
                      />
                    ))}
                    <span className="text-center leading-none">⋮</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p role="status" className="mt-5 max-w-prose">{t(`${steps[step]}Note`)}</p>
        </>
      }
    >
      {steps.map((name, index) => (
        <Choice key={name} action={name} aria-pressed={step === index} onClick={() => setStep(index)}>
          {index + 1}. {t(name)}
        </Choice>
      ))}
    </Scene>
  );
}

/** Pick a word to see how much it takes from each earlier word. */
export function Attention() {
  const t = useTranslations("Activity.attention");
  const format = useFormatter();
  const [about, setAbout] = useState<"subject" | "object">("subject");
  const before = t("words").split("|");
  const [subject, verb, object] = t("roles").split("|").map(Number);
  const last = before.length;
  const [picked, setPicked] = useState(last);
  const words = [...before, t(about)];
  const weights = attention(picked, { subject, verb, object, last }, about);
  const strongest = weights.indexOf(Math.max(...weights));
  const row = 48;
  const middle = (index: number) => index * row + row / 2;

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <div className="grid grid-cols-[4.5rem_minmax(0,1fr)]">
            <svg viewBox={`0 0 72 ${words.length * row}`} className="h-full w-full" preserveAspectRatio="none" aria-hidden>
              {weights.map((weight, index) =>
                index === picked ? null : (
                  <path
                    key={index}
                    d={`M72 ${middle(picked)} C ${66 - (picked - index) * 9} ${middle(picked)}, ${66 - (picked - index) * 9} ${middle(index)}, 72 ${middle(index)}`}
                    fill="none"
                    stroke="var(--highlight)"
                    strokeLinecap="round"
                    strokeWidth={1 + weight * 11}
                    opacity={0.25 + weight}
                    className="motion-safe:transition-[stroke-width,opacity,d] motion-safe:duration-250"
                  />
                ),
              )}
            </svg>
            <ol>
              {words.map((word, index) => {
                const weight = weights[index];
                return (
                  <li key={index} className="flex h-12 items-center gap-3">
                    <button
                      type="button"
                      aria-pressed={index === picked}
                      onClick={() => setPicked(index)}
                      className="min-h-11 w-28 shrink-0 rounded-lg border border-night-muted/40 px-3 text-left font-semibold outline-none hover:border-highlight focus-visible:ring-2 focus-visible:ring-highlight aria-pressed:bg-highlight aria-pressed:text-night sm:w-36"
                    >
                      {word}
                    </button>
                    {weight === undefined ? (
                      <span className="text-sm text-night-muted">{t("masked")}</span>
                    ) : (
                      <>
                        <span className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-night-foreground/10" aria-hidden>
                          <span
                            className="block h-full origin-left rounded-full bg-highlight motion-safe:transition-transform motion-safe:duration-250"
                            style={{ transform: `scaleX(${weight})` }}
                          />
                        </span>
                        <span className="w-10 text-right tabular-nums">{format.number(weight, percent)}</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
          <p role="status" className="mt-4">
            {picked === strongest
              ? t("self", { word: words[picked] })
              : t("result", { word: words[picked], other: words[strongest] })}
          </p>
        </>
      }
    >
      <span>{t("ending")}</span>
      {(["subject", "object"] as const).map((name) => (
        <Choice
          key={name}
          action={name}
          aria-pressed={about === name}
          onClick={() => {
            setAbout(name);
            setPicked(last);
          }}
        >
          {t(name)}
        </Choice>
      ))}
    </Scene>
  );
}

const draws = 20;

/** Real softmax on illustrative scores, then real random draws. */
export function Temperature() {
  const t = useTranslations("Activity.temperature");
  const format = useFormatter();
  const [temperature, setTemperature] = useState(1);
  const [counts, setCounts] = useState<number[]>();
  const words = t("words").split("|");
  const odds = softmax(candidateScores, temperature);

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <p className="text-lg font-semibold">{t("start")} …</p>
          <ol className="mt-4 grid gap-3">
            {words.map((word, index) => (
              <li key={word} className="grid grid-cols-[5rem_minmax(0,1fr)_3rem] items-center gap-x-3">
                <span className="font-semibold">{word}</span>
                <span className="relative h-7 overflow-hidden rounded-md bg-night-foreground/10" aria-hidden>
                  <span
                    className="block h-full origin-left bg-highlight motion-safe:transition-transform motion-safe:duration-200"
                    style={{ transform: `scaleX(${odds[index]})` }}
                  />
                </span>
                <span className="text-right tabular-nums">{format.number(odds[index], percent)}</span>
                <span className="col-start-2 text-sm text-night-muted tabular-nums">
                  {t("score", { score: format.number(candidateScores[index]) })}
                  {counts && ` · ${t("drawn", { count: counts[index], total: draws })}`}
                </span>
              </li>
            ))}
          </ol>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider
          label={t("temperature")}
          text={format.number(temperature, { minimumFractionDigits: 1 })}
          value={temperature}
          min={0.2}
          max={2}
          step={0.1}
          onChange={(value) => {
            setTemperature(value);
            setCounts(undefined);
          }}
        />
      </div>
      <Button
        onClick={() => {
          const next = words.map(() => 0);
          for (let index = 0; index < draws; index++) next[draw(odds, Math.random())]++;
          setCounts(next);
        }}
      >
        {t("draw", { total: draws })}
      </Button>
    </Scene>
  );
}

const layers = 6;

/** One full pass through every layer for each new token. */
export function Generation() {
  const t = useTranslations("Activity.generation");
  const format = useFormatter();
  const prompt = t("prompt").split("|");
  const answer = t("answer").split("|");
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  // A pass takes one tick per layer, then one to write its token.
  const pass = layers + 1;
  const end = answer.length * pass;
  const made = Math.floor(tick / pass);
  const layer = tick % pass;
  const running = playing && tick < end;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTick((now) => Math.min(now + 1, end)), 130);
    return () => clearInterval(timer);
  }, [running, end]);

  return (
    <Scene
      label={t("title")}
      stage={
        <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_9rem]">
          <div>
            <p className="min-h-24 text-lg leading-loose font-semibold">
              <span className="text-night-muted">{prompt.join("")}</span>
              {answer.slice(0, made).map((token, index) => (
                <span key={index} className="model-enter mx-px rounded bg-highlight px-0.5 text-night">
                  {token}
                </span>
              ))}
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-3">
              {(
                [
                  ["passes", format.number(made)],
                  ["cache", format.number(made ? prompt.length + made - 1 : 0)],
                  ["energy", `${format.number(made * joulesPerToken, { maximumFractionDigits: 1 })} J`],
                ] as const
              ).map(([name, value]) => (
                <div key={name}>
                  <dt className="text-sm text-night-muted">{t(name)}</dt>
                  <dd className="text-title font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="flex flex-col-reverse gap-1.5" aria-hidden>
            {Array.from({ length: layers }, (_, index) => (
              <li
                key={index}
                className={cn(
                  "rounded-md bg-night-foreground/10 px-3 py-1 text-center text-sm transition-colors duration-150",
                  index < layer && "bg-series-a",
                  index === layer - 1 && "bg-highlight text-night",
                )}
              >
                {t("layer", { number: index + 1 })}
              </li>
            ))}
          </ol>
          <p role="status" className="sm:col-span-2">
            {made === 0 ? t("prefill", { count: prompt.length }) : made < answer.length ? t("decode") : t("done", { count: made })}
          </p>
        </div>
      }
    >
      {tick < end && (
        <>
          <Button onClick={() => setPlaying(!playing)}>
            {running ? <PauseIcon aria-hidden /> : <PlayIcon aria-hidden />}
            {t(running ? "pause" : "play")}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setPlaying(false);
              setTick((made + 1) * pass);
            }}
          >
            <StepForwardIcon aria-hidden /> {t("step")}
          </Button>
        </>
      )}
      {tick > 0 && (
        <Button
          variant="ghost"
          onClick={() => {
            setPlaying(false);
            setTick(0);
          }}
        >
          {t("again")}
        </Button>
      )}
    </Scene>
  );
}
