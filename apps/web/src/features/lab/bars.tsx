"use client";

import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Range } from "@/lib/science/footprint";
import { decades, position, type LogAxis } from "./scale";

const letters = ["A", "B"];
const fills = ["bg-series-a", "bg-series-b"];

/** Horizontal bars from zero. Two compared scenarios are lettered A and B. */
export function Bars({
  title,
  units,
  values,
  names,
  selected,
  range = false,
  lettered = values.length > 1,
  log,
}: {
  title: string;
  units: [small: string, large: string];
  values: (Range | null)[];
  names: string[];
  selected?: number;
  range?: boolean;
  lettered?: boolean;
  /** Draws a line at every power of ten. Bars start at zero without it. */
  log?: LogAxis;
}) {
  const t = useTranslations("Lab");
  const locale = useLocale();
  // The axis always leaves room for the range, so turning it on moves nothing.
  const max = Math.max(...values.map((value) => value?.high ?? 0), Number.MIN_VALUE);
  const large = max >= 1000;
  const unit = units[large ? 1 : 0];
  const digits = new Intl.NumberFormat(locale, {
    minimumSignificantDigits: lettered ? 3 : 1,
    maximumSignificantDigits: 3,
  });
  const format = (value: number) => digits.format(large ? value / 1000 : value);
  const width = (value: number) => `${position(value, max, log) * 100}%`;

  return (
    <section aria-label={title}>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 space-y-4">
        {values.map((value, index) => (
          <li key={index} aria-current={selected === index ? "true" : undefined}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span>
                {lettered && <b className="mr-2">{letters[index]}</b>}
                {names[index]}
                {selected === index && <Check className="ml-1 inline size-4" aria-hidden />}
              </span>
              <span className="font-semibold tabular-nums">
                {value ? `${format(value.mean)} ${unit}` : t("unknown")}
              </span>
            </div>
            <div className="relative mt-1.5 h-5 rounded-r-lg border-l-2 border-foreground/30 bg-primary/5" aria-hidden="true">
              {log &&
                Array.from({ length: decades(log) }, (_, line) => (
                  <span
                    key={line}
                    className="absolute inset-y-0 z-10 w-px bg-foreground/40"
                    style={{ left: `${((line + 1) / decades(log)) * 100}%` }}
                  />
                ))}
              {value && (
                <div
                  className={`h-full rounded-r-lg transition-[width] duration-300 motion-reduce:transition-none ${fills[lettered ? index : 0]}`}
                  style={{ width: width(value.mean) }}
                />
              )}
              {value && range && (
                <div
                  className="absolute top-1/2 h-3 -translate-y-1/2 border-x-2 border-foreground transition-[left,width] duration-300 motion-reduce:transition-none before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-foreground"
                  style={{ left: width(value.low), width: width(value.high - value.low) }}
                />
              )}
            </div>
            {value && range && (
              <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                {t("between", { low: format(value.low), high: format(value.high), unit })}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
