import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { courses, findCourse } from "@/content/courses";
import { chapterIllustration } from "@/content/courses/illustrations";
import { StudyHeading } from "@/features/course/study-heading";
import { LessonContent } from "@/features/course/lesson-content";
import { ListenButton } from "@/features/course/listen-button";
import { Highlighter } from "@/features/course/highlighter";
import { LessonFinish } from "@/features/course/lesson-finish";

type Props = PageProps<"/[locale]/belajar/[course]/[lesson]">;

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course: course.id, lesson: lesson.id })),
  );
}

async function find(params: Props["params"]) {
  const ids = await params;
  const course = findCourse(ids.course);
  const index = course?.lessons.findIndex((lesson) => lesson.id === ids.lesson) ?? -1;
  if (!course || index < 0) notFound();
  return { course, lesson: course.lessons[index], next: course.lessons[index + 1] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course, lesson } = await find(params);
  const locale = await getLocale();
  return { title: `${lesson.title[locale]} · ${course.title[locale]}` };
}

export default async function LessonPage({ params }: Props) {
  const { course, lesson, next } = await find(params);
  const locale = await getLocale();
  const t = await getTranslations("Course");

  return (
    <>
      <StudyHeading
        title={lesson.title[locale]}
        image={lesson.article ? undefined : chapterIllustration(course.id, lesson.id)}
      >
        <ListenButton key={lesson.id} />
      </StudyHeading>
      <Highlighter key={`${course.id}/${lesson.id}`} course={course.id} lesson={lesson.id}>
        <LessonContent course={course} lesson={lesson.id} />
      </Highlighter>
      <LessonFinish
        key={lesson.id}
        course={course.id}
        lesson={lesson.id}
        lessons={course.lessons.map(({ id }) => id)}
        href={next ? `/belajar/${course.id}/${next.id}` : "/belajar"}
        label={next ? `${t("next")} · ${next.title[locale]}` : t("back")}
      />
    </>
  );
}
