"use client";

import { CircleCheckIcon, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Fragment, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { readItem, useStoredItem, writeItem } from "@/lib/browser-storage";
import { completeLesson } from "../use-progress";

function useLesson() {
  return useParams<{ course: string; lesson: string }>();
}

/** The learner's moves. They last for the browser tab and survive a language change. */
export function useMoves() {
  const { course, lesson } = useLesson();
  const key = `tracko2:activity:${course}/${lesson}`;
  const parse = (raw: string | null): string[] => (raw ? raw.split(",") : []);
  const moves = parse(useStoredItem("session", key));

  return {
    moves,
    act: (move: string) =>
      writeItem("session", key, [...parse(readItem("session", key)), move].join()),
    /** Replaces every move, or clears them when none are given. */
    set: (...next: string[]) => writeItem("session", key, next.join()),
  };
}

export function Activity({
  stage,
  children,
  hint,
  solved = false,
  onReset,
}: {
  stage: ReactNode;
  children?: ReactNode;
  hint?: ReactNode;
  solved?: boolean;
  /** Leave out while there is nothing to reset. */
  onReset?: () => void;
}) {
  const t = useTranslations("Activity.shared");
  const { course, lesson } = useLesson();
  const controls = useRef<HTMLDivElement>(null);
  const pressed = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (solved) completeLesson(course, lesson);
  }, [solved, course, lesson]);

  // A pressed button often disappears or turns off. Keep keyboard focus nearby.
  useEffect(() => {
    if (pressed.current === undefined) return;
    const action = pressed.current;
    pressed.current = undefined;
    const buttons = [
      ...(controls.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []),
    ];
    if (buttons.some((button) => button === document.activeElement)) return;
    (buttons.find((button) => button.dataset.action === action) ?? buttons[0])?.focus({
      preventScroll: true,
    });
  });

  return (
    <div className="my-6 grid gap-4 rounded-xl border bg-muted p-3 sm:p-5">
      <div className="grid min-w-0 gap-3 rounded-lg bg-water p-4">{stage}</div>
      <div
        ref={controls}
        onClickCapture={(event) => {
          const button = (event.target as Element).closest("button");
          if (button) pressed.current = button.dataset.action ?? "";
        }}
        className="flex min-w-0 flex-wrap items-center gap-2"
      >
        {children}
        {onReset && (
          <Button variant="ghost" data-action="reset" onClick={onReset}>
            {t("reset")}
          </Button>
        )}
      </div>
      <div role="status" className="empty:hidden">
        {(solved || hint) && (
          <div className="flex items-start gap-2">
            {solved && <CircleCheckIcon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />}
            <p>
              {solved && <strong className="text-primary">{t("solved")} </strong>}
              {hint}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Choice({ action, ...props }: { action: string } & ComponentProps<typeof Button>) {
  return (
    <Button
      variant="outline"
      data-action={action}
      className="h-auto min-h-11 max-w-full py-2 whitespace-normal aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
      {...props}
    />
  );
}

export function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <p className="flex flex-wrap justify-between gap-x-4 gap-y-1">
      <span>{label}</span>
      <strong className="wrap-anywhere">{children}</strong>
    </p>
  );
}

/** Decorative. The same state is always written out in the rows below it. */
export function Flow({ icons, lit }: { icons: LucideIcon[]; lit: number }) {
  return (
    <div className="flex items-center" aria-hidden>
      {icons.map((Icon, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <span className={cn("h-0.5 flex-1", index < lit ? "bg-primary" : "bg-border")} />
          )}
          <span
            className={cn(
              "grid size-11 shrink-0 place-items-center rounded-full bg-card text-muted-foreground motion-safe:transition-colors",
              index < lit && "bg-primary text-highlight",
            )}
          >
            <Icon className="size-6" strokeWidth={1.7} />
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function Bars({ rows, max }: { rows: { name: string; value: number; label: string }[]; max: number }) {
  return (
    <ol className="grid gap-3">
      {rows.map(({ name, value, label }) => (
        <li key={name}>
          <div className="flex flex-wrap justify-between gap-x-4">
            <span>{name}</span>
            <strong>{label}</strong>
          </div>
          <div className="mt-1 h-3.5 overflow-hidden rounded-sm bg-card" aria-hidden>
            <div
              className="h-full bg-primary motion-safe:transition-[width]"
              style={{ width: `${(value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Pieces({ pieces }: { pieces: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {pieces.map((piece, index) => (
        <code key={index} className="rounded-sm bg-card px-2 py-1 font-sans odd:bg-highlight">
          {piece}
        </code>
      ))}
    </div>
  );
}
