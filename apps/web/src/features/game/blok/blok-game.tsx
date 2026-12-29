"use client";

import * as Blockly from "blockly/core";
import * as en from "blockly/msg/en";
import confetti from "canvas-confetti";
import { ArrowRight, Flame, History, Play, Repeat, RotateCcw, Split, Square, Trash2, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { gameEntries } from "@/content/games";
import { readItem, writeItem } from "@/lib/browser-storage";
import { GameHeader } from "../game-header";
import { gameProgressKey, nextPart, saveWin } from "../progress";
import { cost, countBlocks, levels, run, type Cond, type Level, type Node, type Tool } from "./run";

const examples: Record<Cond & ("math" | "fact" | "idea"), number> = { math: 3, fact: 3, idea: 2 };

const art: Record<"math" | "fact" | "idea" | Tool, string> = {
  math: "/images/home/calculator.webp",
  fact: "/images/home/search.webp",
  idea: "/images/home/bulb.webp",
  calc: "/images/home/calculator.webp",
  search: "/images/home/search.webp",
  model: "/images/home/brain.webp",
  mini: "/images/home/sprout.webp",
  memory: "/images/home/notebook.webp",
};

const stored = (key: string) => readItem("local", key);
const noChanges = () => () => {};

export function BlokGame() {
  // Saved progress is only known in the browser, so the first level is picked after hydration.
  const ready = useSyncExternalStore(noChanges, () => true, () => false);
  return <Levels key={String(ready)} first={ready ? nextPart("blok-prompt", stored(gameProgressKey("blok-prompt"))) : 0} />;
}

function Levels({ first }: { first: number }) {
  const t = useTranslations("Game");
  const [index, setIndex] = useState(first);
  return (
    <div className="mx-auto max-w-5xl">
      <GameHeader title={t("blok.title")}>
        <nav aria-label={t("blok.levels")} className="flex gap-2">
          {levels.map((_, at) => (
            <Button
              key={at}
              size="icon"
              className="rounded-full"
              variant={at === index ? "default" : "outline"}
              aria-current={at === index ? "step" : undefined}
              aria-label={t("blok.level", { level: at + 1 })}
              onClick={() => setIndex(at)}
            >
              {at + 1}
            </Button>
          ))}
        </nav>
      </GameHeader>
      {/* A new key gives each level its own workspace. */}
      <Stage key={index} level={levels[index]} onNext={index < levels.length - 1 ? () => setIndex(index + 1) : undefined} />
    </div>
  );
}

function Stage({ level, onNext }: { level: Level; onNext?: () => void }) {
  const t = useTranslations("Game");
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const workspace = useRef<Blockly.WorkspaceSvg>(null);
  const timer = useRef<number>(undefined);
  const [outcome, setOutcome] = useState<ReturnType<typeof run>>();
  const [shown, setShown] = useState(0);
  const [usedBlocks, setUsedBlocks] = useState(0);

  const labels = useMemo(
    () => ({
      calc: t("blok.tools.calc"),
      search: t("blok.tools.search"),
      model: t("blok.tools.model"),
      mini: t("blok.tools.mini"),
      memory: t("blok.tools.memory"),
      seen: t("blok.kinds.seen"),
      hard: t("blok.kinds.hard"),
      else: t("blok.else"),
      math: t("blok.kinds.math"),
      fact: t("blok.kinds.fact"),
      idea: t("blok.kinds.idea"),
      repeat: t("blok.repeat"),
      when: t("blok.when"),
    }),
    [t],
  );

  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const color = (name: string) => css.getPropertyValue(name).trim();
    define(labels, level.conditions, { tool: color("--primary"), repeat: color("--series-b"), when: color("--badge-plum") });
    Blockly.setLocale(en as unknown as Record<string, string>);
    // No toolbox: the big buttons above add blocks, so the canvas keeps the full width.
    const space = Blockly.inject(host.current!, {
      renderer: "zelos",
      sounds: false,
      move: { scrollbars: false, drag: true, wheel: false },
      zoom: { startScale: window.innerWidth < 640 ? 0.8 : 0.9 },
    });
    workspace.current = space;
    space.addChangeListener(() => setUsedBlocks(countBlocks(read(space.getTopBlocks(true)[0] ?? null))));
    // The box grows with the program, so a long one is never cut off.
    space.addChangeListener(() => {
      const box = space.getBlocksBoundingBox();
      host.current!.style.height = `${Math.max(208, box.bottom * space.scale + 32)}px`;
      Blockly.svgResize(space);
    });
    const observer = new ResizeObserver(() => Blockly.svgResize(space));
    observer.observe(host.current!);
    return () => {
      window.clearInterval(timer.current);
      observer.disconnect();
      space.dispose();
    };
  }, [level, labels]);

  const running = outcome !== undefined && shown <= outcome.steps.length;
  const finished = outcome !== undefined && !running;
  const steps = outcome?.steps.slice(0, shown) ?? [];
  const last = steps.at(-1);
  const used = steps.reduce((sum, step) => sum + cost[step.tool], 0);
  const solved = new Set(steps.filter((step) => step.ok).map((step) => step.at));
  const current = last ? Math.min(last.at, level.queue.length - 1) : 0;
  const won = finished && outcome.result === "win";
  const crashed = last !== undefined && !last.ok;
  const kind = level.queue[current].kind;

  const stop = () => {
    window.clearInterval(timer.current);
    workspace.current?.highlightBlock(null);
    setOutcome(undefined);
    setShown(0);
  };

  const add = (type: string) => {
    stop();
    append(workspace.current!, type);
  };

  const start = () => {
    stop();
    const space = workspace.current!;
    // Only the first stack runs; loose blocks are ignored.
    const next = run(read(space.getTopBlocks(true)[0] ?? null), level);
    setOutcome(next);
    let count = 0;
    const tick = () => {
      count++;
      setShown(count);
      space.highlightBlock(next.steps[count - 1]?.block ?? null);
      if (count > next.steps.length) {
        window.clearInterval(timer.current);
        if (next.result !== "win") return;
        const part = gameEntries["blok-prompt"].parts[levels.indexOf(level)];
        const earns = saveWin("blok-prompt", part, stored, (key, value) => writeItem("local", key, value));
        // A new badge brings its own celebration.
        if (!earns && !reduced) confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } });
      }
    };
    if (reduced) {
      count = next.steps.length;
      tick();
    } else {
      tick();
      timer.current = window.setInterval(tick, 800);
    }
  };

  const palette = ["repeat" as const, "when" as const, ...level.tools];
  const request = level.queue[current];

  return (
    <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
      <section className="relative overflow-hidden rounded-3xl bg-(--night) p-3 text-(--night-foreground) sm:p-5">
        <p className="text-sm font-medium">{t(`blok.goals.${levels.indexOf(level) + 1}` as "blok.goals.1")}</p>

        <ol className="mt-3 flex justify-center gap-1.5 sm:gap-2" aria-label={t("blok.queue")}>
          {level.queue.map((item, at) => (
            <motion.li
              key={at}
              animate={reduced ? undefined : { y: at === current && running ? -6 : 0, scale: at === current && outcome ? 1.12 : 1 }}
              className={`relative grid aspect-square w-full max-w-14 place-items-center rounded-xl border-2 ${solved.has(at) ? "border-(--learn-lime) bg-(--learn-lime)" : at === current ? "border-(--learn-sun) bg-card" : "border-transparent bg-card/80"}`}
            >
              <Image src={art[item.kind]} alt={[item.kind, item.seen && "seen", item.hard && "hard"].filter(Boolean).map((key) => labels[key as Cond]).join(", ")} width={40} height={40} className="size-3/4" />
              {item.seen && <History className="absolute -top-2 -left-1 size-4 rounded-full bg-(--learn-aqua) p-0.5 text-foreground" aria-hidden />}
              {item.hard && <Flame className="absolute -top-2 -right-1 size-4 rounded-full bg-(--learn-apricot) p-0.5 text-foreground" aria-hidden />}
            </motion.li>
          ))}
        </ol>

        <div className="mt-3 flex items-end justify-center gap-3 lg:mt-8 lg:flex-col lg:items-center">
          <motion.div
            animate={
              reduced
                ? undefined
                : crashed
                  ? { x: [0, -12, 12, -8, 8, 0], rotate: [0, -6, 6, 0] }
                  : won
                    ? { y: [0, -24, 0, -12, 0], rotate: [0, -8, 8, 0] }
                    : { y: running ? [0, -10, 0] : [0, -4, 0] }
            }
            transition={{ duration: running || finished ? 0.7 : 2.4, repeat: running || finished ? 0 : Infinity }}
            key={`robot-${shown}`}
            className="relative shrink-0"
          >
            <Image
              src={reduced ? "/images/game/blok/robot-still.png" : "/images/game/blok/robot.webp"}
              alt=""
              width={192}
              height={192}
              unoptimized
              priority
              className="size-24 sm:size-32 lg:size-48"
            />
            {crashed && !reduced && (
              <Image src="/images/game/blok/crash.webp" alt="" width={80} height={80} unoptimized className="absolute -top-3 -right-3 size-14" />
            )}
            <AnimatePresence>
              {last && (
                <motion.span
                  key={`robot-${shown}`}
                  initial={reduced ? false : { scale: 0, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="absolute -bottom-1 -left-3 grid size-12 place-items-center rounded-full bg-card shadow-lg"
                >
                  <Image src={art[last.tool]} alt={labels[last.tool]} width={36} height={36} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
          <motion.p
            key={`ask-${current}`}
            initial={reduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-3 rounded-2xl bg-card px-4 py-3 text-center text-sm font-semibold text-foreground sm:text-base"
          >
            {t(`blok.examples.${kind}.${(current % examples[kind]) + 1}` as "blok.examples.math.1")}
            {(request.seen || request.hard) && (
              <span className="mt-1 block text-xs font-bold text-muted-foreground">
                {[request.seen && labels.seen, request.hard && labels.hard].filter(Boolean).join(" · ")}
              </span>
            )}
          </motion.p>
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm lg:mt-6">
          <Zap className="size-5 fill-current text-(--learn-sun)" aria-hidden />
          <div
            role="meter"
            aria-label={t("blok.energy")}
            aria-valuemin={0}
            aria-valuemax={level.budget}
            aria-valuenow={Math.min(used, level.budget)}
            aria-valuetext={`${used} / ${level.budget}`}
            className="h-4 flex-1 overflow-hidden rounded-full bg-(--night-muted)/30"
          >
            <div
              className={`h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none ${used > level.budget ? "bg-(--learn-apricot)" : "bg-(--learn-lime)"}`}
              style={{ width: `${Math.min(100, (used / level.budget) * 100)}%` }}
            />
          </div>
          <span className="font-semibold tabular-nums">
            {used} / {level.budget}
          </span>
        </div>

        <AnimatePresence>
          {won && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-(--night)/95 p-3 text-center text-sm"
            >
              <Image src={reduced ? "/images/game/blok/robot-still.png" : "/images/game/blok/party.webp"} alt="" width={64} height={64} unoptimized />
              <p className="text-heading font-bold">{t("blok.winTitle")}</p>
              <div className="flex gap-2" aria-hidden>
                {[0, 1, 2].map((at) => (
                  <motion.div key={at} initial={reduced ? false : { scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2 + at * 0.18, type: "spring" }}>
                    {!reduced && <Image src="/images/game/blok/star.webp" alt="" width={40} height={40} unoptimized />}
                  </motion.div>
                ))}
              </div>
              <p>{t("blok.results.win")}</p>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={stop}>
                  <RotateCcw /> {t("blok.run")}
                </Button>
                {onNext && (
                  <Button variant="secondary" onClick={onNext}>
                    {t("next")} <ArrowRight />
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="flex flex-col gap-3">
        <p className={`text-center text-sm font-semibold tabular-nums ${usedBlocks > level.maxBlocks ? "text-destructive" : ""}`}>
          {t("blok.blocks", { used: usedBlocks, max: level.maxBlocks })}
        </p>
        <div role="group" aria-label={t("blok.add")} className="flex flex-wrap justify-center gap-2">
          {palette.map((type) => (
            <Button
              key={type}
              variant="outline"
              className="h-auto min-h-16 min-w-20 flex-col gap-1 rounded-2xl border-b-4 bg-card px-3 py-2 active:translate-y-0.5 active:border-b-2"
              onClick={() => add(`blok_${type}`)}
            >
              {type === "repeat" ? (
                <Repeat className="size-7 text-(--series-b)" aria-hidden />
              ) : type === "when" ? (
                <Split className="size-7 text-(--badge-plum)" aria-hidden />
              ) : (
                <Image src={art[type]} alt="" width={32} height={32} />
              )}
              <span className="text-xs font-semibold">{labels[type]}</span>
            </Button>
          ))}
        </div>
        <div ref={host} className="h-64 min-h-52 overflow-hidden rounded-2xl border-2 border-dashed bg-card lg:min-h-80" />
        <p role="status" className={`text-center font-medium empty:hidden ${won ? "sr-only" : ""}`}>
          {finished ? t(`blok.results.${outcome.result}`) : ""}
        </p>
        <div className="sticky bottom-0 z-30 flex gap-3 bg-background py-2">
          {running ? (
            <Button size="lg" variant="outline" className="h-12 flex-1" onClick={stop}>
              <Square /> {t("blok.stop")}
            </Button>
          ) : (
            <Button size="lg" className="h-12 flex-1" onClick={start}>
              <Play /> {t("blok.run")}
            </Button>
          )}
          <Button size="lg" variant="outline" className="h-12" onClick={() => { stop(); workspace.current?.clear(); }}>
            <Trash2 /> {t("blok.clear")}
          </Button>
        </div>
      </section>
    </div>
  );
}

/** Adds a block to the first empty slot in reading order, else at the end of the loop. */
function append(space: Blockly.WorkspaceSvg, type: string) {
  const first = space.getTopBlocks(true)[0] ?? null;
  const tail = (block: Blockly.Block | null) => {
    while (block?.getNextBlock()) block = block.getNextBlock();
    return block;
  };
  const slot = (block: Blockly.Block | null): Blockly.Connection | null => {
    for (; block; block = block.getNextBlock())
      for (const name of ["BODY", "ELSE"]) {
        const connection = block.getInput(name)?.connection;
        if (!connection) continue;
        const inner = connection.targetBlock();
        if (!inner) return connection;
        const found = slot(inner);
        if (found) return found;
      }
    return null;
  };

  let end = tail(first);
  if (end?.type === "blok_repeat") end = tail(end.getInputTargetBlock("BODY"));
  const target = slot(first) ?? end?.nextConnection;
  const block = space.newBlock(type);
  block.initSvg();
  block.render();
  if (target) target.connect(block.previousConnection!);
  else block.moveBy(24, 24);
}

type Labels = Record<Tool | Cond | "repeat" | "when" | "else", string>;

function define(labels: Labels, conditions: Cond[], colors: { tool: string; repeat: string; when: string }) {
  const block = (type: string, build: (self: Blockly.Block) => void) => {
    Blockly.Blocks[type] = {
      init(this: Blockly.Block) {
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        build(this);
      },
    };
  };
  for (const tool of ["memory", "calc", "search", "mini", "model"] as const)
    block(`blok_${tool}`, (self) => {
      self.appendDummyInput().appendField(labels[tool]);
      self.setColour(colors.tool);
    });
  block("blok_repeat", (self) => {
    self.appendDummyInput().appendField(labels.repeat);
    self.appendStatementInput("BODY");
    self.setColour(colors.repeat);
  });
  block("blok_when", (self) => {
    self
      .appendDummyInput()
      .appendField(labels.when)
      .appendField(new Blockly.FieldDropdown(conditions.map((cond) => [labels[cond], cond])), "KIND");
    self.appendStatementInput("BODY");
    self.appendDummyInput().appendField(labels.else);
    self.appendStatementInput("ELSE");
    self.setColour(colors.when);
  });
}

function read(first: Blockly.Block | null): Node[] {
  const nodes: Node[] = [];
  for (let block = first; block; block = block.getNextBlock()) {
    const type = block.type.slice("blok_".length);
    const inside = (name: string) => read(block.getInputTargetBlock(name));
    if (type === "repeat") nodes.push({ type: "repeat", body: inside("BODY"), id: block.id });
    else if (type === "when")
      nodes.push({ type: "if", cond: block.getFieldValue("KIND") as Cond, body: inside("BODY"), else: inside("ELSE"), id: block.id });
    else nodes.push({ type: "tool", tool: type as Tool, id: block.id });
  }
  return nodes;
}
