"use client";

import { CpuIcon, FileTextIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Activity, Choice, Flow, Row, useMoves } from "./activity";
import { trained } from "./machine";

const icons = [CpuIcon, FileTextIcon, FileTextIcon, FileTextIcon, FileTextIcon];

export function Training() {
  const t = useTranslations("Activity.training");
  const shared = useTranslations("Activity.shared");
  const { moves, act, set } = useMoves();
  const saved = moves.includes("train");
  const updated = moves.includes("update");
  const count = moves.filter((move) => move === "run").length;
  const solved = trained(moves);
  const needsUpdate = count === 3 && !updated;
  const hint = solved
    ? "done"
    : needsUpdate
      ? "update"
      : moves.at(-1) === "unneeded"
        ? "unneeded"
        : saved
          ? "ready"
          : "none";

  return (
    <Activity
      solved={solved}
      hint={t(hint)}
      onReset={moves.length ? () => set() : undefined}
      stage={
        <>
          <Flow icons={icons} lit={saved ? count + 1 : 0} />
          <Row label={t("saved")}>{updated ? "v2" : saved ? "v1" : "—"}</Row>
          <Row label={shared("inferences")}>{count}</Row>
          {count > 0 && (
            <Row label="v1">
              {t("photos")} · {[1, 2, 3].slice(0, count).join(", ")}
            </Row>
          )}
          {solved && <Row label="v2">{t("photo", { number: 4 })}</Row>}
        </>
      }
    >
      {!solved && (
        <>
          <Choice
            action="train"
            onClick={() => act(!saved ? "train" : needsUpdate ? "update" : "unneeded")}
          >
            {saved ? t("retrain") : shared("train")}
          </Choice>
          <Choice action="run" onClick={() => act(!saved || needsUpdate ? "blocked" : "run")}>
            {t("process", { number: count + 1 })}
          </Choice>
        </>
      )}
    </Activity>
  );
}
