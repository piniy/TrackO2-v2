"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { Badge } from "@/content/badges";
import { CourseLink } from "@/features/course/course-link";
import { SyncControls } from "@/features/account/sync-controls";
import { PlayerCard } from "@/features/profile/player-card";
import { readItem, subscribe } from "@/lib/browser-storage";
import { BadgeArt } from "./badge-art";
import { countSteps, earnedKey, parseEarned } from "./badges";
import { land } from "./motion";

type Course = { id: string; title: string; lessons: string[] };
const kinds = ["course", "skill", "game", "path"] as const;
/** Badges shown before "show all": every earned one, then the closest to earning. */
const shortList = 6;
const minUpcoming = 3;
const read = (key: string) => readItem("local", key);

/** `children` sits between the player card and the badges. */
export function BadgeProfile({ badges, courses, children }: { badges: Badge[]; courses: Course[]; children?: React.ReactNode }) {
  const t = useTranslations("Badges");
  const profile = useTranslations("Profile");
  const locale = useLocale();
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string>();
  const [all, setAll] = useState(false);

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
  const won = items.filter(({ earned }) => earned);
  const newest = won.toSorted((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const latest = newest[0];
  const upcoming = items
    .filter(({ available, earned }) => available && !earned)
    .sort((a, b) => b.done / b.steps.length - a.done / a.steps.length)
    .slice(0, Math.max(minUpcoming, shortList - won.length));
  const groups = all
    ? kinds.map((kind) => ({ title: t(kind), list: items.filter((item) => item.kind === kind) }))
    : [{ title: undefined, list: [...newest, ...upcoming] }];
  const courseItems = items.filter(({ kind }) => kind === "course");
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

  return (
    <div ref={list}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
        <PlayerCard
          lessons={{ done: sum(courseItems.map(({ done }) => done)), total: sum(courseItems.map(({ steps }) => steps.length)) }}
          courses={{ done: courseItems.filter(({ earned }) => earned).length, total: courseItems.length }}
          badges={{ done: won.length, total: items.length }}
          latest={latest}
        />

        {next && nextCourse && (
          <div className="flex flex-wrap items-center gap-5 rounded-3xl border bg-card p-5 lg:w-72 lg:flex-col lg:flex-nowrap lg:justify-center lg:p-7 lg:text-center">
            <BadgeArt id={next.id} earned={false} className="size-22 shrink-0 lg:size-32" />
            <div className="min-w-40 flex-1 lg:w-full lg:flex-none">
              <h2 className="text-lg font-bold">{next.name}</h2>
              <div className="my-2 h-2.5 overflow-hidden rounded-full bg-secondary" aria-hidden>
                <div className="h-full rounded-full bg-primary" style={{ width: `${(next.done / next.steps.length) * 100}%` }} />
              </div>
              <p className="text-sm text-muted-foreground">{t("left", { count: next.steps.length - next.done })}</p>
            </div>
            <CourseLink course={nextCourse.id} title={nextCourse.title} lessons={nextCourse.lessons} />
          </div>
        )}
      </div>

      <SyncControls />
      {children}

      <div className="mt-10 flex items-center justify-between gap-3">
        <h2 className="text-title font-bold">{profile("badges")}</h2>
        <Button variant="outline" aria-expanded={all} onClick={() => setAll(!all)}>
          {t(all ? "less" : "all")}
        </Button>
      </div>
      {groups.map(({ title, list }) => (
        <section key={title ?? "short"} className={title && "mt-7"}>
          {title && <h3 className="text-lg font-bold">{title}</h3>}
          <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(8.25rem,1fr))] gap-x-3 gap-y-5">
            {list.map((item) => (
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
