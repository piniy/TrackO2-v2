"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NoteItem } from "./note-item";
import { useNotes } from "./use-notes";

/** Every saved highlight, grouped by lesson. `lessons` maps "course/lesson" to its title. */
export function NoteList({ lessons }: { lessons: Record<string, string> }) {
  const t = useTranslations("Study");
  const notes = useNotes().filter((note) => `${note.course}/${note.lesson}` in lessons);
  const places = [...new Set(notes.map((note) => `${note.course}/${note.lesson}`))];

  return (
    <section className="mt-9">
      <h2 className="text-lg font-bold">{t("notes")}</h2>
      {places.length === 0 && <p className="mt-2 text-muted-foreground">{t("noNotes")}</p>}
      {places.map((place) => (
        <div key={place} className="mt-4">
          <h3 className="font-semibold text-primary">
            <Link href={`/belajar/${place}`} className="underline underline-offset-4">
              {lessons[place]}
            </Link>
          </h3>
          <ul className="mt-2 grid gap-3">
            {notes
              .filter((note) => `${note.course}/${note.lesson}` === place)
              .map((note) => (
                <NoteItem key={note.id} item={note} />
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
