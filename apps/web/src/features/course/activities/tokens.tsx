"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Activity, Choice, Pieces, useMoves } from "./activity";
import { tokensPlaced } from "./machine";

export function Tokens() {
  const t = useTranslations("Activity.tokens");
  const { moves, act, set } = useMoves();
  const first = t("piecesA").split("|");
  const second = t("piecesB").split("|");
  const placed = tokensPlaced(moves);
  const solved = placed === second.length;
  const missed = moves.length > 0 && Number(moves.at(-1)) !== placed - 1;

  return (
    <>
      <Activity
        solved={solved}
        hint={solved ? t("done") : missed && t("match")}
        onReset={moves.length ? () => set() : undefined}
        stage={
          <>
            <strong>{t("dictionaryA")}</strong>
            <Pieces pieces={first} />
            <strong>{t("dictionaryB")}</strong>
            <Pieces pieces={second.map((piece, index) => (index < placed ? piece : "…"))} />
          </>
        }
      >
        {["3", "1", "4", "0", "2"].map((piece) => (
          <Choice
            key={piece}
            action={piece}
            disabled={Number(piece) < placed}
            onClick={() => act(piece)}
          >
            {second[Number(piece)]}
          </Choice>
        ))}
      </Activity>
      <OwnText initial={first.join("").replaceAll("␣", " ")} />
    </>
  );
}

function OwnText({ initial }: { initial: string }) {
  const t = useTranslations("Activity.tokens");
  const locale = useLocale();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(initial);
  const split = (granularity: "word" | "grapheme") =>
    Array.from(new Intl.Segmenter(locale, { granularity }).segment(text), ({ segment }) =>
      segment.replaceAll(" ", "␣"),
    );
  const groups = open
    ? [
        { label: t("words"), pieces: split("word") },
        { label: t("characters"), pieces: split("grapheme") },
      ]
    : [];

  return (
    <details className="border-t pb-4" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="cursor-pointer pt-4 font-semibold text-primary">{t("own")}</summary>
      <label htmlFor={id} className="mt-4 block text-sm font-medium">
        {t("sample")}
      </label>
      <input
        id={id}
        value={text}
        maxLength={100}
        onChange={(event) => setText(event.target.value)}
        className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      {groups.map(({ label, pieces }) => (
        <div key={label} className="mt-4 grid gap-2">
          <strong>
            {label} · {pieces.length}
          </strong>
          <Pieces pieces={pieces} />
        </div>
      ))}
      <p className="mt-3 text-sm text-muted-foreground">{t("note")}</p>
    </details>
  );
}
