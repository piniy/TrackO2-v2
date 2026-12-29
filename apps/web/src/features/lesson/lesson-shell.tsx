"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { lessonImages } from "@/content/courses/illustrations";
import { StudyHeading } from "@/features/course/study-heading";
import { Highlighter } from "@/features/course/highlighter";
import { coreCourse, type CoreLesson } from "./core-path";
import { Link } from "@/i18n/navigation";

type Props = {
  lesson: CoreLesson;
  step: number;
  total: number;
  title: string;
  lead?: ReactNode;
  visual?: ReactNode;
  children?: ReactNode;
  onBack?: () => void;
  action?: { label: string; onClick: () => void; disabled?: boolean };
};

/** One step per screen: task, visual, explanation, with the action always in reach. */
export function LessonShell({ lesson, step, total, title, lead, visual, children, onBack, action }: Props) {
  const t = useTranslations("Lesson");
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);

  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  return (
    <article data-topic={lesson} className={`study-core mx-auto ${visual ? "max-w-5xl" : "max-w-2xl"}`}>
      <div className="-mt-7 mb-4 flex items-center gap-4">
        <Button asChild variant="secondary" size="icon" className="rounded-full">
          <Link href="/belajar" aria-label={t("exit")}>
            <X />
          </Link>
        </Button>
        <div
          role="progressbar"
          aria-label={t("progress", { step, total })}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={step}
          className="h-3 flex-1 overflow-hidden rounded-full bg-primary/10"
        >
          <div
            className="h-full rounded-full bg-series-a transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(step / total) * 100}%` }}
          />
        </div>
        <span className="text-sm font-semibold text-primary tabular-nums" aria-hidden>
          {step}/{total}
        </span>
      </div>

      <StudyHeading title={title} image={`/images/${lessonImages[lesson]}.webp`} headingRef={heading}>
        {lead}
      </StudyHeading>
      <Highlighter key={lesson} course={coreCourse} lesson={lesson}>
      <div className={visual ? "mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "mt-5"}>
        {visual && <div className="min-w-0">{visual}</div>}
        <div className="min-w-0 space-y-5">{children}</div>
      </div>
      </Highlighter>

      <div className="study-actions sticky bottom-0 z-30 mt-4 flex items-center justify-between gap-3 bg-background py-3">
        {onBack && (
          <Button variant="secondary" size="lg" className="px-4" onClick={onBack}>
            <ArrowLeft /> {t("back")}
          </Button>
        )}
        {action && (
          <Button
            size="lg"
            className="ml-auto h-auto min-h-12 flex-1 py-3 text-base whitespace-normal sm:max-w-60"
            onClick={action.onClick}
            disabled={action.disabled}
          >
            {action.label} <ArrowRight aria-hidden />
          </Button>
        )}
      </div>
    </article>
  );
}
