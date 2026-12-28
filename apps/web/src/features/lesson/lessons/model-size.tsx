"use client";

import { useMessages, useTranslations } from "next-intl";
import { useState } from "react";
import { FootprintLab } from "@/features/lab/footprint-lab";
import { completeLesson } from "@/features/course/use-progress";
import { estimate, type Length, type Scenario } from "@/lib/science/footprint";
import { LessonEnd } from "../lesson-end";
import { LessonShell } from "../lesson-shell";
import { Question, useQuestion, toOptions } from "../question";

const total = 6;
const base: Scenario = { model: "gpt-4o", length: "short", count: 1, country: "IDN" };
const pair = (length: Length): Scenario[] => [
  { ...base, length },
  { ...base, length, model: "gpt-4o-mini" },
];
const deepseek = ["deepseek-r1-native", "deepseek-r1-azure", "deepseek-v3-native", "deepseek-v3-azure"];
const post: Scenario = { ...base, model: "deepseek-r1-native", length: "long" };
const limitWh = 10;

export function ModelSizeLesson() {
  const t = useTranslations("Lesson");
  const copy = useTranslations("Lessons.modelSize");
  const lessons = useMessages().Lessons;
  const guesses = toOptions(lessons.modelSize.guesses);
  const conclusions = toOptions(lessons.modelSize.conclusions, "2");
  const rewrites = toOptions(lessons.modelSize.rewrites, "3");
  const [step, setStep] = useState(1);
  const [guess, setGuess] = useState<number | null>(null);
  const [length, setLength] = useState<Length>("short");
  const [triedLength, setTriedLength] = useState(false);
  const [range, setRange] = useState(false);
  const conclusion = useQuestion(conclusions);
  const [fix, setFix] = useState<Scenario>(post);
  const rewrite = useQuestion(rewrites);

  const go = (to: number) => () => setStep(to);
  const next = { label: t("next"), onClick: go(step + 1) };
  const shell = { lesson: "prompt" as const, step, total, onBack: step > 1 ? go(step - 1) : undefined };

  if (step === 1) {
    return (
      <LessonShell
        {...shell}
        title={copy("guessTitle")}
        lead={copy("guessLead")}
        action={{ ...next, disabled: guess === null }}
      >
        <Question
          prompt={copy("guessQuestion")}
          options={guesses}
          value={guess}
          onChange={setGuess}
        />
      </LessonShell>
    );
  }

  if (step === 2) {
    return (
      <LessonShell
        {...shell}
        title={copy("lengthTitle")}
        lead={copy("lengthLead")}
        visual={
          <FootprintLab
            scenarios={pair(length)}
            onChange={([first]) => {
              setLength(first.length);
              setTriedLength(true);
            }}
            controls={["length"]}
            edit="all"
            range={false}
          />
        }
        action={{ ...next, disabled: !triedLength }}
      >
        <p>
          {copy.rich(guess === 1 ? "guessRight" : "guessWrong", {
            guess: guess === null ? "" : guesses[guess].text,
            b: (chunks) => <strong>{chunks}</strong>,
          })}
        </p>
        {triedLength && <p>{copy("lengthResult")}</p>}
      </LessonShell>
    );
  }

  if (step === 3) {
    return (
      <LessonShell
        {...shell}
        title={copy("rangeTitle")}
        lead={copy("rangeLead")}
        visual={
          <FootprintLab
            scenarios={pair(length)}
            onChange={([first]) => setLength(first.length)}
            controls={["length"]}
            edit="all"
            range={range}
            onRangeChange={setRange}
          />
        }
        action={
          conclusion.passed
            ? next
            : { label: t("check"), onClick: conclusion.check, disabled: conclusion.value === null }
        }
      >
        {(range || conclusion.value !== null) && (
          <Question prompt={copy("rangeQuestion")} {...conclusion.props} />
        )}
      </LessonShell>
    );
  }

  if (step === 4) {
    return (
      <LessonShell {...shell} title={copy("methodTitle")} action={next}>
        <p>{copy("method")}</p>
        <p className="rounded-lg bg-secondary p-4 text-center font-semibold">{copy("rule")}</p>
        <p>{copy("hardware")}</p>
        <p className="text-sm text-muted-foreground">
          <a
            href="https://arxiv.org/abs/2505.09598"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >{copy("source")}</a>
        </p>
      </LessonShell>
    );
  }

  if (step === 5) {
    const energy = estimate(fix)!.energy;
    const isR1 = fix.model.startsWith("deepseek-r1");
    const solved = isR1 && energy.high < limitWh;
    return (
      <LessonShell
        {...shell}
        title={copy("fixTitle")}
        lead={
          <>
            <blockquote className="border-l-4 border-primary pl-4">{copy("post")}</blockquote>
            <p className="mt-3 text-base">
              {copy("fixTask", { limit: limitWh })}
            </p>
          </>
        }
        visual={
          <FootprintLab
            scenarios={[post, fix]}
            onChange={([, second]) => setFix(second)}
            controls={["model"]}
            edit={1}
            modelIds={deepseek}
            range
          />
        }
        action={{
          label: solved && rewrite.passed ? t("next") : t("check"),
          disabled: !solved || rewrite.value === null,
          onClick: () => {
            if (!rewrite.passed) return rewrite.check();
            completeLesson("jejak-lingkungan-ai", "prompt");
            setStep(6);
          },
        }}
      >
        {!isR1 && (
          <p role="status" className="rounded-lg bg-notice p-4">{copy("wrongModel")}</p>
        )}
        {solved && <Question prompt={copy("rewriteQuestion")} {...rewrite.props} />}
      </LessonShell>
    );
  }

  return (
    <LessonEnd
      {...shell}
      lead={copy("endLead")}
      points={Object.values(lessons.modelSize.points)}
    />
  );
}
