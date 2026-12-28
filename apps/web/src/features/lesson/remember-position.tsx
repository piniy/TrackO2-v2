"use client";

import { useEffect } from "react";
import { savePosition } from "@/features/course/use-progress";
import { coreCourse, type CoreLesson } from "./core-path";

/** Lets the learn page offer to continue the lesson that was left open. */
export function RememberPosition({ lesson }: { lesson: CoreLesson }) {
  useEffect(() => savePosition(coreCourse, lesson), [lesson]);
  return null;
}
