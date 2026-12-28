"use client";

import { useMessages, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Activity, Choice, useMoves } from "./activity";
import { checkPrompt, promptCases, type PromptCase } from "./prompt";

export function Playground({ scenario }: { scenario: PromptCase }) {
  const t = useTranslations("Activity.playground");
  const shared = useTranslations("Activity.shared");
  const { hints, cases } = useMessages().Activity.playground;
  const copy = cases[scenario];
  const choices: Record<string, string> = copy.choices;
  const { moves, set } = useMoves();
  const checked = moves.at(-1) === "check";
  const picked = moves.filter((move) => move !== "check");
  const result = checkPrompt(scenario, picked);
  const solved = checked && result === "passed";
  const messages: Record<string, string> = { ...hints, ...copy.hints };

  return (
    <Activity
      solved={solved}
      hint={checked && messages[result]}
      onReset={moves.length ? () => set() : undefined}
      stage={
        <>
          <blockquote className="border-l-4 border-primary pl-4">{copy.source}</blockquote>
          <p className="font-semibold">{copy.task}</p>
          <div className="rounded-xl bg-card p-4" aria-live="polite">
            <p className="text-sm font-semibold text-primary">{t("preview")}</p>
            <p className="mt-1">{picked.map((id) => choices[id]).join(" ") || "…"}</p>
          </div>
          {solved && (
            <div className="rounded-xl bg-card p-4">
              <p className="text-sm font-semibold text-primary">{t("example")}</p>
              <ul className="mt-1 space-y-1">
                {copy.example.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      }
    >
      {Object.keys(promptCases[scenario].choices).map((id) => (
        <Choice
          key={id}
          action={id}
          aria-pressed={picked.includes(id)}
          onClick={() => set(...(picked.includes(id) ? picked.filter((item) => item !== id) : [...picked, id]))}
        >
          {choices[id]}
        </Choice>
      ))}
      <Button
        size="lg"
        data-action="check"
        disabled={checked || picked.length === 0}
        onClick={() => set(...picked, "check")}
      >
        {shared("check")}
      </Button>
    </Activity>
  );
}
