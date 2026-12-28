"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { useProgress } from "./use-progress";

export function CourseLink({
  course,
  title,
  lessons,
}: {
  course: string;
  title: string;
  lessons: string[];
}) {
  const t = useTranslations("Course");
  const { position, completed } = useProgress(course);
  const last = lessons.find((id) => id === position);
  const finished = lessons.every((id) => completed.includes(id));
  const label = finished ? t("review") : last ? t("resume") : t("start");

  return (
    <Button asChild>
      <Link href={`/belajar/${course}/${last ?? lessons[0]}`} aria-label={`${label}: ${title}`}>
        {label}
      </Link>
    </Button>
  );
}
