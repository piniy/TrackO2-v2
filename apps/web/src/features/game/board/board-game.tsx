"use client";

import confetti from "canvas-confetti";
import { RotateCcw, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readItem, writeItem } from "@/lib/browser-storage";
import { GameHeader } from "../game-header";
import { BoardScene } from "../game-scenes";
import { saveWin } from "../progress";
import {
  aiCost, fullEnergy, isRight, ladders, mathQuestion, newPlayer, powers, resolve, seconds, size, snakes,
  type Event, type Player,
} from "./rules";

const pawns = [
  "/images/game/blok/robot.webp",
  "/images/game/board/cat.webp",
  "/images/game/board/fox.webp",
  "/images/game/board/frog.webp",
];
const icons = {
  ladder: "/images/game/board/ladder.png",
  snake: "/images/game/board/snake.webp",
  blocked: "/images/game/board/shield.png",
  battery: "/images/game/board/battery.webp",
  boost: "/images/home/sprout.webp",
  shield: "/images/game/board/shield.png",
  wrong: "/images/game/blok/crash.webp",
};
const columns = 10;
const rows = size / columns;

/** Grid position of a square: rows snake upwards from the bottom left. */
const place = (square: number) => {
  const row = Math.floor((square - 1) / columns);
  const inRow = (square - 1) % columns;
  return { column: row % 2 === 0 ? inRow : columns - 1 - inRow, row: rows - 1 - row };
};
const squares = Array.from({ length: size }, (_, index) => index + 1);

type Task = { landing: number; text: string; answer: string };
type Game = {
  players: Player[];
  bot: boolean;
  turn: number;
  roll?: number;
  task?: Task;
  news?: { event?: Event; right: boolean; answer: string };
};

