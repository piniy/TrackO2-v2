"use client";

import { Bookmark, MessageSquare } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { findQuote, quoteNumber } from "./notes";
import { changeNotes, useNotes } from "./use-notes";

const paint = "tracko2-note";

function textNodes(root: Node) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

function rangeAt(nodes: Text[], start: number, end: number) {
  const range = document.createRange();
  let seen = 0;
  let started = false;
  for (const node of nodes) {
    const next = seen + node.length;
    if (!started && start < next) {
      range.setStart(node, start - seen);
      started = true;
    }
    if (started && end <= next) {
      range.setEnd(node, end - seen);
      return range;
    }
    seen = next;
  }
}

/** Lets the reader mark text in a lesson and write a note on it. */
export function Highlighter({ course, lesson, children }: { course: string; lesson: string; children: ReactNode }) {
  const t = useTranslations("Study");
  const root = useRef<HTMLDivElement>(null);
  const all = useNotes();
  const notes = useMemo(
    () => all.filter((note) => note.course === course && note.lesson === lesson),
    [all, course, lesson],
  );
  const [picked, setPicked] = useState<{ text: string; nth: number; top: number }>();
  const [comment, setComment] = useState<string>();
  const [saved, setSaved] = useState(false);
  const composing = useRef(false);

  const close = () => {
    composing.current = false;
    setComment(undefined);
    setPicked(undefined);
    window.getSelection()?.removeAllRanges();
  };
  const save = (note: string) => {
    if (!picked) return;
    const { text, nth } = picked;
    changeNotes((notes) => [...notes, { id: `${Date.now()}`, course, lesson, text, nth, note }]);
    close();
    setSaved(true);
  };

  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 3000);
    return () => window.clearTimeout(timer);
  }, [saved]);

  useEffect(() => {
    const select = () => {
      // Typing a comment moves the selection, so the picked text stays as it was.
      if (composing.current) return;
      const selection = window.getSelection();
      const element = root.current;
      if (!element || !selection || selection.isCollapsed) return setPicked(undefined);
      const range = selection.getRangeAt(0);
      if (!element.contains(range.startContainer) || !element.contains(range.endContainer)) return setPicked(undefined);
      const before = document.createRange();
      before.setStart(element, 0);
      before.setEnd(range.startContainer, range.startOffset);
      const raw = range.toString();
      const text = raw.trim();
      if (!text) return setPicked(undefined);
      const start = before.toString().length + raw.indexOf(text);
      const top = range.getBoundingClientRect().bottom - element.parentElement!.getBoundingClientRect().top + 12;
      setPicked({ text, nth: quoteNumber(element.textContent ?? "", text, start), top });
    };
    document.addEventListener("selectionchange", select);
    return () => document.removeEventListener("selectionchange", select);
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element || !("highlights" in CSS)) return;
    const draw = () => {
      const nodes = textNodes(element);
      const full = element.textContent ?? "";
      const ranges = notes.flatMap(({ text, nth }) => {
        const start = findQuote(full, text, nth);
        return (start < 0 ? undefined : rangeAt(nodes, start, start + text.length)) ?? [];
      });
      CSS.highlights.set(paint, new Highlight(...ranges));
    };
    draw();
    const watcher = new MutationObserver(draw);
    watcher.observe(element, { childList: true, subtree: true, characterData: true });
    return () => {
      watcher.disconnect();
      CSS.highlights.delete(paint);
    };
  }, [notes]);

  return (
    <div className="relative">
      <div ref={root} data-reading>
        {children}
      </div>
      {picked && (
        <div
          className="absolute left-1/2 z-50 w-max max-w-full -translate-x-1/2 rounded-2xl border bg-card p-1.5 shadow-lg"
          style={{ top: picked.top }}
        >
          {comment === undefined ? (
            // Keeps the selection alive while a button is pressed.
            <div className="flex gap-1" onPointerDown={(event) => event.preventDefault()}>
              <Button className="h-11 px-4" onClick={() => save("")}>
                <Bookmark aria-hidden /> {t("save")}
              </Button>
              <Button
                variant="ghost"
                className="h-11 px-4"
                onClick={() => {
                  composing.current = true;
                  setComment("");
                }}
              >
                <MessageSquare aria-hidden /> {t("comment")}
              </Button>
            </div>
          ) : (
            <form
              className="w-72 max-w-full"
              onSubmit={(event) => {
                event.preventDefault();
                save(comment.trim());
              }}
            >
              <textarea
                autoFocus
                aria-label={t("note")}
                placeholder={t("note")}
                value={comment}
                rows={3}
                onChange={(event) => setComment(event.target.value)}
                onKeyDown={(event) => event.key === "Escape" && close()}
                className="w-full rounded-lg border bg-background p-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <div className="flex justify-end gap-1">
                <Button type="button" variant="ghost" onClick={close}>
                  {t("cancel")}
                </Button>
                <Button type="submit">{t("save")}</Button>
              </div>
            </form>
          )}
        </div>
      )}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center motion-safe:animate-in motion-safe:fade-in"
      >
        {saved && (
          <p className="pointer-events-auto flex items-center gap-3 rounded-full bg-night px-4 py-2 text-sm text-night-foreground shadow-lg">
            {t("saved")}
            <Link href="/profil" className="font-semibold text-highlight underline underline-offset-4">
              {t("view")}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
