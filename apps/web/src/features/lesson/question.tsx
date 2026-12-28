"use client";

import { Label } from "@/components/ui/label";
import { CircleCheck, RotateCcw } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export type Option = { text: string; correct?: boolean; feedback?: string };

/** Turns a group of translated answers into options, in order. */
export function toOptions(answers: Record<string, { text: string; feedback?: string }>, correct?: string): Option[] {
  return Object.entries(answers).map(([id, answer]) => ({ ...answer, correct: id === correct }));
}

/** A question that must be answered correctly. Changing the answer clears the check. */
export function useQuestion(options: Option[]) {
  const [value, setValue] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return {
    value,
    passed: checked && value !== null && options[value].correct === true,
    check: () => setChecked(true),
    props: {
      options,
      value,
      checked,
      onChange: (next: number) => {
        setValue(next);
        setChecked(false);
      },
    },
  };
}

/** Without `checked`, a plain choice. With it, the picked option's feedback shows. */
export function Question({
  prompt,
  options,
  value,
  onChange,
  checked = false,
}: {
  prompt: string;
  options: Option[];
  value: number | null;
  onChange: (value: number) => void;
  checked?: boolean;
}) {
  const name = useId();
  const picked = value === null ? null : options[value];

  return (
    <div>
      <fieldset>
        <legend className="mb-3 font-semibold">{prompt}</legend>
        <div className="space-y-2">
          {options.map((option, index) => (
            <Label
              key={option.text}
              className="study-choice flex min-h-12 text-base font-normal leading-normal cursor-pointer items-start gap-3 rounded-lg border bg-card px-4 py-3 has-checked:border-primary has-checked:bg-accent has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name={name}
                checked={value === index}
                onChange={() => onChange(index)}
                className="mt-1 size-4 shrink-0 accent-primary outline-none"
              />
              {option.text}
            </Label>
          ))}
        </div>
      </fieldset>
      <div role="status">
        {checked && picked?.feedback && <Feedback correct={picked.correct}>{picked.feedback}</Feedback>}
      </div>
    </div>
  );
}

export function Feedback({ correct = false, children }: { correct?: boolean; children: ReactNode }) {
  const Icon = correct ? CircleCheck : RotateCcw;
  return (
    <p className={`mt-3 flex gap-3 rounded-lg p-4 ${correct ? "bg-accent" : "bg-notice"}`}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
