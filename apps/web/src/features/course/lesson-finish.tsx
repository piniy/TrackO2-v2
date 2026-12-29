"use client";

import NumberFlow, { type Format } from "@number-flow/react";
import confetti from "canvas-confetti";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { useNotes } from "./use-notes";
import { useProgress } from "./use-progress";

type Props = { course: string; lesson: string; lessons: string[]; href: string; label: string };

/** The way on from a lesson: first a short cheer with numbers about this reading. */
export function LessonFinish({ course, lesson, lessons, href, label }: Props) {
  const t = useTranslations("Study");
  const locale = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const seconds = useRef(0);
  const [shown, setShown] = useState<{ words: number; minutes: number }>();
  const { completed } = useProgress(course);
  const marks = useNotes().filter((note) => note.course === course && note.lesson === lesson).length;
  const share = lessons.filter((id) => completed.includes(id)).length / lessons.length;

  useEffect(() => {
    // Only time with the tab in front counts.
    const clock = window.setInterval(() => {
      if (!document.hidden) seconds.current++;
    }, 1000);
    return () => window.clearInterval(clock);
  }, []);

  const open = () => {
    dialog.current!.showModal();
    const text = document.querySelector("[data-reading]")?.textContent ?? "";
    const words = [...new Intl.Segmenter(locale, { granularity: "word" }).segment(text)].filter(
      (part) => part.isWordLike,
    ).length;
    // A short wait, so the numbers are seen counting up from zero.
    window.setTimeout(() => setShown({ words, minutes: seconds.current / 60 }), 150);
    void confetti.create(canvas.current!, { resize: true })({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.55 },
      disableForReducedMotion: true,
    });
  };

  const stats: { label: string; value: number; format?: Format }[] = [
    { label: t("words"), value: shown?.words ?? 0 },
    { label: t("time"), value: shown?.minutes ?? 0, format: { style: "unit", unit: "minute", maximumFractionDigits: 1 } },
    { label: t("marks"), value: shown ? marks : 0 },
    { label: t("course"), value: shown ? share : 0, format: { style: "percent", maximumFractionDigits: 0 } },
  ];

  return (
    <>
      <Button
        className="mt-5 h-auto min-h-12 w-full py-3 text-base whitespace-normal sm:w-fit sm:px-6"
        onClick={open}
      >
        {label} <ArrowRight aria-hidden />
      </Button>
      <dialog
        ref={dialog}
        onClose={() => setShown(undefined)}
        aria-labelledby="finish-title"
        className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-3xl bg-card p-6 text-foreground backdrop:bg-night/70"
      >
        <canvas ref={canvas} className="pointer-events-none fixed inset-0 size-full" aria-hidden />
        <h2 id="finish-title" className="text-center text-title font-bold text-primary">
          {t("finishTitle")}
        </h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-title font-bold text-primary tabular-nums">
                <NumberFlow value={stat.value} locales={locale} format={stat.format} />
              </dd>
            </div>
          ))}
        </dl>
        <Button asChild className="mt-5 h-auto min-h-12 w-full py-3 text-base whitespace-normal">
          <Link href={href} autoFocus>
            {label} <ArrowRight aria-hidden />
          </Link>
        </Button>
        <form method="dialog">
          <Button variant="ghost" className="mt-1 w-full">
            {t("stay")}
          </Button>
        </form>
      </dialog>
    </>
  );
}
