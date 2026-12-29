"use client";

import { Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/i18n/navigation";
import { readItem, subscribe } from "@/lib/browser-storage";
import { BadgeArt } from "./badge-art";
import { countSteps, earnedKey, parseEarned } from "./badges";

export type PreviewBadge = { id: string; name: string; steps: string[][] };
const read = (key: string) => readItem("local", key);

/** The course progress ring. Pressing it shows small versions of every badge. */
export function BadgePreview({ badges, label, done, total }: { badges: PreviewBadge[]; label: string; done: number; total: number }) {
  const t = useTranslations("Study");
  const b = useTranslations("Badges");
  const c = useTranslations("Course");
  const saved = useSyncExternalStore(
    subscribe,
    () => JSON.stringify([read(earnedKey), countSteps(badges, read)]),
    () => '["",{}]',
  );
  const [record, steps] = JSON.parse(saved) as [string | null, Record<string, number>];
  const earned = parseEarned(record);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex min-h-11 items-center gap-2 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring">
        <AnimatedCircularProgressBar label={label} value={done} max={total}>
          <Trophy className="size-4" aria-hidden />
        </AnimatedCircularProgressBar>
        {done}/{total} <span className="max-sm:sr-only">{c("done")}</span>
        <span className="sr-only">{t("badges")}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel>{t("badges")}</DropdownMenuLabel>
        <div className="grid grid-cols-4 gap-1">
          {badges.map(({ id, name, steps: needed }) => {
            const got = id in earned || steps[id] === needed.length;
            return (
              <DropdownMenuItem key={id} asChild className="justify-center p-1">
                <Link href="/profil" title={name} aria-label={`${name}: ${b(got ? "earned" : "locked")}`}>
                  <BadgeArt id={id} earned={got} className="size-13" />
                </Link>
              </DropdownMenuItem>
            );
          })}
        </div>
        <DropdownMenuItem asChild className="justify-center font-semibold">
          <Link href="/profil">{b("profile")}</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
