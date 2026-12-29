"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Activity, Choice, useMoves } from "./activity";
import { checkRedaction, guess, parts } from "./redaction";

export function RedactActivity() {
  const t = useTranslations("Activity.redact");
  const shared = useTranslations("Activity.shared");
  const { moves: masked, set } = useMoves("privacy");
  const [checked, setChecked] = useState(false);
  const result = checkRedaction(masked);
  return (
    <Activity
      solved={checked && result === "ok"}
      hint={checked ? t(`hints.${result}`) : undefined}
      onReset={masked.length ? () => { set(); setChecked(false); } : undefined}
      stage={
        <>
          <p className="font-semibold">{t("prompt")}</p>
          <p className="rounded-lg bg-card p-3">
            {parts.map((part) => (
              <span key={part}>{masked.includes(part) ? "█████" : t(`parts.${part}`)}. </span>
            ))}
          </p>
          <p aria-live="polite">{t(`guess.${guess(masked)}`)}</p>
        </>
      }
    >
      <div role="group" aria-label={t("mask")} className="flex w-full flex-wrap gap-2">
        {parts.map((part) => (
          <Choice
            key={part}
            action={part}
            aria-pressed={masked.includes(part)}
            onClick={() => {
              set(...(masked.includes(part) ? masked.filter((id) => id !== part) : [...masked, part]));
              setChecked(false);
            }}
          >
            {t(`labels.${part}`)}
          </Choice>
        ))}
      </div>
      <Choice action="check" onClick={() => setChecked(true)}>{shared("check")}</Choice>
    </Activity>
  );
}
