"use client";

import { ArrowLeft, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

type Props = {
  step: number;
  total: number;
  title: string;
  lead?: ReactNode;
  visual?: ReactNode;
  children?: ReactNode;
  onBack?: () => void;
  action?: { label: string; onClick: () => void; disabled?: boolean };
};

/** One step per screen: task, visual, explanation, with the action always in reach. */
export function LessonShell({ step, total, title, lead, visual, children, onBack, action }: Props) {
  const t = useTranslations("Lesson");
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);

  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  return (
    <article className={visual ? "mx-auto max-w-5xl" : "mx-auto max-w-xl"}>
      <div className="-mt-6 mb-6 flex items-center gap-3">
        <Button asChild variant="ghost" size="icon">
          <Link href="/belajar" aria-label={t("exit")}>
            <X />
          </Link>
        </Button>
        <div
          role="progressbar"
          aria-label={t("progress", { step, total })}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={step}
          className="h-2 flex-1 overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(step / total) * 100}%` }}
          />
        </div>
      </div>

      <div className={visual ? "grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[auto_1fr]" : "space-y-6"}>
        <header>
          <h1 ref={heading} tabIndex={-1} className="text-heading font-bold tracking-tight outline-none">
            {title}
          </h1>
          {lead && <div className="mt-3 text-lg">{lead}</div>}
        </header>
        {visual && <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">{visual}</div>}
        <div className="space-y-5">{children}</div>
      </div>

      <div className="sticky bottom-0 z-30 mt-8 flex justify-between gap-3 border-t bg-background py-3">
        {onBack ? (
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft /> {t("back")}
          </Button>
        ) : (
          <span />
        )}
        {action && (
          <Button size="lg" onClick={action.onClick} disabled={action.disabled}>
            {action.label}
          </Button>
        )}
      </div>
    </article>
  );
}
