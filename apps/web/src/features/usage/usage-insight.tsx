import { Car, Lightbulb, Motorbike, Smartphone, Tv } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { findCourse } from "@/content/courses";
import { useFormats } from "@/features/calculator/format";
import { Link } from "@/i18n/navigation";
import { carbonDistances, equivalentSources, equivalents } from "@/lib/science/compare";
import { adviceFor, minReplies, tips } from "./insight";
import type { Usage } from "./usage";

/** The same energy or emissions in everyday activities. */
export function Equivalents({ energy, carbon }: { energy: number; carbon: number }) {
  const t = useTranslations("Usage");
  const locale = useLocale();
  const { digits, duration } = useFormats();
  const { phoneCharges, lampMinutes, streamMinutes } = equivalents(energy);
  const { motorbikeKm, carKm } = carbonDistances(carbon);
  const distance = (km: number) =>
    new Intl.NumberFormat(locale, { style: "unit", unit: km < 1 ? "meter" : "kilometer", maximumSignificantDigits: 2 }).format(
      km < 1 ? km * 1000 : km,
    );
  const items = [
    { key: "motorbike", icon: Motorbike, value: distance(motorbikeKm) },
    { key: "car", icon: Car, value: distance(carKm) },
    { key: "stream", icon: Tv, value: duration(streamMinutes) },
    { key: "lamp", icon: Lightbulb, value: duration(lampMinutes) },
    { key: "phone", icon: Smartphone, value: phoneCharges < 1 ? `${digits(phoneCharges * 100)}%` : `${digits(phoneCharges)}×` },
  ] as const;

  return (
    <section className="glass mt-4 rounded-2xl p-5 sm:p-6">
      <h3 className="font-semibold">{t("equivalents")}</h3>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
        {items.map(({ key, icon: Icon, value }) => (
          <li key={key}>
            <Icon aria-hidden className="size-6 text-primary" />
            <p className="mt-2 text-lg font-bold tabular-nums">{value}</p>
            <p className="text-sm">{t(`equal.${key}`)}</p>
          </li>
        ))}
      </ul>
      <details className="mt-5 text-sm">
        <summary className="cursor-pointer py-2 font-medium">{t("basisTitle")}</summary>
        <p className="max-w-2xl">{t("equalNote")}</p>
        <ul className="mt-2 space-y-1">
          {(["defra", "epaCar", "iea", "epaPhone"] as const).map((key) => (
            <li key={key}>
              <a className="underline underline-offset-4" href={equivalentSources[key]} target="_blank" rel="noreferrer">
                {t(`factor.${key}`)}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

/** What stands out in this period, each with the lesson that explains it. */
export function Advice({ records, now, days }: { records: Usage[]; now: number; days: number }) {
  const t = useTranslations("Usage");
  const locale = useLocale();
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const advice = adviceFor(records, now, days);

  return (
    <section className="glass-solid mt-4 rounded-2xl p-5 sm:p-6">
      <h3 className="font-semibold">{t("advice")}</h3>
      {advice ? (
        <ul className="mt-3 grid gap-5 lg:grid-cols-2">
          {advice.map(({ tip, value }) => {
            const { course, lesson } = tips[tip];
            return (
              <li key={tip}>
                <p>{t(`tips.${tip}`, { share: percent.format(value) })}</p>
                <Link href={`/belajar/${course}/${lesson}`} className="mt-1 inline-block py-2 font-medium text-primary underline underline-offset-4">
                  {t("learn", { lesson: findCourse(course)!.lessons.find(({ id }) => id === lesson)!.title[locale] })}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3">{t("few", { count: minReplies })}</p>
      )}
    </section>
  );
}
