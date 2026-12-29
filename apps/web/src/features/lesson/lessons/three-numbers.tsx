"use client";

import { useFormatter, useMessages, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { completeLesson } from "@/features/course/use-progress";
import { Bars } from "@/features/lab/bars";
import { exact, taskWh } from "@/lib/science/cases";
import { findModel } from "@/lib/science/footprint";
import { checkTimes, phoneWh, promptWh } from "../claim-answer";
import { LessonEnd } from "../lesson-end";
import { LessonShell } from "../lesson-shell";
import { Panel } from "../parts";
import { Feedback, Question, useQuestion, toOptions } from "../question";

const total = 6;
const epa = "https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references";
const checklist = ["what", "boundary", "when", "model", "average"] as const;

const methods = ["lab", "provider", "outside"] as const;

const reports = [
  {
    id: "luccioni",
    wh: taskWh("text"),
    href: "https://arxiv.org/abs/2311.16863",
    method: "lab",
  },
  {
    id: "google",
    wh: 0.24,
    href: "https://arxiv.org/abs/2508.15734",
    method: "provider",
  },
  {
    id: "jegham",
    wh: findModel("gpt-4o")!.energy.short!,
    href: "https://arxiv.org/abs/2505.09598",
    method: "outside",
  },
] as const;

// The correct choice in each part of the sentence.
const slots = [
  { id: "who", answer: "2" },
  { id: "status", answer: "3" },
  { id: "source", answer: "2" },
] as const;

export function ThreeNumbersLesson() {
  const t = useTranslations("Lesson");
  const copy = useTranslations("Lessons.threeNumbers");
  const lessons = useMessages().Lessons;
  const guesses = toOptions(lessons.threeNumbers.guesses);
  const reasons = toOptions(lessons.threeNumbers.reasons, "2");
  const format = useFormatter();
  const [step, setStep] = useState(1);
  const [guess, setGuess] = useState<number | null>(null);
  const [picked, setPicked] = useState<string[]>(["", "", ""]);
  const [pickedChecked, setPickedChecked] = useState(false);
  const reason = useQuestion(reasons);
  const [words, setWords] = useState(["1", "1", "1"]);
  const [wordsChecked, setWordsChecked] = useState(false);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkTimes>>();

  const word = (index: number) =>
    (lessons.threeNumbers.slots[slots[index].id].options as Record<string, string>)[words[index]];

  const go = (to: number) => () => setStep(to);
  const next = { label: t("next"), onClick: go(step + 1) };
  const shell = { lesson: "klaim" as const, step, total, onBack: step > 1 ? go(step - 1) : undefined };
  const replace = <T,>(list: T[], index: number, value: T) => list.map((item, i) => (i === index ? value : item));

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
    const solved = pickedChecked && reports.every((report, index) => picked[index] === report.method);
    return (
      <LessonShell
        {...shell}
        title={copy("originTitle")}
        lead={copy("originLead")}
        visual={
          <ul className="space-y-4">
            {reports.map((report, index) => (
              <li key={report.id} className="rounded-xl border bg-card p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <a
                    href={report.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    {copy(`reports.${report.id}.name`)}
                  </a>
                  <span className="font-semibold whitespace-nowrap tabular-nums">
                    {format.number(report.wh)} Wh
                  </span>
                </div>
                <p className="mt-2">{copy(`reports.${report.id}.note`)}</p>
                <NativeSelect
                  aria-label={copy("methodFor", { source: copy(`reports.${report.id}.name`) })}
                  className="mt-3 w-full"
                  value={picked[index]}
                  onChange={(event) => {
                    setPicked(replace(picked, index, event.target.value));
                    setPickedChecked(false);
                  }}
                >
                  <NativeSelectOption value="" disabled>{copy("choose")}</NativeSelectOption>
                  {methods.map((id) => (
                    <NativeSelectOption key={id} value={id}>
                      {copy(`methods.${id}`)}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {pickedChecked && (
                  <Feedback correct={picked[index] === report.method}>
                    {picked[index] === report.method
                      ? copy("match")
                      : copy("noMatch")}
                  </Feedback>
                )}
              </li>
            ))}
          </ul>
        }
        action={
          solved
            ? next
            : {
                label: t("check"),
                onClick: () => setPickedChecked(true),
                disabled: pickedChecked || picked.includes(""),
              }
        }
      />
    );
  }

  if (step === 3) {
    return (
      <LessonShell
        {...shell}
        title={copy("whyTitle")}
        lead={
          <p>
            {copy.rich("yourGuess", {
              guess: guess === null ? "" : guesses[guess].text,
              b: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>
        }
        visual={
          <Panel>
            <Bars
              title={copy("perRequest")}
              units={["Wh", "kWh"]}
              values={reports.map((report) => exact(report.wh))}
              names={reports.map((report) => copy(`reports.${report.id}.name`))}
              lettered={false}
            />
          </Panel>
        }
        action={
          reason.passed ? next : { label: t("check"), onClick: reason.check, disabled: reason.value === null }
        }
      >
        <Question prompt={copy("whyQuestion")} {...reason.props} />
      </LessonShell>
    );
  }

  if (step === 4) {
    const wrong = slots.filter((slot, index) => words[index] !== slot.answer);
    const solved = wordsChecked && wrong.length === 0;
    return (
      <LessonShell
        {...shell}
        title={copy("postTitle")}
        lead={
          <blockquote className="border-l-4 border-primary pl-4">{copy("post")}</blockquote>
        }
        visual={
          <Panel>
            <p className="text-lg font-semibold" aria-live="polite">
              {copy("sentence", { who: word(0), status: word(1), source: word(2) })}
            </p>
            {slots.map((slot, index) => (
              <div key={slot.id}>
                <label htmlFor={`slot-${index}`} className="mb-2 block text-sm font-medium">
                  {copy(`slots.${slot.id}.label`)}
                </label>
                <NativeSelect
                  id={`slot-${index}`}
                  className="w-full"
                  value={words[index]}
                  onChange={(event) => {
                    setWords(replace(words, index, event.target.value));
                    setWordsChecked(false);
                  }}
                >
                  {Object.entries(lessons.threeNumbers.slots[slot.id].options).map(([value, option]) => (
                    <NativeSelectOption key={value} value={value}>
                      {option}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </div>
            ))}
          </Panel>
        }
        action={
          solved
            ? {
                label: t("next"),
                onClick: go(5),
              }
            : { label: t("check"), onClick: () => setWordsChecked(true), disabled: wordsChecked }
        }
      >
        <p className="rounded-lg bg-secondary p-4">
          <a
            href="https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary"
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline underline-offset-4"
          >
            IEA 2026
          </a>
          {copy("iea")}</p>
        <div role="status">
          {wordsChecked && (
            <Feedback correct={solved}>
              {solved ? copy("fixed") : copy(`slots.${wrong[0].id}.hint`)}
            </Feedback>
          )}
        </div>
      </LessonShell>
    );
  }

  if (step === 5) {
    const passed = result === "correct";
    return (
      <LessonShell {...shell} title={copy("finalTitle")} action={passed ? next : undefined}>
        <p>{copy("checklistLead")}</p>
        <ol className="list-decimal space-y-1 pl-6">
          {checklist.map((id) => <li key={id}>{copy(`checklist.${id}`)}</li>)}
        </ol>
        <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          const feedback = checkTimes(answer);
          setResult(feedback);
          if (feedback === "correct") completeLesson("jejak-lingkungan-ai", "klaim");
        }}>
          <label htmlFor="times-too-big" className="block">
            {copy("finalPrompt", { phone: phoneWh, prompt: format.number(promptWh) })}
          </label>
          <Input id="times-too-big" className="max-w-40" inputMode="decimal" value={answer}
            onChange={(event) => { setAnswer(event.target.value); setResult(undefined); }} />
          {!passed && <Button type="submit" size="lg">{t("check")}</Button>}
          <div role="status">{result && <Feedback correct={passed}>{copy(result)}</Feedback>}</div>
        </form>
        <p className="text-sm">
          <a className="underline" href={epa} target="_blank" rel="noreferrer">EPA</a>
          {" · "}<a className="underline" href={reports[1].href} target="_blank" rel="noreferrer">Google 2025</a>
        </p>
      </LessonShell>
    );
  }

  return (
    <LessonEnd
      {...shell}
      lead={copy("endLead")}
      points={Object.values(lessons.threeNumbers.points)}
    />
  );
}
