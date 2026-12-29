"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { gameEntries } from "@/content/games";
import { BadgeArt } from "@/features/badges/badge-art";
import { Link } from "@/i18n/navigation";
import { useStoredItem } from "@/lib/browser-storage";
import { BlokScene, BoardScene } from "./game-scenes";
import { finishedParts, gameProgressKey, nextPart } from "./progress";

const games = [
  { id: "blok-prompt", text: "blok", Scene: BlokScene },
  { id: "jalur-bersih", text: "board", Scene: BoardScene },
] as const;

export function GameMenu({ badges }: { badges: Record<string, string> }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {games.map((game) => (
        <GameCard key={game.id} {...game} badge={badges[game.id]} />
      ))}
    </ul>
  );
}

function GameCard({ id, text, Scene, badge }: (typeof games)[number] & { badge: string }) {
  const t = useTranslations("Game");
  const saved = useStoredItem("local", gameProgressKey(id));
  const done = finishedParts(id, saved).length;
  const total = gameEntries[id].parts.length;
  const finished = done === total;
  const action = finished ? "again" : done > 0 ? "continue" : "play";

  return (
    <li className="group relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-lg shadow-primary/10">
      <Scene />
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h2 className="text-title font-bold">{t(`${text}.title`)}</h2>
        <p className="mt-1 text-muted-foreground">{t(`${text}.text`)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <p className="flex items-center gap-3">
            <BadgeArt id={id} earned={finished} className="size-12 shrink-0" />
            <span className="text-sm">
              <strong className="block">{badge}</strong>
              {id === "jalur-bersih"
                ? t("menu.modes")
                : finished
                  ? t("menu.done", { total })
                  : t("menu.level", { level: nextPart(id, saved) + 1, total })}
            </span>
          </p>
          {/* The link covers the whole card. */}
          <Button asChild size="lg" className="text-base">
            <Link href={`/game/${id}`} className="after:absolute after:inset-0 after:rounded-3xl">
              {t(`menu.${action}`)}
              <span className="sr-only">: {t(`${text}.title`)}</span>
            </Link>
          </Button>
        </div>
      </div>
    </li>
  );
}
