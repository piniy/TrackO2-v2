"use client";

import { PlayIcon, StepForwardIcon } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { LabeledSlider } from "@/features/lesson/parts";
import { Choice } from "./activity";
import {
  blend, correct, descend, expected, follows, gradient, loss, mergePair, noise, readings, score,
  sightings, trainingEnergy, useEnergy, type Weights,
} from "./concepts";
import { draw } from "./language-model";
import { Scene } from "./scene";

const percent = { style: "percent", maximumFractionDigits: 0 } as const;

/** Three numbers decide what the model calls a bird. */
export function Weigh() {
  const t = useTranslations("Activity.weigh");
  const format = useFormatter();
  const [weights, setWeights] = useState<Weights>({ size: 1, speed: 1, bias: -8 });
  const right = correct(weights);
  const cells = Array.from({ length: 400 }, (_, index) => ({ size: (index % 20) / 2 + 0.25, speed: Math.floor(index / 20) / 2 + 0.25 }));

  return (
    <Scene
      label={t("title")}
      stage={
        <div className="grid items-center gap-5 sm:grid-cols-[16rem_minmax(0,1fr)]">
          <div>
            <svg viewBox="0 0 100 100" className="w-full max-w-64 rounded-lg" role="img" aria-label={t("chart")}>
              <rect width="100" height="100" fill="var(--night-foreground)" opacity="0.08" />
              {cells.map((cell, index) =>
                score(cell, weights) > 0 ? (
                  <rect key={index} x={cell.size * 10 - 2.5} y={97.5 - cell.speed * 10} width="5.1" height="5.1" fill="var(--highlight)" opacity="0.3" />
                ) : null,
              )}
              {sightings.map((item, index) =>
                item.bird ? (
                  <circle key={index} cx={item.size * 10} cy={100 - item.speed * 10} r="3.4" fill="var(--highlight)" />
                ) : (
                  <rect key={index} x={item.size * 10 - 3} y={97 - item.speed * 10} width="6" height="6" fill="none" stroke="var(--night-foreground)" strokeWidth="1.5" />
                ),
              )}
            </svg>
            <p className="mt-2 text-sm text-night-muted">{t("axes")}</p>
          </div>
          <div>
            <p className="tabular-nums">
              {t("formula", {
                size: format.number(weights.size),
                speed: format.number(weights.speed),
                bias: format.number(weights.bias),
              })}
            </p>
            <p role="status" className="mt-3 text-title font-bold">{t("right", { count: right, total: sightings.length })}</p>
            <p className="mt-2">{t(right === sightings.length ? "done" : "legend")}</p>
          </div>
        </div>
      }
    >
      {(["size", "speed", "bias"] as const).map((name) => (
        <div key={name} className="w-full">
          <LabeledSlider
            label={t(name)}
            text={format.number(weights[name])}
            value={weights[name]}
            min={name === "bias" ? -10 : -2}
            max={name === "bias" ? 10 : 2}
            step={0.5}
            onChange={(value) => setWeights({ ...weights, [name]: value })}
          />
        </div>
      ))}
    </Scene>
  );
}

const rates = [0.01, 0.05, 0.14];
const begin = 0.2;
const across = (weight: number) => ((weight + 1) / 6) * 100;
const down = (value: number) => 95 - (Math.min(value, 72) / 72) * 88;
const curve = Array.from({ length: 61 }, (_, index) => index / 10 - 1)
  .map((weight) => `${across(weight).toFixed(2)},${down(loss(weight)).toFixed(2)}`)
  .join(" ");

