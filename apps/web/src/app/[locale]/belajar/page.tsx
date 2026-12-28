import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { courses } from "@/content/courses";
import { Button } from "@/components/ui/button";
import { CourseLink } from "@/features/course/course-link";
import { CoreEntry } from "@/features/lesson/core-entry";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("belajar") };
}

export default async function LearnPage() {
  const locale = await getLocale();
  const pages = await getTranslations("Pages");
  const t = await getTranslations("Course");
  const core = await getTranslations("Core");
  const lab = await getTranslations("Lab");

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{pages("belajar")}</h1>
      <CoreEntry />

      <section className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-bold">{lab("title")}</h2>
          <p className="mt-1 text-muted-foreground">{lab("intro")}</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/belajar/lab">{core("lab")}</Link>
        </Button>
      </section>

      <h2 className="mt-12 text-xl font-bold">{core("more")}</h2>
      <ol className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li key={course.id} className="flex flex-col items-start rounded-xl border bg-card p-5">
            <h3 className="text-lg font-bold">{course.title[locale]}</h3>
            <p className="mt-2 mb-5 text-sm text-muted-foreground">{course.summary[locale]}</p>
            <div className="mt-auto">
              {course.ready ? (
                <CourseLink
                  course={course.id}
                  title={course.title[locale]}
                  lessons={course.lessons.map((lesson) => lesson.id)}
                />
              ) : (
                <p className="text-sm text-muted-foreground">{t("pending")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
