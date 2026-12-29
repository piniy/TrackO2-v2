"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useStoredItem } from "@/lib/browser-storage";
import { Activity, Choice, useMoves } from "./activity";
import { DataCenterScene } from "./data-center-scene";
import { Board } from "./experiment";
import { clues, isDiagnosed, jobs, systems, wrongJob, type Answer } from "./incident";

const parts = ["power", "server", "chips", "network", "cooling"] as const;
const flows = ["data", "electricity", "heat", "water"] as const;

export function DataCenter() {
  const t = useTranslations("Activity.dataCenter");
  const [shown, setShown] = useState<(typeof parts)[number] | (typeof flows)[number]>("power");
  const choices = (names: readonly (typeof shown)[], numbered = false) => (
    <div className="study-controls flex flex-wrap gap-2">
      {names.map((name, index) => (
        <Choice key={name} action={name} aria-pressed={shown === name} onClick={() => setShown(name)}>
          {numbered && `${index + 1} · `}
          {t(`names.${name}`)}
        </Choice>
      ))}
    </div>
  );

  return (
    <Board
      stage={
        <>
          <DataCenterScene
            part={(parts as readonly string[]).indexOf(shown)}
            flow={(flows as readonly string[]).indexOf(shown)}
          />
          <p role="status" className="font-semibold">
            {t(`details.${shown}`)}
          </p>
        </>
      }
    >
      <p className="font-semibold">{t("parts")}</p>
      {choices(parts, true)}
      <p className="font-semibold">{t("flows")}</p>
      {choices(flows)}
    </Board>
  );
}

const fields = [...systems, "fault", "evidence"] as const;
const stageSlot = fields.length + 1;

/** Match each system to its job, then find the cause of a fault. */
export function Incident() {
  const t = useTranslations("Activity.incident");
  const shared = useTranslations("Activity.shared");
  const id = useId();
  const { moves, set } = useMoves("incident");
  const { lesson } = useParams<{ lesson: string }>();
  const lab = lesson === "tantangan";
  // Someone who earned the badge on the Vite site keeps this lesson as completed.
  const badge = useStoredItem("local", "tracko2:inside-data-center:v1:dc-explorer");
  const earlier = lesson === "pusat-data" && Number(badge) > 0;
  const answer = Object.fromEntries(fields.map((field, index) => [field, moves[index] ?? ""])) as Answer;
  const variant = moves[fields.length] === "1" ? 1 : 0;
  // "" while matching, "match" once that is checked, "case" once the diagnosis is.
  const stage = moves[stageSlot] ?? "";
  const wrong = wrongJob(answer);
  const diagnosing = lab || (stage !== "" && !wrong);
  const diagnosed = stage === "case" && isDiagnosed(answer, variant);
  const visible = diagnosing ? (["fault", "evidence"] as const) : systems;
  const save = (next: Partial<Answer>, nextStage: string, nextVariant = variant) =>
    set(...fields.map((field) => ({ ...answer, ...next })[field]), String(nextVariant), nextStage);

  const optionsOf = (field: (typeof fields)[number]) =>
    field === "evidence"
      ? clues.map((clue) => [clue, lab ? t(`labClues.${clue}`) : t(`clues.${clue}`)])
      : field === "fault"
        ? systems.map((system) => [system, t(`systems.${system}`)])
        : jobs.map((job) => [job, t(`jobs.${job}`)]);

  const hint = diagnosed
    ? t(lab ? "labDone" : "done")
    : stage === "case"
      ? t(lab ? "labRetry" : "compare")
      : !lab && stage === "match" && wrong
        ? t("mismatch", { system: t(`systems.${wrong}`) })
        : undefined;

  return (
    <Activity
      practice={!earlier}
      solved={diagnosed || (earlier && moves.length === 0)}
      hint={hint}
      onReset={moves.length ? () => set() : undefined}
      stage={
        <>
          {diagnosing && <p className="font-semibold">{t(lab ? "labCase" : variant ? "cases.servers" : "cases.link")}</p>}
          {visible.map((field) => (
            <div key={field}>
              <label htmlFor={`${id}-${field}`} className="mb-2 block font-semibold">
                {field === "fault" || field === "evidence" ? t(field) : t(`systems.${field}`)}
              </label>
              <NativeSelect
                id={`${id}-${field}`}
                className="w-full rounded-lg bg-card"
                value={answer[field]}
                onChange={(event) => save({ [field]: event.target.value }, diagnosing ? "match" : "")}
              >
                <NativeSelectOption value="" disabled>
                  {shared("choose")}
                </NativeSelectOption>
                {optionsOf(field).map(([value, label]) => (
                  <NativeSelectOption key={value} value={value}>
                    {label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          ))}
        </>
      }
    >
      <Button
        size="lg"
        data-action="check"
        disabled={visible.some((field) => !answer[field]) || stage === "case" || (stage === "match" && !diagnosing)}
        onClick={() => save({}, diagnosing ? "case" : "match")}
      >
        {shared("check")}
      </Button>
      {diagnosing && !lab && (
        <Choice action="another" onClick={() => save({ fault: "", evidence: "" }, "match", 1 - variant)}>
          {t("another")}
        </Choice>
      )}
    </Activity>
  );
}