/** Real gradient descent on one weight. */
export function Descent() {
  const t = useTranslations("Activity.descent");
  const format = useFormatter();
  const [rate, setRate] = useState(rates[1]);
  const [path, setPath] = useState([begin]);
  const weight = path.at(-1)!;
  const error = loss(weight);
  const number = (value: number) => format.number(value, { maximumFractionDigits: 2 });
  const state = path.length === 1 ? "start" : error > loss(begin) ? "diverged" : Math.abs(gradient(weight)) < 0.2 ? "done" : "moving";

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <figure>
              <svg viewBox="0 0 100 100" className="w-full rounded-lg bg-night-foreground/10" role="img" aria-label={t("fit")}>
                <line x1="0" y1="95" x2="100" y2={95 - weight * 5 * 8} stroke="var(--highlight)" strokeWidth="2" />
                {readings.map(([x, y]) => (
                  <g key={x}>
                    <line x1={x * 20} x2={x * 20} y1={95 - y * 8} y2={95 - weight * x * 8} stroke="var(--night-muted)" strokeDasharray="2" />
                    <circle cx={x * 20} cy={95 - y * 8} r="3" fill="var(--night-foreground)" />
                  </g>
                ))}
              </svg>
              <figcaption className="mt-2 text-sm text-night-muted">{t("fit")}</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 100 100" className="w-full rounded-lg bg-night-foreground/10" role="img" aria-label={t("curve")}>
                <polyline points={curve} fill="none" stroke="var(--night-muted)" strokeWidth="1.5" />
                {path.slice(-6).map((item, index, shown) => (
                  <circle
                    key={path.length - shown.length + index}
                    cx={Math.min(97, Math.max(3, across(item)))}
                    cy={down(loss(item))}
                    r={index === shown.length - 1 ? 4 : 2}
                    fill="var(--highlight)"
                    opacity={index === shown.length - 1 ? 1 : 0.45}
                  />
                ))}
              </svg>
              <figcaption className="mt-2 text-sm text-night-muted">{t("curve")}</figcaption>
            </figure>
          </div>
          <p className="mt-4 font-semibold tabular-nums">
            {t("numbers", { step: path.length - 1, weight: number(weight), loss: number(error), gradient: number(gradient(weight)) })}
          </p>
          <p role="status" className="mt-2">{t(state)}</p>
        </>
      }
    >
      <span>{t("rate")}</span>
      {rates.map((item) => (
        <Choice
          key={item}
          action={String(item)}
          aria-pressed={rate === item}
          onClick={() => {
            setRate(item);
            setPath([begin]);
          }}
        >
          {format.number(item)}
        </Choice>
      ))}
      <Button disabled={path.length > 40} onClick={() => setPath([...path, descend(weight, rate)])}>
        <StepForwardIcon aria-hidden /> {t("step")}
      </Button>
    </Scene>
  );
}

/** A complete generative model that is small enough to read. */
export function Bigram() {
  const t = useTranslations("Activity.bigram");
  const format = useFormatter();
  const sentences = t("sentences").split("/").map((line) => line.split("|"));
  const glue = t("spaced") === "yes" ? " " : "";
  const starts = [...new Set(sentences.map(([first]) => first))];
  const [words, setWords] = useState([starts[0]]);
  const next = follows(sentences, words.at(-1)!);
  const text = words.join(glue);
  const write = () => setWords([...words, next[draw(next.map(({ share }) => share), Math.random())].next]);
  const known = sentences.some((line) => line.join(glue) === text);

  return (
    <Scene
      label={t("title")}
      stage={
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-night-muted">{t("data")}</p>
            <ul className="mt-2 grid gap-1">
              {sentences.map((line) => <li key={line.join()}>{line.join(glue)}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-title font-bold">{text}</p>
            <ol className="mt-3 grid gap-2">
              {next.map(({ next: word, share }) => (
                <li key={word} className="grid grid-cols-[5.5rem_minmax(0,1fr)_3rem] items-center gap-3">
                  <span className="font-semibold">{word}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-night-foreground/10" aria-hidden>
                    <span className="block h-full rounded-full bg-highlight" style={{ width: `${share * 100}%` }} />
                  </span>
                  <span className="text-right tabular-nums">{format.number(share, percent)}</span>
                </li>
              ))}
            </ol>
            <p role="status" className="mt-3">{!next.length && t(known ? "known" : "fresh")}</p>
          </div>
        </div>
      }
    >
      {next.length > 0 && (
        <Button onClick={write}>{t("write")}</Button>
      )}
      {starts.map((word) => (
        <Choice key={word} action={word} onClick={() => setWords([word])}>
          {t("from", { word })}
        </Choice>
      ))}
    </Scene>
  );
}

// A sun above two hills. 0 is dark and 9 is bright.
const picture = [
  "11111111111111", "11111111199911", "11111111999991", "11111111999991", "11111111199911", "11131111111111", "11353111111111",
  "13555311113111", "35555531135311", "55555553355531", "55555555555553", "77777777777777", "77777777777777", "77777777777777",
].join("");
const side = 14;
const grain = noise(picture.length);

/** The picture and its noise are really mixed. Going back is a replay, not a trained model. */
export function Diffusion() {
  const t = useTranslations("Activity.diffusion");
  const format = useFormatter();
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const running = playing && time > 0;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTime((now) => Math.max(0, now - 25)), 60);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <Scene
      label={t("title")}
      stage={
        <div className="grid items-center gap-5 sm:grid-cols-[14rem_minmax(0,1fr)]">
          <svg viewBox={`0 0 ${side} ${side}`} className="w-full max-w-56 rounded-lg" shapeRendering="crispEdges" role="img" aria-label={t("title")}>
            {[...picture].map((digit, index) => {
              const value = blend(Number(digit) / 4.5 - 1, grain[index], time / 1000);
              return (
                <rect
                  key={index}
                  x={index % side}
                  y={Math.floor(index / side)}
                  width="1"
                  height="1"
                  fill="var(--highlight)"
                  opacity={Math.min(1, Math.max(0.03, (value + 1) / 2)).toFixed(3)}
                />
              );
            })}
          </svg>
          <p role="status">{t(running ? "removing" : time === 0 ? "clean" : time < 700 ? "mixed" : "lost")}</p>
        </div>
      }
    >
      <div className="w-full">
        <LabeledSlider
          label={t("time")}
          text={format.number(time)}
          value={time}
          min={0}
          max={1000}
          step={25}
          onChange={(value) => {
            setPlaying(false);
            setTime(value);
          }}
        />
      </div>
      <Button
        disabled={running}
        onClick={() => {
          if (time === 0) setTime(1000);
          setPlaying(true);
        }}
      >
        <PlayIcon aria-hidden /> {t("remove")}
      </Button>
    </Scene>
  );
}

