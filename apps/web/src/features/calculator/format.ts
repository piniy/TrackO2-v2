import { useLocale } from "next-intl";
import { useMemo } from "react";

export const energyUnits = ["Wh", "kWh"] as const;
export const carbonUnits = ["g CO₂e", "kg CO₂e"] as const;
type Units = readonly [small: string, large: string];

export const scaled = (value: number, units: Units) =>
  value >= 1000 ? { value: value / 1000, unit: units[1] } : { value, unit: units[0] };

export function useFormats() {
  const locale = useLocale();
  return useMemo(() => {
    const digits = new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 });
    const exact = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
    const amount = (value: number, units: Units) => {
      const shown = scaled(value, units);
      return `${digits.format(shown.value)} ${shown.unit}`;
    };
    /** Minutes, hours or days, whichever reads best. */
    const duration = (minutes: number) => {
      const [value, unit] =
        minutes < 1 ? [minutes * 60, "second"] : minutes < 120 ? [minutes, "minute"] : minutes < 2880 ? [minutes / 60, "hour"] : [minutes / 1440, "day"];
      const options = { style: "unit", unit, unitDisplay: "long", maximumSignificantDigits: 2 } as const;
      return new Intl.NumberFormat(locale, options as Intl.NumberFormatOptions).format(value as number);
    };
    return {
      digits: (value: number) => digits.format(value),
      exact: (value: number) => exact.format(value),
      /** One decimal near -100%, so a small total never reads as nothing. */
      change: (value: number) =>
        new Intl.NumberFormat(locale, {
          style: "percent",
          signDisplay: "exceptZero",
          maximumFractionDigits: value < -0.99 ? 1 : 0,
        }).format(value),
      amount,
      duration,
    };
  }, [locale]);
}
