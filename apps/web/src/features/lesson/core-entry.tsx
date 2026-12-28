"use client";

import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/features/course/use-progress";
import { Link } from "@/i18n/navigation";
import { coreCourse, coreHref, corePath, resumeAt } from "./core-path";
import { Question } from "./question";

const subscribe = () => () => {};

/** A first guess for new visitors, or the way back in for returning ones, above the lesson list. */
export function CoreEntry() {
  const t = useTranslations("Core");
  const locale = useLocale();
  const progress = useProgress(coreCourse);
  const [guess, setGuess] = useState<number | null>(null);
  // Saved progress is unknown until hydration, so neither version shows before that.
  const ready = useSyncExternalStore(subscribe, () => true, () => false);

  const started = corePath.some(
    (lesson) => lesson.id === progress.position || progress.completed.includes(lesson.id),
  );
  const next = resumeAt(progress);

  return (
    <>
      <div className={`mt-6 rounded-xl border bg-card p-5 sm:p-6 ${ready ? "" : "invisible"}`}>
        {started ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-lg font-semibold">{next ? next.title[locale] : t("finished")}</p>
            <Button asChild size="lg">
              <Link href={next ? coreHref(next.id) : "/belajar/lab"}>{next ? t("resume") : t("lab")}</Link>
            </Button>
          </div>
        ) : (
          <>
            <Question
              prompt={t("guess")}
              options={[{ text: t("few") }, { text: t("some") }, { text: t("many") }]}
              value={guess}
              onChange={setGuess}
            />
            <div role="status">
              {guess !== null && (
                <p className="mt-4">
                  {t.rich("answer", {
                    b: (text) => <strong>{text}</strong>,
                    source: (text) => (
                      <a
                        href="https://arxiv.org/abs/2311.16863"
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4"
                      >
                        {text}
                      </a>
                    ),
                  })}
                </p>
              )}
            </div>
            {guess !== null && (
              <Button asChild size="lg" className="mt-4">
                <Link href={coreHref(corePath[0].id)}>{t("find")}</Link>
              </Button>
            )}
          </>
        )}
      </div>

      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {corePath.map((lesson, index) => {
          const done = progress.completed.includes(lesson.id);
          return (
            <li key={lesson.id}>
              <Link
                href={coreHref(lesson.id)}
                className="flex min-h-14 items-center gap-3 rounded-lg border bg-card px-4 py-3 font-medium outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full border tabular-nums ${done ? "border-primary bg-primary text-primary-foreground" : ""}`}
                >
                  {done ? <Check className="size-4" role="img" aria-label={t("done")} /> : index + 1}
                </span>
                {lesson.title[locale]}
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
