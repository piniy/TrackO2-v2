"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link, useRouter } from "@/i18n/navigation";
import { readItem } from "@/lib/browser-storage";
import { parseProgress, progressKey } from "./progress";

/** Opens the lesson in an old `#lesson` link, then the last one read, then the first. */
export function CourseEntry({ course, lessons }: { course: string; lessons: string[] }) {
  const t = useTranslations("Course");
  const router = useRouter();

  useEffect(() => {
    const linked = window.location.hash.slice(1).replace(/-(en|zh-CN)$/, "");
    const { position } = parseProgress(readItem("local", progressKey(course)));
    const lesson = [linked, position].find((id) => id && lessons.includes(id)) ?? lessons[0];
    router.replace(`/belajar/${course}/${lesson}`);
  }, [course, lessons, router]);

  return (
    <Button asChild className="mt-6">
      <Link href={`/belajar/${course}/${lessons[0]}`}>{t("start")}</Link>
    </Button>
  );
}
