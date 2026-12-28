"use client";

import { useTranslations } from "next-intl";
import { Activity, Bars, Choice, Row, useMoves } from "./activity";
import { predicted } from "./machine";

export function Prediction() {
  const t = useTranslations("Activity.prediction");
  const { moves, act, set } = useMoves();
  const words = t("words").split("|");
  const guessed = moves.length > 0;
  const clue = moves.includes("clue");
  const wind = moves.includes("wind");
  const solved = predicted(moves);
  // The new odds stay hidden until the learner has predicted them.
  const odds = solved ? [10, 75, 15] : !guessed || wind ? null : clue ? [80, 5, 15] : [35, 40, 25];
  const hint = !guessed
    ? undefined
    : solved
      ? "done"
      : wind
        ? moves.at(-1) === "wind"
          ? "leader"
          : "rustle"
        : clue
          ? "chirp"
          : "leaf";

  return (
    <Activity
      solved={solved}
      hint={hint && t(hint)}
      onReset={guessed ? () => set() : undefined}
      stage={
        <>
          {guessed && <Row label={t("guess")}>{words[Number(moves[0])]}</Row>}
          <Row label={t(wind ? "newContext" : "context")}>
            {t(wind ? "wind" : clue ? "clue" : "noClue")}
          </Row>
          {odds && (
            <Bars
              max={100}
              rows={words.map((name, index) => ({
                name,
                value: odds[index],
                label: `${odds[index]}%`,
              }))}
            />
          )}
        </>
      }
    >
      {!guessed || wind
        ? words.map((word, index) => (
            <Choice
              key={word}
              action={`pick${index}`}
              onClick={() => act(wind ? `pick${index}` : String(index))}
            >
              {word}
            </Choice>
          ))
        : (
            <Choice action="context" onClick={() => act(clue ? "wind" : "clue")}>
              {t(clue ? "tryNew" : "clue")}
            </Choice>
          )}
    </Activity>
  );
}
