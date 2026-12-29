"use client";

import { useMemo } from "react";
import { readItem, useStoredItem, writeItem } from "@/lib/browser-storage";
import { notesKey, parseNotes, type Note } from "./notes";

export function useNotes() {
  const raw = useStoredItem("local", notesKey);
  return useMemo(() => parseNotes(raw), [raw]);
}

export function changeNotes(change: (notes: Note[]) => Note[]) {
  writeItem("local", notesKey, JSON.stringify(change(parseNotes(readItem("local", notesKey)))));
}
