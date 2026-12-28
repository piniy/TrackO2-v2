import type { Course } from "@/content/courses";
import { getLocale } from "next-intl/server";
import { createElement, type ReactNode } from "react";
import Image from "next/image";
import * as activities from "./activities";
import { VideoPlayer } from "./media";

/** Renders one lesson from the course file, which holds all of them. */
export async function LessonContent({ course, lesson }: { course: Course; lesson: string }) {
  const { default: Content } = await import(
    `@/content/courses/${course.id}/${await getLocale()}.mdx`
  );
  const Chapter = ({ id, children }: { id: string; children: ReactNode }) =>
    id === lesson ? children : null;

  return <Content components={{ ...activities, Chapter, Reading, Figure, Formula, Video: VideoPlayer }} />;
}

function Reading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="border-t pb-4 open:pb-6">
      <summary className="cursor-pointer pt-4 font-semibold text-primary">{title}</summary>
      {children}
    </details>
  );
}

/** A figure from a paper. The caption says how to read it, where it is from and its license. */
function Figure({ src, width, height, alt, children }: { src: string; width: number; height: number; alt: string; children: ReactNode }) {
  return (
    <figure className="mt-6">
      {/* Wide charts scroll sideways on a phone instead of shrinking until they are unreadable. */}
      <div className="overflow-x-auto rounded-2xl border bg-card p-3" tabIndex={0} role="group" aria-label={alt}>
        <Image src={src} width={width} height={height} alt={alt} className="w-full min-w-[36rem]" />
      </div>
      <figcaption className="text-sm text-muted-foreground">{children}</figcaption>
    </figure>
  );
}

function Formula({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl bg-muted px-4 py-5 text-center text-xl text-primary">
      {/* React types do not know MathML yet. */}
      {createElement("math", { display: "block", "aria-label": label }, children)}
    </div>
  );
}
