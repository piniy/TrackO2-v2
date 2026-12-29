"use client";

import NumberFlow from "@number-flow/react";
import { Check, ChevronDown, Circle } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { BadgeArt } from "@/features/badges/badge-art";
import { Link } from "@/i18n/navigation";
import { readItem, subscribe } from "@/lib/browser-storage";
import { CourseLink } from "./course-link";
import { lastCourseKey, parseProgress, pickContinue, progressKey } from "./progress";
import { useProgress } from "./use-progress";

type Course = { id: string; title: string; image: string; lessons: { id: string; title: string }[] };

function Bar({ done, total }: { done: number; total: number }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-primary/15" aria-hidden>
      <div
        className="h-full rounded-full bg-series-a transition-[width] duration-500 motion-reduce:transition-none"
        style={{ width: `${(done / total) * 100}%` }}
      />
    </div>
  );
}

/** Where to go on, and how far along all courses are. */
export function ContinueCard({ courses }: { courses: Course[] }) {
  const t = useTranslations("Study");
  const c = useTranslations("Course");
  const ids = courses.map(({ id, lessons }) => ({ id, lessons: lessons.map((lesson) => lesson.id) }));

  // One string, so the snapshot only changes when the saved progress does.
  const saved = useSyncExternalStore(
    subscribe,
    () =>
      JSON.stringify([
        readItem("local", lastCourseKey),
        ...ids.map(({ id }) => readItem("local", progressKey(id))),
      ]),
    () => "[]",
  );
  const [last = null, ...raw] = JSON.parse(saved) as (string | null)[];
  const stored: Record<string, string | null> = { [lastCourseKey]: last };
  ids.forEach(({ id }, index) => (stored[progressKey(id)] = raw[index] ?? null));

  const target = pickContinue(ids, (key) => stored[key] ?? null);
  const course = courses.find(({ id }) => id === target.course)!;
  const finished = ids.map(({ id, lessons }) => {
    const { completed } = parseProgress(stored[progressKey(id)] ?? null);
    return lessons.filter((lesson) => completed.includes(lesson)).length;
  });
  const done = finished[courses.indexOf(course)];
  const totals = [
    {
      label: t("lessonsDone"),
      value: finished.reduce((sum, count) => sum + count, 0),
      total: ids.reduce((sum, { lessons }) => sum + lessons.length, 0),
    },
    {
      label: t("coursesDone"),
      value: finished.filter((count, index) => count === ids[index].lessons.length).length,
      total: ids.length,
    },
  ];

  return (
    <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-night p-5 text-night-foreground sm:p-7">
        <Image src={course.image} width={96} height={96} alt="" className="size-20 shrink-0" />
        <div className="min-w-40 flex-1">
          <h2 className="text-title font-bold text-highlight">
            {t(target.started ? "continueTitle" : "startTitle")}
          </h2>
          <p className="font-semibold">{course.title}</p>
          <p className="text-sm">{course.lessons.find(({ id }) => id === target.lesson)!.title}</p>
        </div>
        <Button asChild size="lg" variant="secondary" className="max-sm:w-full">
          <Link href={`/belajar/${course.id}/${target.lesson}`}>{c(target.started ? "resume" : "start")}</Link>
        </Button>
        <div className="w-full">
          <Bar done={done} total={course.lessons.length} />
          <p className="mt-1 text-sm">{t("courseProgress", { done, total: course.lessons.length })}</p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        {totals.map(({ label, value, total }) => (
          <div key={label} className="flex flex-col justify-center rounded-3xl bg-card p-5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-title font-bold text-primary tabular-nums">
              <NumberFlow value={value} />/{total}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CourseCard({ id, title, summary, image, lessons }: Course & { summary: string }) {
  const t = useTranslations("Study");
  const core = useTranslations("Core");
  const { completed } = useProgress(id);
  const done = lessons.filter((lesson) => completed.includes(lesson.id)).length;
  const full = done === lessons.length;

  return (
    <article className="learn-row">
      <Image src={image} width={96} height={96} alt="" />
      <div className="min-w-0">
        <h3 className="text-lg leading-snug font-bold text-primary">{title}</h3>
        <p className="mt-1 text-pretty">{summary}</p>
      </div>
      <CourseLink course={id} title={title} lessons={lessons.map((lesson) => lesson.id)} />
      <div className="col-span-full flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <Bar done={done} total={lessons.length} />
          <p className="mt-1 text-sm font-semibold text-primary">
            {full ? t("courseDone") : t("courseProgress", { done, total: lessons.length })}
          </p>
        </div>
        {full && <BadgeArt id={id} earned className="size-16 shrink-0" />}
      </div>
      <details className="col-span-full">
        <summary>
          {core("lessons", { count: lessons.length })} <ChevronDown aria-hidden className="size-4" />
        </summary>
        <ol className="mt-1 grid sm:grid-cols-2">
          {lessons.map((lesson, number) => {
            const finished = completed.includes(lesson.id);
            const Icon = finished ? Check : Circle;
            return (
              <li key={lesson.id}>
                <Link href={`/belajar/${id}/${lesson.id}`}>
                  <Icon
                    role="img"
                    aria-label={t(finished ? "lessonDone" : "lessonTodo")}
                    className={`size-4 shrink-0 ${finished ? "text-series-a" : "text-muted-foreground"}`}
                  />
                  <span className="shrink-0 text-muted-foreground tabular-nums">{number + 1}</span>
                  <span className={finished ? "font-semibold" : undefined}>{lesson.title}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </details>
    </article>
  );
}
