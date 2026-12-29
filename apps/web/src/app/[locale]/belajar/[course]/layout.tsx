import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { badgesFor } from "@/content/badges";
import { findCourse } from "@/content/courses";
import { ReaderShell } from "@/features/course/reader-shell";

export default async function CourseLayout({
  params,
  children,
}: LayoutProps<"/[locale]/belajar/[course]">) {
  const course = findCourse((await params).course);
  if (!course) notFound();
  const locale = await getLocale();

  return (
    <ReaderShell
      key={course.id}
      course={course.id}
      title={course.title[locale]}
      lessons={course.lessons.map(({ id, title }) => ({ id, title: title[locale] }))}
      badges={badgesFor(locale).map(({ id, name, steps }) => ({ id, name, steps }))}
    >
      {children}
    </ReaderShell>
  );
}
