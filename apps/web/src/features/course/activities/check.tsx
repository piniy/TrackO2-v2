"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Activity, useMoves } from "./activity";

/**
 * A question whose answer completes the lesson, unless `practice` names it as an extra one.
 * Several correct answers make it a checklist.
 */
export function Check({
  prompt,
  options,
  correct,
  success,
  retry,
  practice,
}: {
  prompt: string;
  options: string[];
  correct: number | number[];
  success: string;
  retry: string;
  practice?: string;
}) {
  const t = useTranslations("Activity.shared");
  const name = useId();
  const { moves, set } = useMoves(practice);
  const multiple = Array.isArray(correct);
  const checked = moves.at(-1) === "check";
  const picked = moves.filter((move) => move !== "check").map(Number);
  const answer = multiple ? correct : [correct];
  const solved = checked && picked.length === answer.length && answer.every((index) => picked.includes(index));

  function toggle(index: number) {
    if (!multiple) return set(String(index));
    set(...(picked.includes(index) ? picked.filter((item) => item !== index) : [...picked, index]).map(String));
  }

  return (
    <Activity
      solved={solved}
      practice={Boolean(practice)}
      hint={checked && (solved ? success : retry)}
      stage={
        <fieldset>
          <legend className="mb-3 font-semibold">{prompt}</legend>
          <div className="grid gap-2">
            {options.map((option, index) => (
              <label
                key={option}
                className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border bg-card px-4 py-3 has-checked:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input
                  type={multiple ? "checkbox" : "radio"}
                  name={name}
                  checked={picked.includes(index)}
                  onChange={() => toggle(index)}
                  className="mt-1 size-4 shrink-0 accent-primary outline-none"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      }
    >
      <Button
        size="lg"
        data-action="check"
        disabled={checked || picked.length === 0}
        onClick={() => set(...picked.map(String), "check")}
      >
        {t("check")}
      </Button>
    </Activity>
  );
}
