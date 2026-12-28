"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { Badge } from "@/content/badges";
import { CourseLink } from "@/features/course/course-link";
import { readItem, subscribe } from "@/lib/browser-storage";
import { BadgeArt } from "./badge-art";
import { countSteps, earnedKey, parseEarned } from "./badges";
import { land } from "./motion";

type Course = { id: string; title: string; lessons: string[] };
const kinds = ["course", "skill", "path"] as const;
const read = (key: string) => readItem("local", key);

export function BadgeProfile({ badges, courses }: { badges: Badge[]; courses: Course[] }) {
  const t = useTranslations("Badges");
  const locale = useLocale();
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string>();

  // One string, so the snapshot only changes when the saved progress does.
  const saved = useSyncExternalStore(
    subscribe,
    () => JSON.stringify([read(earnedKey), countSteps(badges, read)]),
    () => '["",{}]',
  );
  const items = useMemo(() => {
    const [record, done] = JSON.parse(saved) as [string | null, Record<string, number>];
    const earned = parseEarned(record);
    return badges.map((badge) => ({
      ...badge,
      done: done[badge.id] ?? 0,
      earned: badge.id in earned || done[badge.id] === badge.steps.length,
      date: earned[badge.id],
    }));
  }, [badges, saved]);

  useEffect(() => {
    if (list.current) land(list.current);
  }, []);

  const status = ({ earned, date, done, steps }: (typeof items)[number]) => {
    if (earned)
      return date ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(date)) : t("earned");
    return steps.length > 1 ? t("progress", { done, total: steps.length }) : t("locked");
  };

  const next = items
    .filter(({ kind, available, earned }) => kind === "course" && available && !earned)
    .sort((a, b) => b.done / b.steps.length - a.done / a.steps.length)[0];
  const nextCourse = next && courses.find(({ id }) => id === next.id);
  const selected = items.find(({ id }) => id === open);

  return (
    <div ref={list}>
      <p className="mt-2 text-muted-foreground">
        {t("count", { done: items.filter(({ earned }) => earned).length, total: items.length })}. {t("local")}
      </p>

      {next && nextCourse && (
        <div className="mt-6 flex flex-wrap items-center gap-5 rounded-xl border bg-card p-5">
          <BadgeArt id={next.id} earned={false} className="size-22 shrink-0" />
          <div className="min-w-48 flex-1">
            <h2 className="text-lg font-bold">{next.name}</h2>
            <div className="my-2 h-2.5 overflow-hidden rounded-full bg-secondary" aria-hidden>
              <div className="h-full rounded-full bg-primary" style={{ width: `${(next.done / next.steps.length) * 100}%` }} />
            </div>
            <p className="text-sm text-muted-foreground">{t("left", { count: next.steps.length - next.done })}</p>
          </div>
          <CourseLink course={nextCourse.id} title={nextCourse.title} lessons={nextCourse.lessons} />
        </div>
      )}

      {kinds.map((kind) => (
        <section key={kind} className="mt-9">
          <h2 className="text-lg font-bold">{t(kind)}</h2>
          <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(8.25rem,1fr))] gap-x-3 gap-y-5">
            {items
              .filter((item) => item.kind === kind)
              .map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    data-badge={item.id}
                    onClick={() => setOpen(item.id)}
                    className="group flex size-full flex-col items-center gap-1 rounded-xl px-1 py-2 text-center outline-none focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    <BadgeArt
                      id={item.id}
                      earned={item.earned}
                      className="size-25 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
                    />
                    <strong className="mt-1 leading-tight">{item.name}</strong>
                    <span className="text-sm text-muted-foreground">{status(item)}</span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}

      {selected && (
        <dialog
          key={selected.id}
          ref={(element) => {
            if (element && !element.open) element.showModal();
          }}
          onClose={() => setOpen(undefined)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          aria-labelledby="badge-name"
          className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-xl bg-card text-foreground backdrop:bg-night/70"
        >
          <form method="dialog" className="flex flex-col items-center p-7 text-center">
            <BadgeArt id={selected.id} earned={selected.earned} className="mb-5 size-36" />
            <h2 id="badge-name" className="text-title font-bold">
              {selected.name}
            </h2>
            <p className="mt-2">{selected.earned ? selected.got : selected.how}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {selected.earned || selected.available ? status(selected) : t("soon")}
            </p>
            <Button className="mt-5 w-full">{t("close")}</Button>
          </form>
        </dialog>
      )}
    </div>
  );
}