/** Byte pair encoding on a handful of words. */
export function Merges() {
  const t = useTranslations("Activity.merges");
  const start = t("words").split("|").map((word) => Array.from(word));
  const [rounds, setRounds] = useState(0);
  let words = start;
  const learned: { pair: string; count: number }[] = [];
  for (let round = 0; round < rounds; round++) {
    const result = mergePair(words);
    if (!result) break;
    words = result.words;
    learned.push(result);
  }
  const latest = learned.at(-1);
  const finished = !mergePair(words);

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <ul className="flex flex-wrap gap-x-5 gap-y-3">
            {words.map((word, index) => (
              <li key={index} className="flex gap-1">
                {word.map((piece, place) => (
                  <span
                    key={place}
                    className={cn(
                      "rounded-md bg-night-foreground/10 px-2 py-1 text-lg font-semibold",
                      piece === latest?.pair && "bg-highlight text-night",
                    )}
                  >
                    {piece}
                  </span>
                ))}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-title font-bold tabular-nums">{t("count", { count: words.flat().length })}</p>
          <p className="mt-1 text-night-muted">{t("learned", { list: learned.map(({ pair }) => pair).join(", ") || "–" })}</p>
          <p role="status" className="mt-3">
            {!latest ? t("start") : finished ? t("done") : t("merged", { pair: latest.pair, count: latest.count })}
          </p>
        </>
      }
    >
      <Button disabled={finished} onClick={() => setRounds(rounds + 1)}>{t("merge")}</Button>
      {rounds > 0 && <Button variant="ghost" onClick={() => setRounds(0)}>{t("again")}</Button>}
    </Scene>
  );
}

const depth = 4;

/** Using a model goes one way. Training goes there, back, and changes the weights. */
export function Passes() {
  const t = useTranslations("Activity.passes");
  const [training, setTraining] = useState(false);
  const [tick, setTick] = useState(0);
  // Input, each layer, output. Training adds the error, each layer again, and the update.
  const last = training ? 2 * depth + 3 : depth + 1;
  const phase = tick === 0 ? "ready" : tick <= depth ? "forward" : !training ? "answer" : tick === depth + 1 ? "loss" : tick <= 2 * depth + 1 ? "backward" : tick === last - 1 ? "update" : "repeat";
  const lit = phase === "forward" ? tick - 1 : phase === "backward" ? 2 * depth + 1 - tick : -1;

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <ol className="grid grid-cols-4 gap-2 sm:gap-4">
            {Array.from({ length: depth }, (_, index) => (
              <li
                key={index}
                className={cn(
                  "grid min-h-24 place-items-center rounded-xl border-2 border-transparent bg-night-foreground/10 p-2 text-center transition-colors duration-200",
                  index === lit && "bg-highlight text-night",
                  phase === "update" && "border-highlight",
                )}
              >
                {t("layer", { number: index + 1 })}
              </li>
            ))}
          </ol>
          <p role="status" className="mt-4 min-h-14">{t(phase)}</p>
        </>
      }
    >
      {[false, true].map((mode) => (
        <Choice
          key={String(mode)}
          action={mode ? "train" : "use"}
          aria-pressed={training === mode}
          onClick={() => {
            setTraining(mode);
            setTick(0);
          }}
        >
          {t(mode ? "train" : "use")}
        </Choice>
      ))}
      <Button onClick={() => setTick(tick === last ? 0 : tick + 1)}>{t(tick === last ? "again" : "step")}</Button>
    </Scene>
  );
}

