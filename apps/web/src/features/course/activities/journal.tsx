"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useIsUnsaved, useStoredItem, writeItem } from "@/lib/browser-storage";
import { Choice, Row } from "./activity";
import { Board } from "./experiment";
import { changedAfter, journalKey, parseJournal, sample, summarize, type Entry } from "./journal-data";

export function Journal() {
  const t = useTranslations("Activity.journal");
  const format = useFormatter();
  const [personal, setPersonal] = useState(false);
  const stored = parseJournal(useStoredItem("local", journalKey));
  const unsaved = useIsUnsaved(journalKey);
  // Half-filled days stay here until both fields are valid or empty.
  const [drafts, setDrafts] = useState<Record<number, [string, string]>>({});
  const entries = personal ? stored : sample;

  function edit(day: number, attempts: string, quality: string) {
    const empty = !attempts && !quality;
    const entry = parseJournal(JSON.stringify([[Number(attempts), quality === "" ? null : Number(quality)]]))[0];
    setDrafts({ ...drafts, [day]: [attempts, quality] });
    if (empty || entry) writeItem("local", journalKey, JSON.stringify(stored.map((old, item) => (item !== day ? old : empty ? null : entry))));
  }

  const summary = (group: (Entry | null)[]) => {
    const result = summarize(group);
    if (!result) return t("empty");
    return t("summary", { ...result, average: format.number(result.average, { maximumFractionDigits: 2 }) });
  };
  const incomplete = Object.values(drafts).some(
    ([attempts, quality]) =>
      (attempts || quality) && !parseJournal(JSON.stringify([[Number(attempts), quality === "" ? null : Number(quality)]]))[0],
  );

  return (
    <Board
      stage={
        <>
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm">
                <th className="py-2 pr-2">{t("day")}</th>
                <th className="py-2 pr-2">{t("attempts")}</th>
                <th className="py-2">{t("quality")}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, day) => {
                const [attempts, quality] = drafts[day] ?? [String(entry?.[0] ?? ""), String(entry?.[1] ?? "")];
                return (
                  <tr key={day} className="border-t border-primary/15">
                    <th scope="row" className="py-2 pr-2">{day + 1}</th>
                    {personal ? (
                      <>
                        <td className="py-2 pr-2">
                          <Input
                            type="number"
                            min={1}
                            inputMode="numeric"
                            className="h-11 w-full max-w-28 bg-card"
                            aria-label={t("field", { day: day + 1, name: t("attempts") })}
                            value={attempts}
                            onChange={(event) => edit(day, event.target.value, quality)}
                          />
                        </td>
                        <td className="py-2">
                          <NativeSelect
                            className="w-full max-w-40 rounded-lg bg-card"
                            aria-label={t("field", { day: day + 1, name: t("quality") })}
                            value={quality}
                            onChange={(event) => edit(day, attempts, event.target.value)}
                          >
                            <NativeSelectOption value="">—</NativeSelectOption>
                            <NativeSelectOption value="1">{t("met")}</NativeSelectOption>
                            <NativeSelectOption value="0">{t("missed")}</NativeSelectOption>
                          </NativeSelect>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-2 pr-2 tabular-nums">{entry?.[0]}</td>
                        <td className="py-2">{t(entry?.[1] ? "met" : "missed")}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div role="status" className="grid gap-1">
            <Row label={t("before")}>{summary(entries.slice(0, changedAfter))}</Row>
            <Row label={t("after")}>{summary(entries.slice(changedAfter))}</Row>
            {personal && incomplete && <p>{t("incomplete")}</p>}
          </div>
          {personal && <p className="text-sm">{t(unsaved ? "unsaved" : "local")}</p>}
        </>
      }
    >
      <div className="study-controls flex flex-wrap gap-3">
        {[false, true].map((mode) => (
          <Choice key={String(mode)} action={String(mode)} aria-pressed={personal === mode} onClick={() => setPersonal(mode)}>
            {t(mode ? "mine" : "sample")}
          </Choice>
        ))}
      </div>
    </Board>
  );
}
