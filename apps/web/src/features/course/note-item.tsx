"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Note } from "./notes";
import { changeNotes } from "./use-notes";

export function NoteItem({ item }: { item: Note }) {
  const t = useTranslations("Study");
  return (
    <li className="rounded-2xl bg-card p-4">
      <div className="flex items-start gap-3">
        <blockquote className="min-w-0 flex-1 border-l-4 border-[var(--learn-sun)] pl-3 wrap-anywhere">
          {item.text}
        </blockquote>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${t("remove")}: ${item.text.slice(0, 40)}`}
          onClick={() => changeNotes((notes) => notes.filter(({ id }) => id !== item.id))}
        >
          <Trash2 />
        </Button>
      </div>
      <textarea
        aria-label={`${t("note")}: ${item.text.slice(0, 40)}`}
        placeholder={t("note")}
        defaultValue={item.note}
        rows={2}
        onChange={(event) => {
          const note = event.target.value;
          changeNotes((notes) => notes.map((other) => (other.id === item.id ? { ...other, note } : other)));
        }}
        className="mt-2 w-full rounded-lg border bg-background p-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </li>
  );
}
