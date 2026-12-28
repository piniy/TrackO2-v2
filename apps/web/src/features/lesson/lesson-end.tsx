"use client";

import { Check, Trophy } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { afterCore, coreCourse, coreHref, corePath, type CoreLesson } from "./core-path";
import { LessonShell } from "./lesson-shell";

type Props = {
  step: number;
  total: number;
  onBack?: () => void;
  lesson: CoreLesson;
  lead: string;
  points: string[];
};

export function LessonEnd({ lesson, lead, points, ...shell }: Props) {
  const t = useTranslations("Lesson");
  const locale = useLocale();
  const next = corePath[corePath.findIndex((item) => item.id === lesson) + 1];

  return (
    <LessonShell lesson={lesson} {...shell} title={t("finished")}>
      <Card className="study-panel p-5 text-base ring-0 sm:p-6">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--learn-sun)] text-night motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500">
            <Trophy aria-hidden />
          </span>
          <p className="text-lg">{lead}</p>
        </div>
        <ul className="space-y-3">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-series-a" />
              {point}
            </li>
          ))}
        </ul>
      </Card>
      <div className="flex flex-wrap gap-3">
        {next && (
          <Button asChild className="h-auto min-h-12 max-w-full py-3 whitespace-normal">
            <Link href={coreHref(next.id)}>{t("nextLesson", { title: next.title[locale] })}</Link>
          </Button>
        )}
        <Button asChild variant={next ? "outline" : "default"}>
          <Link href="/belajar/lab">{t("openLab")}</Link>
        </Button>
        {afterCore[lesson] && (
          <Button asChild variant="ghost">
            <Link href={`/belajar/${coreCourse}/${afterCore[lesson]}`}>{t("course")}</Link>
          </Button>
        )}
      </div>
    </LessonShell>
  );
}
