"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Activity, useMoves } from "./activity";
import { readNumber, within } from "./typed-number";

type Trap = { value: number; hint: string };

/** A calculation. Known mistakes get their own hint. */
export function Solve({
  prompt,
  unit,
  answer,
  relativeTolerance,
  part,
  traps,
  success,
  retry,
}: {
  prompt: string;
  unit: string;
  answer: number;
  relativeTolerance?: number;
  part?: string;
  traps: Trap[];
  success: string;
  retry: string;
}) {
  const t = useTranslations("Activity.shared");
  const id = useId();
  const { moves, set } = useMoves(part);
  const last = moves.at(-1);
  const [draft, setDraft] = useState<string>();
  const value = last === undefined ? undefined : Number(last);
  const solved = value !== undefined && within(value, answer, relativeTolerance);
  const trap = value === undefined ? undefined : traps.find((item) => within(value, item.value));
  const typed = readNumber(draft ?? "");

  return (
    <Activity
      solved={solved}
      hint={value === undefined ? undefined : solved ? success : (trap?.hint ?? retry)}
      onReset={
        value === undefined
          ? undefined
          : () => {
              set();
              setDraft("");
            }
      }
      stage={<label htmlFor={id} className="text-lg font-semibold">{prompt}</label>}
    >
      <form
        className="flex flex-wrap items-center gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (typed !== undefined) set(String(typed));
        }}
      >
        <Input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          className="w-32 text-base"
          value={draft ?? last ?? ""}
          onChange={(event) => setDraft(event.target.value)}
        />
        <span>{unit}</span>
        <Button type="submit" data-action="check" disabled={typed === undefined}>
          {t("check")}
        </Button>
      </form>
    </Activity>
  );
}
