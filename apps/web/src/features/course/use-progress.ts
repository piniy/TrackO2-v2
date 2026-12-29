"use client";

import { useMemo } from "react";
import { readItem, useIsUnsaved, useStoredItem, writeItem } from "@/lib/browser-storage";
import { lastCourseKey, parsePlan, parseProgress, progressKey, withCompleted, withPlan, withPosition } from "./progress";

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
  writeItem("local", lastCourseKey, course);
}

export function completeLesson(course: string, lesson: string) {
  const key = progressKey(course);
  writeItem("local", key, withCompleted(readItem("local", key), lesson));
}

export function usePlan(course: string) {
  return parsePlan(useStoredItem("local", progressKey(course)));
}

export function savePlan(course: string, plan: string[]) {
  const key = progressKey(course);
  writeItem("local", key, withPlan(readItem("local", key), plan));
}
