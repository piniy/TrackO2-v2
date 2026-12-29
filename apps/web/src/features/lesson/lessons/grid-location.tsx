"use client";

import { useLocale, useMessages, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { completeLesson } from "@/features/course/use-progress";
import { Bars } from "@/features/lab/bars";
import { exact, grid } from "@/lib/science/cases";
import { findCountry } from "@/lib/science/footprint";
import { checkEqualKwh } from "../grid-answer";
import { LessonEnd } from "../lesson-end";
import { LessonShell } from "../lesson-shell";
import { Evidence, LabeledSlider, Panel } from "../parts";
import { Feedback, Question, useQuestion, toOptions } from "../question";

const total = 6;
const scope2 = "https://ghgprotocol.org/scope-2-guidance";
const ember = ["IDN", "SGP"].map((code) => findCountry(code)!.cif);
const source = "https://github.com/GoogleCloudPlatform/region-carbon-info/blob/main/data/yearly/2024.csv";
// Transfer case: the largest slider value that keeps Jakarta at or below Singapore.
const singaporeKwh = 10;
const slider = { min: 1, max: 10, step: 0.5 };
const singaporeGrams = singaporeKwh * grid.singapore;
const bestKwh = Math.floor(singaporeGrams / grid.jakarta / slider.step) * slider.step;

export function GridLocationLesson() {
  const t = useTranslations("Lesson");
  const copy = useTranslations("Lessons.gridLocation");
  const lessons = useMessages().Lessons;
  const guesses = toOptions(lessons.gridLocation.guesses);
  const reports = toOptions(lessons.gridLocation.reports, "3");
  const locale = useLocale();
  const [step, setStep] = useState(1);
  const [guess, setGuess] = useState<number | null>(null);
  const [jakarta, setJakarta] = useState(1);
  const [reversed, setReversed] = useState(false);
  const [proposal, setProposal] = useState(slider.max);
  const [proposalChecked, setProposalChecked] = useState(false);
  const report = useQuestion(reports);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkEqualKwh>>();

  const go = (to: number) => () => setStep(to);
  const next = { label: t("next"), onClick: go(step + 1) };
  const shell = { lesson: "lokasi" as const, step, total, onBack: step > 1 ? go(step - 1) : undefined };
  const format = (value: number, digits = 1) =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value);
  const sourceNote = <Evidence kind={copy("average")} source={copy("source")} href={source} />;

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
        title={copy("flipTitle")}
        lead={copy("flipLead")}
        visual={
          <Panel>
            <Bars
              title={copy("emissions")}
              units={["g CO₂e", "kg CO₂e"]}
              values={[exact(jakarta * grid.jakarta), exact(grid.singapore)]}
              names={[copy("jakartaAt", { kwh: format(jakarta) }), copy("singaporeAt", { kwh: format(1) })]}
            />
            <LabeledSlider
              label={copy("jakartaUse")}
              text={`${format(jakarta)} kWh`}
              value={jakarta}
              min={0.1}
              max={1}
              step={0.1}
              onChange={(value) => {
                setJakarta(value);
                if (value * grid.jakarta < grid.singapore) setReversed(true);
              }}
            />
            {sourceNote}
          </Panel>
        }
        action={{ ...next, disabled: !reversed }}
      >
        <p>
          {copy.rich("yourGuess", {
              guess: guess === null ? "" : guesses[guess].text,
              b: (chunks) => <strong>{chunks}</strong>,
            })}
        </p>
        {reversed && (
          <p role="status">{copy("flipped")}</p>
        )}
      </LessonShell>
    );
  }

  if (step === 3) {
    return (
      <LessonShell {...shell} title={copy("ruleTitle")} action={next}>
        <p className="rounded-lg bg-secondary p-4 text-center font-semibold">{copy("rule")}</p>
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border bg-card p-4">
            <dt>{copy("jakarta")}</dt>
            <dd className="mt-1 text-lg font-semibold">{format(grid.jakarta, 2)}</dd>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <dt>{copy("singapore")}</dt>
            <dd className="mt-1 text-lg font-semibold">{format(grid.singapore, 2)}</dd>
          </div>
        </dl>
        <p className="text-sm text-muted-foreground">{copy("factorUnit")}</p>
        <p>{copy("factorMeaning")}</p>
        <p>{copy("factorLimits")}</p>
        <h2 className="text-lg font-semibold">{copy("methodsTitle")}</h2>
        <p>{copy("methods")}</p>
        <p>{copy("certificates")}</p>
        <a className="text-sm underline" href={scope2} target="_blank" rel="noreferrer">GHG Protocol, Scope 2 Guidance</a>
        <h2 className="text-lg font-semibold">{copy("datasetsTitle")}</h2>
        <p>{copy("datasets", { indonesia: format(ember[0]), singapore: format(ember[1]) })}</p>
        <p>{copy("datasetsRule")}</p>
      </LessonShell>
    );
  }

  if (step === 4) {
    const solved = proposalChecked && proposal === bestKwh;
    const over = proposal * grid.jakarta > singaporeGrams;
    return (
      <LessonShell
        {...shell}
        title={copy("studioTitle")}
        lead={
          <p>
            {copy.rich("studioLead", {
              kwh: singaporeKwh,
              b: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>
        }
        visual={
          <Panel>
            {proposalChecked && (
              <Bars
                title={copy("emissions")}
                units={["g CO₂e", "kg CO₂e"]}
                values={[exact(proposal * grid.jakarta), exact(singaporeGrams)]}
                names={[copy("jakartaAt", { kwh: format(proposal) }), copy("singaporeAt", { kwh: format(singaporeKwh) })]}
              />
            )}
            <p>
              {copy("factors", { jakarta: format(grid.jakarta, 2), singapore: format(grid.singapore, 2) })}
            </p>
            <LabeledSlider
              label={copy("jakartaUse")}
              text={`${format(proposal)} kWh`}
              value={proposal}
              {...slider}
              onChange={(value) => {
                setProposal(value);
                setProposalChecked(false);
              }}
            />
            {sourceNote}
          </Panel>
        }
        action={
          solved
            ? {
                label: report.passed ? t("next") : t("check"),
                disabled: report.value === null,
                onClick: () => {
                  if (!report.passed) return report.check();
                  setStep(5);
                },
              }
            : { label: t("check"), onClick: () => setProposalChecked(true), disabled: proposalChecked }
        }
      >
        <div role="status">
          {proposalChecked && (
            <Feedback correct={solved}>
              {solved
                ? copy("exact")
                : over
                  ? copy("over")
                  : copy("under")}
            </Feedback>
          )}
        </div>
        {solved && <Question prompt={copy("reportQuestion")} {...report.props} />}
      </LessonShell>
    );
  }

  if (step === 5) {
    const passed = result === "correct";
    return (
      <LessonShell {...shell} title={copy("finalTitle")} action={passed ? next : undefined}>
        <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          const feedback = checkEqualKwh(answer);
          setResult(feedback);
          if (feedback === "correct") completeLesson("jejak-lingkungan-ai", "lokasi");
        }}>
          <label htmlFor="equal-kwh" className="block">
            {copy("finalPrompt", { jakarta: format(grid.jakarta, 2), singapore: format(grid.singapore, 2) })}
          </label>
          <div className="flex items-center gap-3">
            <Input id="equal-kwh" className="max-w-40" inputMode="decimal" value={answer}
              onChange={(event) => { setAnswer(event.target.value); setResult(undefined); }} />
            kWh
          </div>
          {!passed && <Button type="submit" size="lg">{t("check")}</Button>}
          <div role="status">{result && <Feedback correct={passed}>{copy(result)}</Feedback>}</div>
        </form>
        {sourceNote}
      </LessonShell>
    );
  }

  return (
    <LessonEnd
      {...shell}
      lead={copy("endLead")}
      points={Object.values(lessons.gridLocation.points)}
    />
  );
}
