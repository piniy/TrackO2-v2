"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Range } from "@/lib/science/footprint";

const letters = ["A", "B"];
const fills = ["bg-series-a", "bg-series-b"];

/** Horizontal bars from zero. Two compared scenarios are lettered A and B. */
export function Bars({
  title,
  units,
  values,
  names,
  range = false,
  lettered = values.length > 1,
}: {
  title: string;
  units: [small: string, large: string];
  values: (Range | null)[];
  names: string[];
  range?: boolean;
  lettered?: boolean;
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
  const width = (value: number) => `${(value / max) * 100}%`;

  return (
    <section aria-label={title}>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 space-y-4">
        {values.map((value, index) => (
          <li key={index}>
            <div className="flex items-baseline justify-between gap-3">
              <span>
                {lettered && <b className="mr-2">{letters[index]}</b>}
                {names[index]}
              </span>
              <span className="text-right font-semibold whitespace-nowrap tabular-nums">
                {value ? `${format(value.mean)} ${unit}` : t("unknown")}
              </span>
            </div>
            <div className="relative mt-1.5 h-6 border-l-2 border-foreground/30" aria-hidden="true">
              {value && (
                <div
                  className={`h-full rounded-r-sm transition-[width] duration-300 motion-reduce:transition-none ${fills[lettered ? index : 0]}`}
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
