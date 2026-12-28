import type { Course } from "@/content/courses";
import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { Example } from "./activities";

/** Renders one lesson from the course file, which holds all of them. */
export async function LessonContent({ course, lesson }: { course: Course; lesson: string }) {
  const { default: Content } = await import(
    `@/content/courses/${course.id}/${await getLocale()}.mdx`
  );
  const Chapter = ({ id, children }: { id: string; children: ReactNode }) =>
    id === lesson ? children : null;

  return <Content components={{ Chapter, Example, Reading }} />;
}

function Reading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="border-t pb-4 open:pb-6">
      <summary className="cursor-pointer pt-4 font-semibold text-primary">{title}</summary>
      {children}
    </details>
  );
}
