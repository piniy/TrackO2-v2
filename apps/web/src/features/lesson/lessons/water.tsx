"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { completeLesson } from "@/features/course/use-progress";
import { Bars } from "@/features/lab/bars";
import { exact, requestWater } from "@/lib/science/cases";
import { LessonEnd } from "../lesson-end";
import { LessonShell } from "../lesson-shell";
import { Evidence, Panel } from "../parts";
import { Feedback, Question, toOptions, useQuestion } from "../question";
import { bottleMl, checkRequests } from "../water-answer";

const total = 7;
const aqueduct = "https://www.wri.org/research/aqueduct-40-updated-decision-relevant-global-water-risk-indicators";
const source = "https://arxiv.org/abs/2304.03271";
const units: [string, string] = ["mL", "L"];
const places = ["site", "plant", "outside"] as const;
const items = [
  { id: "steam", place: "plant" },
  { id: "tower", place: "site" },
  { id: "chip", place: "outside" },
] as const;
type ItemId = (typeof items)[number]["id"];

export function WaterLesson() {
  const t = useTranslations("Lesson");
  const copy = useTranslations("Lessons.water");
  const lessons = useMessages().Lessons;
  const locale = useLocale();
  const format = (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
  const format2 = (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);
  const guesses = toOptions(lessons.water.guesses);
  const { india, indonesia, sweden } = requestWater;
  const ads = toOptions(lessons.water.ads, "1");
  ads[0].feedback = copy("ads.1.feedback", { india: format(india.total), indonesia: format(indonesia.total) });
  const [step, setStep] = useState(1);
  const [guess, setGuess] = useState<number | null>(null);
  const [picked, setPicked] = useState<Record<ItemId, string>>({ steam: "", tower: "", chip: "" });
  const [pickedChecked, setPickedChecked] = useState(false);
  const [withPower, setWithPower] = useState(false);
  const [compared, setCompared] = useState(false);
  const ad = useQuestion(ads);
  const missing = useQuestion(toOptions(lessons.water.missing, "3"));
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkRequests>>();

  const go = (to: number) => () => setStep(to);
  const next = { label: t("next"), onClick: go(step + 1) };
  const shell = { lesson: "air" as const, step, total, onBack: step > 1 ? go(step - 1) : undefined };
  const sourceNote = <Evidence kind={copy("estimated")} source={copy("source")} href={source} />;

  if (step === 1) {
    return (
      <LessonShell
        {...shell}
        title={copy("guessTitle")}
        lead={copy("guessLead")}
        action={{ ...next, disabled: guess === null }}
      >
        <Question prompt={copy("guessQuestion")} options={guesses} value={guess} onChange={setGuess} />
      </LessonShell>
    );
  }

  if (step === 2) {
    const solved = pickedChecked && items.every((item) => picked[item.id] === item.place);
    return (
      <LessonShell
        {...shell}
        title={copy("sortTitle")}
        lead={copy("sortLead")}
        action={
          solved
            ? next
            : {
                label: t("check"),
                onClick: () => setPickedChecked(true),
                disabled: pickedChecked || items.some((item) => !picked[item.id]),
              }
        }
      >
        <ul className="space-y-4">
          {items.map((item) => {
            const text = copy(`items.${item.id}.text`);
            const correct = picked[item.id] === item.place;
            return (
              <li key={item.id} className="rounded-xl border bg-card p-4 sm:p-5">
                <p>{text}</p>
                <NativeSelect
                  aria-label={copy("placeFor", { item: text })}
                  className="mt-3 w-full"
                  value={picked[item.id]}
                  onChange={(event) => {
                    setPicked({ ...picked, [item.id]: event.target.value });
                    setPickedChecked(false);
                  }}
                >
                  <NativeSelectOption value="" disabled>{copy("choose")}</NativeSelectOption>
                  {places.map((place) => (
                    <NativeSelectOption key={place} value={place}>
                      {copy(`places.${place}`)}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                <div role="status">
                  {pickedChecked && (
                    <Feedback correct={correct}>{correct ? copy("match") : copy(`items.${item.id}.hint`)}</Feedback>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </LessonShell>
    );
  }

  if (step === 3) {
    const path = withPower ? "total" : "cooling";
    return (
      <LessonShell
        {...shell}
        title={copy("compareTitle")}
        lead={copy("compareLead")}
        visual={
          <Panel>
            <Bars
              title={copy(withPower ? "bothPaths" : "coolingOnly")}
              units={units}
              values={[exact(indonesia[path]), exact(sweden[path])]}
              names={[copy("indonesia"), copy("sweden")]}
            />
            <div className="flex min-h-11 items-center gap-3">
              <Switch
                id="power-water"
                checked={withPower}
                onCheckedChange={(on) => {
                  setWithPower(on);
                  if (on) setCompared(true);
                }}
              />
              <label htmlFor="power-water">{copy("include")}</label>
            </div>
            <p className="text-sm text-muted-foreground">{copy("projection")}</p>
            {sourceNote}
          </Panel>
        }
        action={{ ...next, disabled: !compared }}
      >
        <div role="status" className="space-y-5">
          {compared && (
            <>
              <p>{copy("flipped")}</p>
              <p>
                {copy.rich("yourGuess", {
                  guess: guess === null ? "" : guesses[guess].text,
                  cooling: format(indonesia.cooling),
                  power: format(indonesia.power),
                  b: (chunks) => <strong>{chunks}</strong>,
                })}
              </p>
            </>
          )}
        </div>
      </LessonShell>
    );
  }

  if (step === 4) {
    return (
      <LessonShell {...shell} title={copy("ruleTitle")} action={next}>
        <p className="rounded-lg bg-secondary p-4 text-center font-semibold">{copy("rule")}</p>
        <p>{copy("consumption")}</p>
        <p>{copy("factors")}</p>
        <p>{copy("limits")}</p>
        <h2 className="text-lg font-semibold">{copy("scarcityTitle")}</h2>
        <p>{copy("scarcity")}</p>
        <a className="text-sm underline" href={aqueduct} target="_blank" rel="noreferrer">WRI Aqueduct 4.0</a>
        <h2 className="text-lg font-semibold">{copy("numbersTitle")}</h2>
        <p>{copy("numbers")}</p>
      </LessonShell>
    );
  }

  if (step === 5) {
    const question = ad.passed ? missing : ad;
    return (
      <LessonShell
        {...shell}
        title={copy("adTitle")}
        lead={copy("adLead")}
        visual={
          <Panel>
            <Bars
              title={copy(ad.passed ? "bothPaths" : "coolingOnly")}
              units={units}
              values={[exact(ad.passed ? india.total : india.cooling)]}
              names={[copy("india")]}
            />
            <p className="text-sm text-muted-foreground">{copy("adCase")}</p>
            {sourceNote}
          </Panel>
        }
        action={
          missing.passed && ad.passed
            ? {
                label: t("next"),
                onClick: go(6),
              }
            : { label: t("check"), onClick: question.check, disabled: question.value === null || question.props.checked }
        }
      >
        <Question prompt={copy("adQuestion")} {...ad.props} />
        {ad.passed && <Question prompt={copy("missingQuestion")} {...missing.props} />}
      </LessonShell>
    );
  }

  if (step === 6) {
    const passed = result === "correct";
    return (
      <LessonShell {...shell} title={copy("finalTitle")} action={passed ? next : undefined}>
        <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          const feedback = checkRequests(answer);
          setResult(feedback);
          if (feedback === "correct") completeLesson("jejak-lingkungan-ai", "air");
        }}>
          <label htmlFor="water-requests" className="block">
            {copy("finalPrompt", { site: format2(sweden.cooling), plant: format2(sweden.power), bottle: bottleMl })}
          </label>
          <Input id="water-requests" className="max-w-40" inputMode="decimal" value={answer}
            onChange={(event) => { setAnswer(event.target.value); setResult(undefined); }} />
          {!passed && <Button type="submit" size="lg">{t("check")}</Button>}
          <div role="status">{result && <Feedback correct={passed}>{copy(result)}</Feedback>}</div>
        </form>
        {sourceNote}
      </LessonShell>
    );
  }

  return <LessonEnd {...shell} lead={copy("endLead")} points={Object.values(lessons.water.points)} />;
}
