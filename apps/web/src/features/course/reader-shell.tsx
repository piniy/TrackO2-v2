"use client";

import { ArrowLeftIcon, CheckIcon, PanelLeftIcon, Trophy, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";
import { savePosition, useProgress, useProgressUnsaved } from "./use-progress";

type Lesson = { id: string; title: string };
type Props = { course: string; title: string; lessons: Lesson[]; children: ReactNode };

export function ReaderShell({ course, title, lessons, children }: Props) {
  const t = useTranslations("Course");
  const { lesson } = useParams<{ lesson?: string }>();
  const { completed } = useProgress(course);
  const done = lessons.filter(({ id }) => completed.includes(id)).length;
  const unsaved = useProgressUnsaved(course);
  const [sidebar, setSidebar] = useState(true);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    if (lesson) savePosition(course, lesson);
  }, [course, lesson]);

  const list = <LessonList course={course} lessons={lessons} current={lesson} onNavigate={() => setSheet(false)} />;

  return (
    <div className="study-reader -mt-7" data-topic={course === "memahami-ai" ? lesson : course}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Button asChild variant="secondary" size="icon">
          <Link href="/belajar" aria-label={t("back")} title={t("back")}>
            <ArrowLeftIcon />
          </Link>
        </Button>
        <Sheet open={sheet} onOpenChange={setSheet}>
          <SheetTrigger asChild>
            <Button variant="secondary" className="lg:hidden">
              <PanelLeftIcon />
              {t("chapters")}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            showCloseButton={false}
            aria-describedby={undefined}
            className="overflow-y-auto p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <SheetTitle className="px-3 font-bold text-primary">{title}</SheetTitle>
              <SheetClose asChild>
                <Button variant="ghost" size="icon" aria-label={t("close")}>
                  <XIcon />
                </Button>
              </SheetClose>
            </div>
            {list}
          </SheetContent>
        </Sheet>
        <Button
          variant="secondary"
          className="hidden lg:inline-flex"
          aria-expanded={sidebar}
          aria-controls="chapters"
          onClick={() => setSidebar(!sidebar)}
        >
          <PanelLeftIcon />
          {t("chapters")}
        </Button>
        <div className="ml-auto flex items-center gap-2 text-sm font-semibold text-primary tabular-nums">
          <AnimatedCircularProgressBar label={title} value={done} max={lessons.length}>
            <Trophy className="size-4" aria-hidden />
          </AnimatedCircularProgressBar>
          {done}/{lessons.length} <span className="max-sm:sr-only">{t("done")}</span>
        </div>
        <p role="status" className="w-full text-sm text-muted-foreground empty:hidden">
          {unsaved && t("unsaved")}
        </p>
      </div>
      <div className="flex items-start gap-6">
        <aside
          id="chapters"
          hidden={!sidebar}
          className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-72 shrink-0 overflow-y-auto rounded-3xl bg-card p-3 lg:not-[[hidden]]:block"
        >
          <p className="mb-2 p-3 text-lg font-bold tracking-tight text-primary">{title}</p>
          {list}
        </aside>
        <article className="mx-auto w-full max-w-3xl min-w-0 wrap-anywhere">{children}</article>
      </div>
    </div>
  );
}

function LessonList({
  course,
  lessons,
  current,
  onNavigate,
}: {
  course: string;
  lessons: Lesson[];
  current?: string;
  onNavigate: () => void;
}) {
  const t = useTranslations("Course");
  const { completed } = useProgress(course);

  return (
    <nav aria-label={t("chapters")}>
      <ol className="grid gap-1">
        {lessons.map(({ id, title }, index) => (
          <li key={id}>
            <Link
              href={`/belajar/${course}/${id}`}
              onClick={onNavigate}
              aria-current={id === current ? "page" : undefined}
              className="group flex min-h-12 items-center gap-3 rounded-xl p-2 text-sm font-medium text-primary outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-primary aria-[current=page]:bg-highlight aria-[current=page]:font-bold"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary font-semibold group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground">
                {completed.includes(id) ? (
                  <CheckIcon className="size-4" role="img" aria-label={t("done")} />
                ) : (
                  index + 1
                )}
              </span>
              {title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
