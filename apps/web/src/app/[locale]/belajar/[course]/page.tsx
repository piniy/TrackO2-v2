import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { courses, findCourse } from "@/content/courses";
import { CourseEntry } from "@/features/course/course-entry";

type Props = PageProps<"/[locale]/belajar/[course]">;

export function generateStaticParams() {
  return courses.map((course) => ({ course: course.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = findCourse((await params).course);
  if (!course) return {};
  const locale = await getLocale();
  return {
    title: course.title[locale],
    description: course.summary[locale],
    robots: course.ready ? undefined : { index: false },
  };
}

export default async function CoursePage({ params }: Props) {
  const course = findCourse((await params).course);
  if (!course) notFound();
  const locale = await getLocale();

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{course.title[locale]}</h1>
      <p className="mt-4 max-w-prose">{course.summary[locale]}</p>
      <CourseEntry course={course.id} lessons={course.lessons.map((lesson) => lesson.id)} />
    </>
  );
}
