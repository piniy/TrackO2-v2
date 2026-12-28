"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { coreHref, corePath, type CoreLesson } from "./core-path";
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
    <LessonShell {...shell} title={t("finished")}>
      <p className="text-lg">{lead}</p>
      <ul className="list-disc space-y-2 pl-6">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        {next && (
          <Button asChild>
            <Link href={coreHref(next.id)}>{t("nextLesson", { title: next.title[locale] })}</Link>
          </Button>
        )}
        <Button asChild variant={next ? "outline" : "default"}>
          <Link href="/belajar/lab">{t("openLab")}</Link>
        </Button>
      </div>
    </LessonShell>
  );
}
