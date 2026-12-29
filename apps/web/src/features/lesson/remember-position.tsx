"use client";

import { useUserId } from "@/features/account/auth";
import { useEffect } from "react";
import { savePosition } from "@/features/course/use-progress";
import { coreCourse, type CoreLesson } from "./core-path";

/** Lets the learn page offer to continue the lesson that was left open. */
export function RememberPosition({ lesson }: { lesson: CoreLesson }) {
  const account = useUserId();
  useEffect(() => {
    if (account !== undefined) savePosition(coreCourse, lesson);
  }, [account, lesson]);
  return null;
}
