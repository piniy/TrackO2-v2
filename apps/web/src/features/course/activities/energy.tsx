"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useId } from "react";
import { Activity, Bars, Choice, useMoves } from "./activity";
import { crosses, imageEnergy, textEnergy, textIsHigher } from "./machine";

export function Energy() {
  const t = useTranslations("Activity.energy");
  const shared = useTranslations("Activity.shared");
  const format = useFormatter();
  // Stored as text amount, image amount and "check" once the learner tests them.
  const { moves, set } = useMoves();
  const text = Number(moves[0] ?? 1);
  const images = Number(moves[1] ?? 1);
  const checked = moves[2] === "check";
  const solved = checked && crosses(text, images);
  const energy = { text: textEnergy * text, images: imageEnergy * images };
  const row = (name: "text" | "images", thousands: number) => ({
    name: `${t(name)} × ${format.number(thousands * 1000)}`,
    value: energy[name],
    label: `${format.number(energy[name], { maximumFractionDigits: 3 })} kWh`,
  });

  return (
    <Activity
      solved={solved}
      hint={checked && t(solved ? "done" : textIsHigher(text, images) ? "high" : "low")}
      onReset={moves.length ? () => set() : undefined}
      stage={
        <Bars
          max={Math.max(energy.text, energy.images)}
          rows={[row("text", text), row("images", images)]}
        />
      }
    >
      <Amount
        label={`${t("text")} · ${shared("inferences")}`}
        value={text}
        max={200}
        onChange={(value) => set(value, String(images))}
      />
      <Amount
        label={`${t("images")} · ${shared("inferences")}`}
        value={images}
        max={3}
        onChange={(value) => set(String(text), value)}
      />
      <Choice action="check" onClick={() => set(String(text), String(images), "check")}>
        {t("check")}
      </Choice>
    </Activity>
  );
}

function Amount({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const format = useFormatter();

  return (
    <div className="w-full">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={1}
        max={max}
        value={value}
        aria-valuetext={format.number(value * 1000)}
        onChange={(event) => onChange(event.target.value)}
        className="block h-11 w-full accent-primary"
      />
    </div>
  );
}
