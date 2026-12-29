"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Badge } from "@/content/badges";
import { Link } from "@/i18n/navigation";
import { readItem, subscribe, writeItem } from "@/lib/browser-storage";
import { BadgeArt, badgeColor } from "./badge-art";
import { earnedKey, newlyEarned, withEarned } from "./badges";
import { celebrate, takeOff } from "./motion";

const read = (key: string) => readItem("local", key);

/** Records badges as lessons are completed and celebrates them one at a time. */
export function BadgeAward({ badges }: { badges: Badge[] }) {
  const [queue, setQueue] = useState<string[]>([]);

  // The list is a new array after every server render. That must not cancel a pending celebration.
  const rules = useRef(badges);
  useEffect(() => {
    rules.current = badges;
  }, [badges]);

  useEffect(() => {
    const timers: number[] = [];
    const record = (date: string) => {
      const ids = newlyEarned(rules.current, read);
      if (ids.length) writeItem("local", earnedKey, withEarned(read(earnedKey), ids, date));
      return ids;
    };
    // Earned before this visit, so the date is unknown and there is nothing to celebrate.
    record("");
    const unsubscribe = subscribe((event) => {
      if (event) return; // The tab that made the change celebrates.
      const ids = record(new Date().toISOString());
      // Leave a moment to read the activity's own feedback first.
      if (ids.length) timers.push(window.setTimeout(() => setQueue((past) => [...past, ...ids]), 900));
    });
    return () => {
      unsubscribe();
      timers.forEach(window.clearTimeout);
    };
  }, []);

  const badge = badges.find(({ id }) => id === queue[0]);
  if (!badge) return null;
  return (
    <AwardDialog
      key={badge.id}
      badge={badge}
      last={queue.length === 1}
      onClose={() => setQueue((past) => past.slice(1))}
    />
  );
}

function AwardDialog({ badge, last, onClose }: { badge: Badge; last: boolean; onClose: () => void }) {
  const t = useTranslations("Badges");
  const dialog = useRef<HTMLDialogElement>(null);
  const medal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    celebrate(element, badgeColor(badge.id), badge.kind === "path" ? 56 : 28);
  }, [badge]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="award-name"
      aria-describedby="award-text"
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-night text-night-foreground open:grid open:place-items-center"
    >
      <div className="grid w-full max-w-md justify-items-center p-6 text-center">
        <div ref={medal} data-part="medal" className="relative mb-9 aspect-square w-[min(15rem,56vw)] perspective-distant">
          <div data-part="rays" className="badge-rays" />
          <div data-part="locked" className="absolute inset-0">
            <BadgeArt id={badge.id} earned={false} className="size-full" />
          </div>
          <div data-part="won" className="absolute inset-0">
            <BadgeArt id={badge.id} earned className="size-full" />
          </div>
        </div>
        <h2 id="award-name" data-part="text" className="text-heading font-bold text-highlight">
          {badge.name}
        </h2>
        <p id="award-text" data-part="text" className="mt-2">
          {badge.got}
        </p>
        <div data-part="text" className="mt-8 flex flex-wrap justify-center gap-2">
          <Button
            className="bg-highlight text-night hover:bg-highlight/85"
            onClick={() => dialog.current?.close()}
          >
            {!last ? t("next") : t(badge.kind === "game" ? "close" : "continue")}
          </Button>
          {last && (
            <Button asChild variant="ghost" className="hover:bg-night-foreground/10 hover:text-night-foreground">
              <Link
                href="/profil"
                onClick={() => {
                  if (medal.current) takeOff(badge.id, medal.current);
                  dialog.current?.close();
                }}
              >
                {t("profile")}
              </Link>
            </Button>
          )}
        </div>
      </div>
    </dialog>
  );
}
