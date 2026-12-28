"use client";

import { useMemo } from "react";
import { readItem, useIsUnsaved, useStoredItem, writeItem } from "@/lib/browser-storage";
import { parseProgress, progressKey, withCompleted, withPosition } from "./progress";

export function useProgress(course: string) {
  const raw = useStoredItem("local", progressKey(course));
  return useMemo(() => parseProgress(raw), [raw]);
}

export function useProgressUnsaved(course: string) {
  return useIsUnsaved(progressKey(course));
}

export function savePosition(course: string, lesson: string) {
  const key = progressKey(course);
  writeItem("local", key, withPosition(readItem("local", key), lesson));
}

export function completeLesson(course: string, lesson: string) {
  const key = progressKey(course);
  writeItem("local", key, withCompleted(readItem("local", key), lesson));
}
