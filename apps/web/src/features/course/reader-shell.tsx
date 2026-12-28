"use client";

import { ArrowLeftIcon, CheckIcon, PanelLeftIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";
import { savePosition, useProgress, useProgressUnsaved } from "./use-progress";

type Lesson = { id: string; title: string };
type Props = { course: string; title: string; lessons: Lesson[]; children: ReactNode };

export function ReaderShell({ course, title, lessons, children }: Props) {
  const t = useTranslations("Course");
  const { lesson } = useParams<{ lesson?: string }>();
  const unsaved = useProgressUnsaved(course);
  const [sidebar, setSidebar] = useState(true);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    if (lesson) savePosition(course, lesson);
  }, [course, lesson]);

  const list = (
    <LessonList
      course={course}
      lessons={lessons}
      current={lesson}
      onNavigate={() => setSheet(false)}
    />
  );

  return (
    <div className="-mt-7">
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
        <p role="status" className="text-sm text-muted-foreground">
          {unsaved && t("unsaved")}
        </p>
      </div>
      <div className="flex items-start gap-8">
        <aside
          id="chapters"
          hidden={!sidebar}
          className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-64 shrink-0 overflow-y-auto rounded-xl border bg-card p-2 lg:not-[[hidden]]:block"
        >
          <p className="p-3 font-bold text-primary">{title}</p>
          {list}
        </aside>
        <article className="mx-auto w-full max-w-4xl min-w-0 rounded-xl border bg-card p-4 wrap-anywhere sm:p-8 lg:p-11">
          {children}
        </article>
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
      <ol>
        {lessons.map(({ id, title }) => (
          <li key={id}>
            <Link
              href={`/belajar/${course}/${id}`}
              onClick={onNavigate}
              aria-current={id === current ? "page" : undefined}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm text-primary hover:bg-accent aria-[current=page]:bg-secondary aria-[current=page]:font-semibold"
            >
              {title}
              {completed.includes(id) && (
                <>
                  <CheckIcon className="ml-auto size-4 shrink-0" aria-hidden />
                  <span className="sr-only">({t("done")})</span>
                </>
              )}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
