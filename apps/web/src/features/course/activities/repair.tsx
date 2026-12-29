"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Activity, useMoves } from "./activity";
import { checkRepair } from "./repair-check";

type Field = { label: string; options: string[]; answer: number; hint: string };

/** Fix each part of a draft and match it to its evidence. */
export function Repair({ draft, fields, success, part }: { draft: string; fields: Field[]; success: string; part?: string }) {
  const t = useTranslations("Activity.shared");
  const id = useId();
  const { moves, set } = useMoves(part);
  const [edits, setEdits] = useState<string[]>();
  const picked = edits ?? (moves.length ? moves : fields.map(() => ""));
  const wrong = moves.length ? checkRepair(moves.map(Number), fields.map((field) => field.answer)) : undefined;

  return (
    <Activity
      solved={wrong === -1}
      hint={wrong === undefined ? undefined : wrong === -1 ? success : fields[wrong].hint}
      onReset={moves.length ? () => { set(); setEdits(undefined); } : undefined}
      stage={<p className="text-lg font-semibold">{draft}</p>}
    >
      <form
        className="grid w-full gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          set(...picked);
          setEdits(undefined);
        }}
      >
        {fields.map((field, index) => (
          <div key={field.label}>
            <label htmlFor={`${id}-${index}`} className="mb-1 block text-sm font-medium">{field.label}</label>
            <NativeSelect
              id={`${id}-${index}`}
              className="w-full"
              value={picked[index]}
              onChange={(event) => setEdits(picked.map((value, i) => (i === index ? event.target.value : value)))}
            >
              <NativeSelectOption value="" disabled>–</NativeSelectOption>
              {field.options.map((option, value) => (
                <NativeSelectOption key={option} value={String(value)}>{option}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        ))}
        <Button type="submit" data-action="check" className="justify-self-start" disabled={picked.includes("")}>{t("check")}</Button>
      </form>
    </Activity>
  );
}
