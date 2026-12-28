"use client";

import { Check, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RoundCard, useOptionTexts, useQuestionText } from "./round-card";
import { games, outcomeOf, type GameId } from "./rounds";

const covers: Record<GameId, string> = {
  energy: "/images/journey/electricity.webp",
  water: "/images/game/water.webp",
};
const ids: GameId[] = ["energy", "water"];

export function GameHub({ title }: { title: string }) {
  const t = useTranslations("Game");
  const questionOf = useQuestionText();
  const textsOf = useOptionTexts();
  const [game, setGame] = useState<GameId | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);

  const heading = useRef<HTMLHeadingElement>(null);
  const view = `${game}-${index}`;
  const shown = useRef(view);
  useEffect(() => {
    if (shown.current === view) return;
    shown.current = view;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [view]);

  const start = (next: GameId | null) => {
    setGame(next);
    setAnswers([]);
    setIndex(0);
  };

  if (!game) {
    return (
      <>
        <h1 ref={heading} tabIndex={-1} className="text-heading font-bold tracking-tight outline-none">
          {title}
        </h1>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {ids.map((id) => (
            <li key={id} className="flex flex-col overflow-hidden rounded-xl border bg-card">
              <div className={`flex h-48 items-center justify-center ${id === "water" ? "bg-water" : "bg-secondary"}`}>
                <Image src={covers[id]} alt="" width={160} height={160} className="h-36 w-auto" />
              </div>
              <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
                <h2 className="text-title font-bold">{t(id)}</h2>
                <p className="mt-2 mb-5 text-muted-foreground">{t(`${id}Text`)}</p>
                <Button className="mt-auto" aria-label={`${t("play")}: ${t(id)}`} onClick={() => start(id)}>
                  {t("play")}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </>
    );
  }

  const rounds = games[game];
  const round = rounds[index];
  const other = ids.find((id) => id !== game)!;

  if (!round) {
    const correct = rounds.filter((item, at) => outcomeOf(item).answer === answers[at]).length;
    return (
      <div className="mx-auto max-w-2xl">
        <h1 ref={heading} tabIndex={-1} className="text-heading font-bold tracking-tight outline-none">
          {t("score", { correct, total: rounds.length })}
        </h1>
        <ol className="mt-6 divide-y rounded-xl border bg-card">
          {rounds.map((item, at) => {
            const { answer } = outcomeOf(item);
            const right = answer === answers[at];
            const Icon = right ? Check : X;
            return (
              <li key={item.id} className="flex gap-3 p-4">
                <Icon className={`mt-0.5 size-5 shrink-0 ${right ? "text-primary" : "text-destructive"}`} aria-hidden />
                <div>
                  {item.game === "water" && <p className="text-sm text-muted-foreground">{questionOf(item)}</p>}
                  <p className="font-medium">
                    {right ? textsOf(item)[answer] : t("wrong", { answer: textsOf(item)[answer] })}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => start(other)}>{t("other", { name: t(other) })}</Button>
          <Button variant="outline" onClick={() => start(game)}>
            {t("again")}
          </Button>
        </div>
      </div>
    );
  }

  const picked = answers[index] ?? null;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="-mt-6 mb-6 flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label={t("exit")} onClick={() => start(null)}>
          <X />
        </Button>
        <p className="text-sm text-muted-foreground">
          {t(game)} · {t("round", { round: index + 1, total: rounds.length })}
        </p>
      </div>
      <h1 ref={heading} tabIndex={-1} className="mb-6 text-heading font-bold tracking-tight outline-none">
        {questionOf(round)}
      </h1>
      <RoundCard round={round} picked={picked} onPick={(option) => setAnswers([...answers, option])} />
      {picked !== null && (
        <div className="sticky bottom-0 z-30 mt-6 flex justify-end border-t bg-background py-3">
          <Button size="lg" onClick={() => setIndex(index + 1)}>
            {t(index === rounds.length - 1 ? "finish" : "next")}
          </Button>
        </div>
      )}
    </div>
  );
}
