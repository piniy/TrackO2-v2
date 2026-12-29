"use client";

import { AudioLinesIcon, CpuIcon, FileTextIcon, NetworkIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Activity, Choice, Flow, Row, useMoves } from "./activity";
import { deliveryCalls, runPipeline, type Clip } from "./machine";

const icons = [AudioLinesIcon, NetworkIcon, CpuIcon, FileTextIcon];
const needs = { upload: "needUpload", model: "needModel", return: "needReturn" } as const;

export function Pipeline() {
  const t = useTranslations("Activity.pipeline");
  const shared = useTranslations("Activity.shared");
  const { moves, act, set } = useMoves("pipeline");
  const delivery = useMoves("delivery");
  const option = delivery.moves[0];
  const { steps, marks, missing, calls, done, audited, passed } = runPipeline(moves);
  const clip = (number: number) => t("clip", { number });
  const events: { id: Clip; label: string }[] = [
    { id: "first", label: `${clip(1)} · ${t("model")}` },
    { id: "failed", label: `${clip(2)} · ${t("failed")}` },
    { id: "second", label: `${clip(2)} · ${t("model")}` },
  ];

  if (passed) {
    const selected = option === "resend" || option === "redo" ? option : undefined;
    const total = selected ? deliveryCalls(calls, selected) : calls;
    return (
      <Activity
        practice
        solved={!selected}
        hint={t(selected === "redo" ? "processed" : selected === "resend" ? "reused" : "done")}
        onReset={() => {
          delivery.set();
          set();
        }}
        stage={
          <>
            <strong>{t("request")}</strong>
            <Row label={t("original")}>{calls}</Row>
            <Row label={t("extra")}>{selected ? `+${total - calls}` : "—"}</Row>
            <Row label={t("total")}>{selected ? total : "—"}</Row>
          </>
        }
      >
        {(["resend", "redo"] as const).map((choice) => (
          <Choice key={choice} action={choice} aria-pressed={selected === choice} onClick={() => delivery.set(choice)}>
            {t(choice)}
          </Choice>
        ))}
      </Activity>
    );
  }

  let hint = "";
  if (audited) hint = t(marks.has("failed") ? "markedFailed" : "missed");
  else if (missing && moves.length)
    hint = (moves.at(-1) === "train" ? `${t("trained")} ` : "") + t(needs[missing]);

  return (
    <Activity
      practice
      hint={hint}
      onReset={moves.length ? () => set() : undefined}
      stage={
        <>
          <Flow icons={icons} lit={steps.length + 1} />
          <Row label={clip(1)}>{t("arrived")}</Row>
          <Row label={clip(2)}>{t("failed")}</Row>
          {steps.length > 0 && (
            <Row label={t("retried")}>{steps.map((step) => t(step)).join(" → ")}</Row>
          )}
          <Row label={shared("inferences")}>{calls}</Row>
          {done && <strong>{t("mark")}</strong>}
        </>
      }
    >
      {done ? (
        <>
          {events.map(({ id, label }) => (
            <Choice key={id} action={id} aria-pressed={marks.has(id)} onClick={() => act(id)}>
              {label}
            </Choice>
          ))}
          <Choice action="audit" onClick={() => act("audit")}>
            {t("audit")}
          </Choice>
        </>
      ) : (
        <>
          {(["return", "train", "model", "upload"] as const).map((step) => (
            <Choice
              key={step}
              action={step}
              disabled={step !== "train" && steps.includes(step)}
              onClick={() => act(step)}
            >
              {step === "train" ? shared("train") : t(step)}
            </Choice>
          ))}
          {steps.length > 0 && (
            <Choice action="undo" onClick={() => act("undo")}>
              {shared("undo")}
            </Choice>
          )}
        </>
      )}
    </Activity>
  );
}