export function BoardGame() {
  const t = useTranslations("Game");
  const [game, setGame] = useState<Game>();

  if (!game) {
    const begin = (count: number, bot: boolean) =>
      setGame({ players: Array.from({ length: count }, newPlayer), bot, turn: 0 });
    return (
      <>
        <GameHeader title={t("board.title")} />
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-card shadow-lg shadow-primary/10 lg:grid-cols-2">
          <BoardScene className="h-52 lg:h-auto lg:min-h-112" />
          <div className="flex flex-col justify-center gap-6 p-5 sm:p-8">
            <p className="text-lg">{t("board.text")}</p>
            <Button size="lg" className="h-14 text-base" onClick={() => begin(2, true)}>
              {t("board.solo")}
            </Button>
            <div role="group" aria-labelledby="board-together">
              <p id="board-together" className="mb-2 text-sm font-semibold">{t("board.together")}</p>
              <div className="grid grid-cols-3 gap-2">
                {[2, 3, 4].map((count) => (
                  <Button key={count} variant="outline" className="px-2" onClick={() => begin(count, false)}>
                    {t("board.players", { count })}
                  </Button>
                ))}
              </div>
            </div>
            <details className="rounded-xl bg-muted p-4">
              <summary className="cursor-pointer font-semibold">{t("board.how")}</summary>
              <p className="mt-3 text-sm">{t("board.rules", { size, cost: aiCost, seconds })}</p>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {(["ladder", "snake", "battery", "boost", "shield"] as const).map((key) => (
                  <li key={key} className="flex items-center gap-2">
                    <Image src={icons[key]} alt="" width={32} height={32} unoptimized />
                    {t(`board.legend.${key}`)}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </>
    );
  }

  return <Play game={game} setGame={setGame} onQuit={() => setGame(undefined)} />;
}

function Play({ game, setGame, onQuit }: { game: Game; setGame: (game: Game) => void; onQuit: () => void }) {
  const t = useTranslations("Game");
  const reduced = useReducedMotion();
  const [rolling, setRolling] = useState(false);
  const { players, turn, task } = game;
  const player = players[turn];
  const winner = players.findIndex((item) => item.at === size);
  const isBot = (index: number) => game.bot && index === 1;
  const name = (index: number) => (isBot(index) ? t("board.bot") : t("board.player", { number: index + 1 }));

  const ask = () => {
    const die = 1 + Math.floor(Math.random() * 6);
    const facts = t.raw("board.facts") as [string, string][];
    const fact = facts[Math.floor(Math.random() * facts.length)];
    const question = Math.random() < 0.5 ? mathQuestion(Math.random) : { text: fact[0], answer: fact[1] };
    setGame({ ...game, roll: die, news: undefined, task: { ...question, landing: Math.min(size, player.at + die) } });
  };

  const finish = (right: boolean, ai: boolean) => {
    const result = resolve(player, task!.landing, right, ai);
    if (result.player.at === size && !isBot(turn)) {
      // Only a win against the bot counts: shared games would credit whoever owns this browser.
      const earns =
        game.bot && saveWin("jalur-bersih", "bot", (key) => readItem("local", key), (key, value) => writeItem("local", key, value));
      // A new badge brings its own celebration.
      if (!earns && !reduced) confetti({ particleCount: 180, spread: 100, origin: { y: 0.6 } });
    }
    setGame({
      ...game,
      players: players.map((item, at) => (at === turn ? result.player : item)),
      task: undefined,
      news: { event: result.event, right, answer: task!.answer.split("|")[0] },
      turn: result.player.at === size ? turn : (turn + 1) % players.length,
    });
  };

  const roll = () => {
    if (reduced) return ask();
    setRolling(true);
  };

  useEffect(() => {
    if (!rolling) return;
    const timer = window.setTimeout(() => {
      setRolling(false);
      ask();
    }, 700);
    return () => window.clearTimeout(timer);
  });

  // The bot answers by itself: usually right, sometimes with the AI pass.
  const botTurn = isBot(turn) && winner < 0 && !rolling;
  useEffect(() => {
    if (!botTurn) return;
    const timer = window.setTimeout(() => {
      if (!task) return roll();
      const ai = player.energy >= aiCost && Math.random() < 0.25;
      finish(ai || Math.random() < 0.6, ai);
    }, 1600);
    return () => window.clearTimeout(timer);
  });

  const centre = (square: number) => ({ x: place(square).column * 10 + 5, y: place(square).row * 10 + 5 });
  const links = [...Object.entries(ladders), ...Object.entries(snakes)].map(([from, to]) => [Number(from), to]);

  return (
    <>
      <GameHeader title={t("board.title")} />
      <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[3fr_2fr] lg:items-start">
        <div className="rounded-3xl bg-(--night) p-2 sm:p-3">
          <div className="relative aspect-4/3 sm:aspect-2/1" aria-hidden>
            <div className="absolute inset-0 grid grid-cols-10 grid-rows-5">
              {squares.map((square) => (
                <div
                  key={square}
                  style={{ gridColumn: place(square).column + 1, gridRow: place(square).row + 1 }}
                  className={`relative m-px rounded-md text-[0.625rem] sm:rounded-lg sm:text-xs ${square === size ? "bg-(--learn-sun)" : ladders[square] ? "bg-(--learn-lime)" : snakes[square] ? "bg-(--learn-apricot)" : powers[square] ? "bg-(--learn-lavender)" : square % 2 ? "bg-card" : "bg-secondary"}`}
                >
                  <span className="absolute top-0 left-0.5 text-muted-foreground">{square}</span>
                  {(ladders[square] || snakes[square] || powers[square]) && (
                    <Image
                      src={icons[ladders[square] ? "ladder" : snakes[square] ? "snake" : powers[square]]}
                      alt=""
                      width={40}
                      height={40}
                      unoptimized
                      className="absolute inset-0 m-auto size-2/3"
                    />
                  )}
                </div>
              ))}
            </div>
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
              {links.map(([from, to]) => {
                const [a, b] = [centre(from), centre(to)];
                const up = to > from;
                return (
                  <path
                    key={from}
                    d={up ? `M${a.x} ${a.y}L${b.x} ${b.y}` : `M${a.x} ${a.y}Q${(a.x + b.x) / 2 + 9} ${(a.y + b.y) / 2} ${b.x} ${b.y}`}
                    fill="none"
                    strokeWidth={up ? 2.4 : 1.6}
                    strokeDasharray={up ? "0.8 1.2" : undefined}
                    strokeLinecap={up ? "butt" : "round"}
                    className={`opacity-70 ${up ? "stroke-(--series-a)" : "stroke-(--series-b)"}`}
                  />
                );
              })}
            </svg>
            {players.map((item, at) => (
              <motion.div
                key={at}
                initial={false}
                animate={{ left: `${place(item.at).column * 10 + at * 1.5}%`, top: `${place(item.at).row * 20}%` }}
                transition={{ duration: reduced ? 0 : 0.8, type: "spring", bounce: 0.35 }}
                className="absolute z-10 grid h-1/5 w-[10%] place-items-center"
              >
                <Image src={pawns[at]} alt="" width={48} height={48} unoptimized className="size-full object-contain drop-shadow-lg" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <ul className="grid grid-cols-2 gap-2">
            {players.map((item, at) => (
              <li
                key={at}
                aria-current={at === turn ? "step" : undefined}
                className={`flex items-center gap-2 rounded-2xl border-2 bg-card p-2 ${at === turn ? "border-primary" : "border-transparent"}`}
              >
                <Image src={pawns[at]} alt="" width={36} height={36} unoptimized />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="flex items-center gap-1 font-semibold">
                    {name(at)} · {item.at}
                    {item.shield && <Image src={icons.shield} alt={t("board.legend.shield")} width={18} height={18} />}
                  </p>
                  <div className="mt-1 flex items-center gap-1">
                    <Zap className="size-3.5 shrink-0" aria-label={t("blok.energy")} />
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full bg-(--series-a) transition-[width] duration-500" style={{ width: `${(item.energy / fullEnergy) * 100}%` }} />
                    </div>
                    <span className="text-xs tabular-nums">{item.energy}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div role="status" aria-live="polite">
            <AnimatePresence mode="wait">
              {(game.news || winner >= 0) && (
                <motion.div
                  key={winner >= 0 ? "win" : `${turn}-${game.roll}`}
                  initial={reduced ? false : { scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`flex items-center justify-center gap-3 rounded-2xl p-3 text-center font-semibold ${game.news?.right === false ? "bg-notice" : "bg-secondary"}`}
                >
                  {game.news?.event && <Image src={icons[game.news.event]} alt="" width={52} height={52} unoptimized />}
                  <span>
                    {winner >= 0
                      ? t("board.wins", { name: name(winner) })
                      : game.news!.right
                        ? t(`board.news.${game.news!.event ?? "right"}` as "board.news.right")
                        : t("board.news.wrong", { answer: game.news!.answer })}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {task ? (
            <Question
              key={`${turn}-${task.text}`}
              task={task}
              name={name(turn)}
              bot={isBot(turn)}
              energy={player.energy}
              onAnswer={(given) => finish(isRight(given, task.answer), false)}
              onAi={() => finish(true, true)}
            />
          ) : (
            winner < 0 && (
              <Button size="lg" className="h-20 gap-3 text-base" disabled={isBot(turn) || rolling} onClick={roll}>
                <motion.span animate={rolling ? { rotate: 720, scale: [1, 1.4, 1] } : { rotate: 0 }} transition={{ duration: 0.7 }}>
                  <Image src="/images/game/board/die.webp" alt="" width={56} height={56} unoptimized />
                </motion.span>
                {t("board.roll", { name: name(turn) })}
              </Button>
            )
          )}
          {game.roll && <p className="text-center text-sm">{t("board.rolled", { roll: game.roll })}</p>}
          <Button variant="ghost" onClick={onQuit}>
            <RotateCcw /> {t("board.new")}
          </Button>
        </div>
      </div>
    </>
  );
}

function Question({ task, name, bot, energy, onAnswer, onAi }: {
  task: Task;
  name: string;
  bot: boolean;
  energy: number;
  onAnswer: (given: string) => void;
  onAi: () => void;
}) {
  const t = useTranslations("Game");
  const [given, setGiven] = useState("");
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (bot) return;
    const timer = window.setTimeout(() => (left > 1 ? setLeft(left - 1) : onAnswer("")), 1000);
    return () => window.clearTimeout(timer);
  });

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={(event) => {
        event.preventDefault();
        if (given.trim()) onAnswer(given);
      }}
      className="flex flex-col gap-3 rounded-3xl border-2 border-primary bg-card p-4 text-center"
    >
      <p className="text-sm text-muted-foreground">{t("board.turn", { name, square: task.landing })}</p>
      <div className="flex items-center gap-2">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className={`h-full transition-[width] duration-1000 ease-linear motion-reduce:transition-none ${left <= 8 ? "bg-destructive" : "bg-primary"}`}
            style={{ width: `${(left / seconds) * 100}%` }}
          />
        </div>
        <span className="w-8 text-sm font-semibold tabular-nums">{left}</span>
      </div>
      <p className="text-title font-bold">{task.text}</p>
      {!bot && (
        <>
          <div className="flex gap-2">
            <Input autoFocus aria-label={t("board.answer")} placeholder={t("board.answer")} value={given} onChange={(event) => setGiven(event.target.value)} autoComplete="off" className="h-12 text-center text-base" />
            <Button type="submit" size="lg" className="h-12">
              {t("board.submit")}
            </Button>
          </div>
          <Button type="button" variant="outline" className="h-auto gap-2 py-2 whitespace-normal" disabled={energy < aiCost} onClick={onAi}>
            <Image src="/images/home/brain.webp" alt="" width={32} height={32} />
            {t("board.ai", { cost: aiCost })}
          </Button>
        </>
      )}
    </motion.form>
  );
}