/** Measured energy for one model: training happens once, use adds up. */
export function Breakeven() {
  const t = useTranslations("Activity.breakeven");
  const format = useFormatter();
  const [power, setPower] = useState(7);
  const uses = 10 ** power;
  const used = uses * useEnergy;
  const top = Math.max(used, trainingEnergy);
  const rows = [["training", trainingEnergy], ["using", used]] as const;

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <ol className="grid gap-4">
            {rows.map(([name, energy]) => (
              <li key={name}>
                <p className="flex flex-wrap justify-between gap-x-4">
                  <span>{t(name)}</span>
                  <strong className="tabular-nums">{format.number(energy, { maximumFractionDigits: 0 })} kWh</strong>
                </p>
                <span className="mt-1 block h-5 overflow-hidden rounded-md bg-night-foreground/10" aria-hidden>
                  <span
                    className={cn("block h-full origin-left motion-safe:transition-transform motion-safe:duration-200", name === "using" ? "bg-highlight" : "bg-series-a")}
                    style={{ transform: `scaleX(${energy / top})` }}
                  />
                </span>
              </li>
            ))}
          </ol>
          <p role="status" className="mt-4">{t(used < trainingEnergy ? "below" : "above")}</p>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider
          label={t("uses")}
          text={format.number(uses, { maximumSignificantDigits: 2 })}
          value={power}
          min={6}
          max={10}
          step={0.1}
          onChange={setPower}
        />
      </div>
    </Scene>
  );
}

/** Why a test without a penalty teaches a model to guess. */
export function Guessing() {
  const t = useTranslations("Activity.guessing");
  const format = useFormatter();
  const [confidence, setConfidence] = useState(0.3);
  const [penalty, setPenalty] = useState(0);
  const points = expected(confidence, penalty);
  const guess = points > 1e-9;

  return (
    <Scene
      label={t("title")}
      stage={
        <>
          <dl className="grid gap-3 sm:grid-cols-2">
            {([["answer", points, guess], ["abstain", 0, !guess]] as const).map(([name, value, best]) => (
              <div key={name} className={cn("rounded-xl bg-night-foreground/10 p-4", best && "bg-highlight text-night")}>
                <dt>{t(name)}</dt>
                <dd className="text-title font-bold tabular-nums">
                  {t("points", { value: format.number(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) })}
                </dd>
              </div>
            ))}
          </dl>
          <p role="status" className="mt-4">{t(penalty === 0 ? (guess ? "free" : "none") : guess ? "worth" : "stop")}</p>
        </>
      }
    >
      <div className="w-full">
        <LabeledSlider
          label={t("confidence")}
          text={format.number(confidence, percent)}
          value={confidence}
          min={0}
          max={1}
          step={0.05}
          onChange={setConfidence}
        />
      </div>
      {[0, 3].map((value) => (
        <Choice key={value} action={String(value)} aria-pressed={penalty === value} onClick={() => setPenalty(value)}>
          {t(value ? "penalty" : "exam")}
        </Choice>
      ))}
    </Scene>
  );
}
