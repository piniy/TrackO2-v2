"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { savePlan, usePlan } from "../use-progress";
import { Activity, useMoves } from "./activity";

/** An empty feedback marks an accepted option. */
type Step = { prompt: string; options: string[]; feedback: string[] };

export function Decision({ steps, success, plan = false }: { steps: Step[]; success: string; plan?: boolean }) {
  const t = useTranslations("Activity.shared");
  const id = useId();
  const { course } = useParams<{ course: string }>();
  const saved = usePlan(course);
  const { moves, set } = useMoves();
  const source = moves.length ? moves : plan ? saved : [];
  const picked = steps.map((_, index) => source[index] ?? "");
  const checked = moves[steps.length] === "check";
  const issue = steps
    .map(({ feedback }, index) => (picked[index] ? feedback[Number(picked[index])] : ""))
    .find(Boolean);
  const solved = checked && !issue;

  return (
    <Activity
      solved={solved}
      hint={checked && (issue ?? success)}
      stage={steps.map(({ prompt, options }, index) => (
        <div key={prompt}>
          <label htmlFor={`${id}-${index}`} className="mb-2 block font-semibold">
            {prompt}
          </label>
          <NativeSelect
            id={`${id}-${index}`}
            className="w-full rounded-lg bg-card"
            value={picked[index]}
            onChange={(event) => set(...picked.map((old, item) => (item === index ? event.target.value : old)))}
          >
            <NativeSelectOption value="" disabled>
              {t("choose")}
            </NativeSelectOption>
            {options.map((option, value) => (
              <NativeSelectOption key={option} value={String(value)}>
                {option}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
      ))}
    >
      <Button
        size="lg"
        data-action="check"
        disabled={checked || picked.includes("")}
        onClick={() => {
          set(...picked, "check");
          if (plan && !issue) savePlan(course, picked);
        }}
      >
        {t("check")}
      </Button>
    </Activity>
  );
}
