"use client";

import { useId, type ReactNode } from "react";
import { Slider } from "@/components/ui/slider";

export function Panel({ children }: { children: ReactNode }) {
  return <div className="space-y-6 rounded-xl border bg-card p-4 sm:p-6">{children}</div>;
}

/** How a figure was obtained, next to where it came from. */
export function Evidence({ kind, source, href }: { kind: string; source: string; href: string }) {
  return (
    <p className="border-t pt-4 text-sm text-muted-foreground">
      <span className="mr-2 inline-block rounded-sm bg-notice px-2 py-0.5 font-medium text-foreground">{kind}</span>
      <a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-4">
        {source}
      </a>
    </p>
  );
}

export function LabeledSlider({
  label,
  text,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  text: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <p id={id} className="flex justify-between gap-3">
        <span className="font-medium">{label}</span>
        <span className="font-semibold tabular-nums">{text}</span>
      </p>
      <div className="flex h-11 items-center">
        <Slider
          aria-label={label}
          aria-valuetext={text}
          min={min}
          max={max}
          step={step}
          value={[value]}
          onValueChange={([next]) => onChange(next)}
        />
      </div>
    </div>
  );
}
