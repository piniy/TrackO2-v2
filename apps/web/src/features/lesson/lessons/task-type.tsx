"use client";

import { FileText, ImageIcon, ScanText, Tags } from "lucide-react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { VideoPlayer } from "@/features/course/media";
import { assignment, checkBudget, taskBudget } from "../task-budget";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { completeLesson } from "@/features/course/use-progress";
import { Bars } from "@/features/lab/bars";
import { exact, spread, taskSpread, taskWh, tasks, type TaskId } from "@/lib/science/cases";
import { LessonEnd } from "../lesson-end";
import { LessonShell } from "../lesson-shell";
import { Evidence, LabeledSlider, Panel } from "../parts";
import { Feedback, Question, useQuestion, toOptions } from "../question";

const total = 6;
const source = "https://arxiv.org/abs/2311.16863";
// Shuffled on purpose. The answer is the order by energy.
const toRank = ["text", "classification", "image", "caption"] as const;
const taskIcons = { text: FileText, classification: Tags, image: ImageIcon, caption: ScanText };
const answer = [...toRank].sort((a, b) => taskWh(b) - taskWh(a));
const limitWh = 30;
const logAxis = { from: 0.001, to: 10 };

export function TaskTypeLesson({ diffusion }: { diffusion: ReactNode }) {
  const t = useTranslations("Lesson");
  const copy = useTranslations("Lessons.taskType");
  const lessons = useMessages().Lessons;
  const conclusions = toOptions(lessons.taskType.conclusions, "2");
  const advice = toOptions(lessons.taskType.advice, "2");
  const locale = useLocale();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkBudget>>();
  const [showSpread, setShowSpread] = useState(true);
  const [step, setStep] = useState(1);
  const [ranking, setRanking] = useState<TaskId[]>([]);
  const [hideImage, setHideImage] = useState(false);
  const [log, setLog] = useState(false);
  const conclusion = useQuestion(conclusions);
  const [images, setImages] = useState(20);
  const [texts, setTexts] = useState(200);
  const plan = useQuestion(advice);

  const nameOf = (id: TaskId) => lessons.tasks[id];

  const go = (to: number) => () => setStep(to);
  const next = { label: t("next"), onClick: go(step + 1) };
  const shell = { lesson: "tugas" as const, step, total, onBack: step > 1 ? go(step - 1) : undefined };
  const format = (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);

  if (step === 1) {
    return (
      <LessonShell
        {...shell}
        title={copy("rankTitle")}
        lead={copy("why")}
        action={{ ...next, disabled: ranking.length < toRank.length }}
      >
        {diffusion}
        <VideoPlayer id="iv-5mZ_9CPY" title="But how do AI images and videos actually work?" start={496}>
          {copy("video")}
        </VideoPlayer>
        <p>{copy("rankLead")}</p>
        <ul className="grid gap-3">
          {toRank.map((id) => {
            const Icon = taskIcons[id];
            const place = ranking.indexOf(id) + 1;
            return (
              <li key={id}>
                <Button
                  variant="outline"
                  type="button"
                  aria-pressed={place > 0}
                  onClick={() =>
                    setRanking((items) =>
                      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
                    )
                  }
                  className="study-rank h-auto min-h-16 w-full justify-start gap-3 px-4 py-3 text-left text-base whitespace-normal"
                >
                  <Icon aria-hidden className="size-5 shrink-0" />
                  {nameOf(id)}
                  <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full border border-primary/40 font-semibold tabular-nums">
                    {place || ""}
                  </span>
                </Button>
              </li>
            );
          })}
        </ul>
      </LessonShell>
    );
  }

  if (step === 2) {
    const shown = hideImage ? tasks.slice(1) : tasks;
    const matches = answer.filter((id, index) => ranking[index] === id).length;
    return (
      <LessonShell
        {...shell}
        title={copy("dataTitle")}
        lead={copy("conversion")}
        visual={
          <Panel>
            <p>{copy("dataLead")}</p>
            <div className="flex min-h-11 items-center gap-3">
              <Switch id="hide-image" checked={hideImage} onCheckedChange={setHideImage} />
              <label htmlFor="hide-image">{copy("hide")}</label>
            </div>
            <div className="flex min-h-11 items-center gap-3">
              <Switch id="log-scale" checked={log} onCheckedChange={setLog} />
              <label htmlFor="log-scale">{copy("log")}</label>
            </div>
            <Bars
              title={copy("average")}
              units={["Wh", "kWh"]}
              values={shown.map((task) => exact(task.wh))}
              names={shown.map((task) => nameOf(task.id))}
              lettered={false}
              log={log ? logAxis : undefined}
            />
            <p role="status" className="empty:hidden">
              {log && copy("logNote")}
            </p>
            <Evidence kind={copy("measured")} source={copy("source")} href={source} />
          </Panel>
        }
        action={next}
      >
        <div>
          <p className="font-semibold">{copy("measuredOrder")}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-6">
            {answer.map((id) => (
              <li key={id}>{nameOf(id)}</li>
            ))}
          </ol>
        </div>
        <p>
          {matches === answer.length
            ? copy("same")
            : copy("partly", { matches, total: answer.length })}
        </p>
      </LessonShell>
    );
  }

  if (step === 3) {
    return (
      <LessonShell
        {...shell}
        title={copy("spreadTitle")}
        lead={copy("spreadLead")}
        visual={
          <Panel>
            <div className="flex min-h-11 items-center gap-3">
              <Switch id="spread" checked={showSpread} onCheckedChange={setShowSpread} />
              <label htmlFor="spread">{copy("spreadToggle")}</label>
            </div>
            <Bars
              title={copy("perRequest")}
              units={["Wh", "kWh"]}
              values={[spread(taskWh("image"), taskSpread.image), spread(taskWh("text"), taskSpread.text)]}
              names={[nameOf("image"), nameOf("text")]}
              range={showSpread}
            />
            <Evidence kind={copy("measured")} source={copy("source")} href={source} />
          </Panel>
        }
        action={
          conclusion.passed
            ? next
            : { label: t("check"), onClick: conclusion.check, disabled: conclusion.value === null }
        }
      >
        <p>{copy("deviation")}</p>
        <figure className="space-y-2">
          <a href="/images/papers/luccioni-2024-fig2.webp" target="_blank" rel="noreferrer">
            <Image src="/images/papers/luccioni-2024-fig2.webp" width={1410} height={450} alt={copy("plotAlt")} unoptimized />
          </a>
          <figcaption className="text-sm">
            {copy("plot")}{" "}
            <a className="underline" href={source} target="_blank" rel="noreferrer">Luccioni, Jernite &amp; Strubell (2024), Fig. 2</a>
            {" · "}<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
          </figcaption>
        </figure>
        <Question prompt={copy("spreadQuestion")} {...conclusion.props} />
      </LessonShell>
    );
  }

  if (step === 4) {
    const { image: imageWh, text: textWh, total: estimate } = taskBudget(images, texts);
    const solved = estimate <= limitWh;
    return (
      <LessonShell
        {...shell}
        title={copy("cafeTitle")}
        lead={
          <p>
            {copy("cafeLead", { limit: limitWh })}
          </p>
        }
        visual={
          <Panel>
            <Bars
              title={copy("total", { wh: format(estimate) })}
              units={["Wh", "kWh"]}
              values={[exact(imageWh), exact(textWh)]}
              names={[copy("images"), copy("texts")]}
              lettered={false}
            />
            <div className="space-y-4 border-t pt-5">
              <LabeledSlider
                label={copy("imageTries")}
                text={String(images)}
                value={images}
                min={1}
                max={20}
                step={1}
                onChange={setImages}
              />
              <LabeledSlider
                label={copy("textTries")}
                text={String(texts)}
                value={texts}
                min={30}
                max={200}
                step={10}
                onChange={setTexts}
              />
            </div>
            <Evidence kind={copy("simulated")} source={copy("simulatedFrom")} href={source} />
          </Panel>
        }
        action={{
          label: solved && plan.passed ? t("next") : t("check"),
          disabled: !solved || plan.value === null,
          onClick: () => {
            if (!plan.passed) return plan.check();
            setStep(5);
          },
        }}
      >
        <p>{copy("example")}</p>
        {!solved && texts === 30 && (
          <p role="status" className="rounded-lg bg-notice p-4">
            {copy("fewestTexts", { limit: limitWh })}
          </p>
        )}
        {solved && <Question prompt={copy("adviceQuestion")} {...plan.props} />}
      </LessonShell>
    );
  }

  if (step === 5) {
    const passed = result === "correct";
    return (
      <LessonShell {...shell} title={copy("finalTitle")} lead={copy("limits")} action={passed ? next : undefined}>
        <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          const feedback = checkBudget(value);
          setResult(feedback);
          if (feedback === "correct") completeLesson("jejak-lingkungan-ai", "tugas");
        }}>
          <label htmlFor="task-wh" className="block">{copy("finalPrompt", assignment)}</label>
          <div className="flex items-center gap-3">
            <Input id="task-wh" className="max-w-40" inputMode="decimal" value={value}
              onChange={(event) => { setValue(event.target.value); setResult(undefined); }} />
            Wh
          </div>
          {!passed && <Button type="submit" size="lg">{t("check")}</Button>}
          <div role="status">{result && <Feedback correct={passed}>{copy(result)}</Feedback>}</div>
        </form>
        <Evidence kind={copy("simulated")} source={copy("source")} href={source} />
      </LessonShell>
    );
  }

  return (
    <LessonEnd
      {...shell}
      lead={copy("endLead")}
      points={Object.values(lessons.taskType.points)}
    />
  );
}
