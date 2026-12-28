"use client";

import { FileTextIcon, LaptopIcon, NetworkIcon, ServerIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Activity, Choice, Flow, Row, useMoves } from "./activity";

const icons = [LaptopIcon, NetworkIcon, ServerIcon, FileTextIcon];

export function Send() {
  const t = useTranslations("Activity.send");
  const { moves, act, set } = useMoves();
  const sent = moves.length > 0;
  const edited = moves.includes("fix");
  const redone = moves.includes("redo");
  const last = moves.at(-1);
  const editing = last === "edit" || last === "wrong";
  const solved = edited && redone;

  return (
    <Activity
      solved={solved}
      hint={sent && t(solved ? "done" : last === "wrong" ? "wrong" : "compare")}
      onReset={sent ? () => set() : undefined}
      stage={
        <>
          <Flow icons={icons} lit={sent ? 4 : 1} />
          <strong>{t("route")}</strong>
          <p>{t("request")}</p>
          {sent && (
            <Row label={t("draft")}>
              {t("draftText")} · {t("count", { count: 1 })}
            </Row>
          )}
          {edited && (
            <Row label={t("edit")}>
              {t("photos")} · {t("count", { count: 1 })}
            </Row>
          )}
          {redone && (
            <Row label={t("redo")}>
              {t("redoText")} · {t("count", { count: 2 })}
            </Row>
          )}
        </>
      }
    >
      {!sent ? (
        <Choice action="send" onClick={() => act("send")}>
          {t("send")}
        </Choice>
      ) : editing ? (
        <>
          <Choice action="wrong" onClick={() => act("wrong")}>
            {t("birds")}
          </Choice>
          <Choice action="fix" onClick={() => act("fix")}>
            {t("photos")}
          </Choice>
        </>
      ) : (
        <>
          <Choice action="edit" disabled={edited} onClick={() => act("edit")}>
            {t("edit")}
          </Choice>
          <Choice action="redo" disabled={redone} onClick={() => act("redo")}>
            {t("redo")}
          </Choice>
        </>
      )}
    </Activity>
  );
}
