"use client";

import { useTranslations } from "next-intl";
import { Activity, Choice, Pieces, useMoves } from "./activity";
import { headline } from "./machine";

const length = 3;

export function Editor() {
  const t = useTranslations("Activity.editor");
  const shared = useTranslations("Activity.shared");
  const { moves, act, set } = useMoves("editor");
  const pieces = t("pieces").split("|");
  const full = moves.length === length;
  const solved = headline(moves);

  return (
    <Activity
      practice
      solved={solved}
      hint={full && t(solved ? "done" : moves.includes("3") ? "species" : "order")}
      onReset={moves.length ? () => set() : undefined}
      stage={
        <Pieces pieces={Array.from({ length }, (_, index) => pieces[Number(moves[index])] ?? "…")} />
      }
    >
      {["3", "1", "0", "2"].map((piece) => (
        <Choice
          key={piece}
          action={piece}
          disabled={full || moves.includes(piece)}
          onClick={() => act(piece)}
        >
          {pieces[Number(piece)]}
        </Choice>
      ))}
      {moves.length > 0 && (
        <Choice action="undo" onClick={() => set(...moves.slice(0, -1))}>
          {shared("undo")}
        </Choice>
      )}
    </Activity>
  );
}
