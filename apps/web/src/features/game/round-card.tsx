"use client";

import { Button } from "@/components/ui/button";

import { useLocale, useTranslations } from "next-intl";
import { cn } from "cn";
import { Bars } from "@/features/lab/bars";
import { Evidence } from "@/features/lesson/parts";
import { Feedback } from "@/features/lesson/question";
import { outcomeOf, type Round } from "./rounds";

const point = (mean: number) => ({ mean, low: mean, high: mean });

export function useAmounts() {
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 });
  return {
    number: (value: number) => number.format(value),
    water: (ml: number) => (ml >= 1000 ? `${number.format(ml / 1000)} L` : `${number.format(ml)} mL`),
  };
}

export function useOptionTexts() {
  const t = useTranslations("Game");
  const { water } = useAmounts();
  return (round: Round) =>
    round.game === "energy" ? [t(`rounds.${round.id}.a`), t(`rounds.${round.id}.b`)] : round.options.map(water);
}

export function useQuestionText() {
  const t = useTranslations("Game");
  return (round: Round) =>
    round.game === "energy"
      ? t("energyQuestion")
      : t("waterQuestion", { count: round.requests, place: t(`places.${round.place}`) });
}

/** One guess: the first tap answers, then the amounts behind it appear. */
export function RoundCard({
  round,
  picked,
  onPick,
  illustrations,
}: {
  illustrations?: readonly React.ReactNode[];
  round: Round;
  picked: number | null;
  onPick: (option: number) => void;
}) {
  const t = useTranslations("Game");
  const { number, water } = useAmounts();
  const texts = useOptionTexts()(round);
  const { answer, values } = outcomeOf(round);
  const done = picked !== null;

  return (
    <div>
      <div className={cn("grid gap-3", round.game === "energy" ? "sm:grid-cols-2" : "grid-cols-3")}>
        {texts.map((text, index) => (
          <Button
            variant="outline"
            key={text}
            type="button"
            // Stays focusable after answering, so keyboard users keep their place.
            aria-disabled={done}
            aria-pressed={picked === index}
            onClick={() => !done && onPick(index)}
            className={cn(
              "flex h-auto min-h-24 whitespace-normal flex-col items-center justify-center gap-3 rounded-xl border-2 bg-card p-4 text-center font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              !done && "hover:border-primary hover:bg-accent",
              done && "cursor-default",
              done && index === answer && "border-primary bg-accent",
              done && index === picked && index !== answer && "border-destructive",
              done && index !== picked && index !== answer && "opacity-60",
            )}
          >
            {round.game === "water" && <Bottle fill={Math.min(1, round.options[index] / 500)} />}
            {illustrations?.[index]}
            {text}
            {round.game === "water" && round.options[index] > 500 && (
              <span className="text-sm font-normal text-muted-foreground">
                {t("bottles", { count: number(round.options[index] / 500) })}
              </span>
            )}
          </Button>
        ))}
      </div>

      <div role="status">
        {done && (
          <Feedback correct={picked === answer}>
            {picked === answer ? t("right") : t("wrong", { answer: texts[answer] })}{" "}
            {round.game === "energy"
              ? t(`rounds.${round.id}.why`)
              : t("waterTotal", {
                  amount: water(values[0] + values[1]),
                  bottles: number((values[0] + values[1]) / 500),
                })}
          </Feedback>
        )}
      </div>

      {done && (
        <div className="mt-4 space-y-5 rounded-xl border bg-card p-4 sm:p-6">
          <Bars
            title={t(round.game === "energy" ? "energyTitle" : "waterTitle")}
            units={round.game === "energy" ? ["Wh", "kWh"] : ["mL", "L"]}
            values={values.map(point)}
            names={round.game === "energy" ? texts : [t("cooling"), t("supply")]}
            lettered={false}
          />
          <p className="text-sm text-muted-foreground">{t(round.game === "energy" ? "energyLimits" : "waterLimits")}</p>
          <Evidence
            kind={t(round.game === "energy" ? "measured" : "estimated")}
            source={t(round.game === "energy" ? "energySource" : "waterSource")}
            href={round.game === "energy" ? "https://arxiv.org/abs/2311.16863" : "https://arxiv.org/abs/2304.03271"}
          />
        </div>
      )}
    </div>
  );
}

function Bottle({ fill }: { fill: number }) {
  // The body is 44 units tall. Keep a visible film of water for tiny amounts.
  const height = Math.max(1.5, fill * 44);
  return (
    <svg viewBox="0 0 32 64" className="h-16 w-8" aria-hidden="true">
      <rect x="5" y={60 - height} width="22" height={height} rx="2" className="fill-(--badge-blue-inner)" />
      <path
        d="M12 3h8v7c0 3 8 4 8 10v36a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V20c0-6 8-7 8-10z"
        fill="none"
        className="stroke-foreground"
        strokeWidth="2"
      />
    </svg>
  );
}
