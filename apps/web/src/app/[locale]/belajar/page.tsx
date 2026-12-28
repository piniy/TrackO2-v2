import { ArrowRight, ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { findCourse, parts } from "@/content/courses";
import { courseIllustration } from "@/content/courses/illustrations";
import { CourseLink } from "@/features/course/course-link";
import { CoreEntry } from "@/features/lesson/core-entry";
import { Link } from "@/i18n/navigation";
import "./learn.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("belajar") };
}

export default async function LearnPage() {
  const locale = await getLocale();
  const pages = await getTranslations("Pages");
  const core = await getTranslations("Core");
  const lab = await getTranslations("Lab");
  const first = findCourse(parts[0].courses[0])!;

  return (
    <div className="learn-page">
      <CoreEntry title={pages("belajar")} start={`/belajar/${first.id}/${first.lessons[0].id}`} />

      <ol className="learn-parts">
        {parts.map((part, index) => (
          <li key={part.title.en}>
            <span className="learn-number" aria-hidden>
              {index + 1}
            </span>
            <div className="min-w-0">
              <h2 className="text-title font-bold tracking-tight text-primary">{part.title[locale]}</h2>
              <p className="mt-1 text-pretty">{part.question[locale]}</p>
              {part.courses.map((id) => {
                const course = findCourse(id)!;
                return (
                  <article key={id} className="learn-row">
                    <Image src={courseIllustration(id)} width={96} height={96} alt="" />
                    <div className="min-w-0">
                      <h3 className="text-lg leading-snug font-bold text-primary">{course.title[locale]}</h3>
                      <p className="mt-1 text-pretty">{course.summary[locale]}</p>
                    </div>
                    <CourseLink
                      course={id}
                      title={course.title[locale]}
                      lessons={course.lessons.map((lesson) => lesson.id)}
                    />
                    <details className="col-span-full">
                      <summary>
                        {core("lessons", { count: course.lessons.length })} <ChevronDown aria-hidden className="size-4" />
                      </summary>
                      <ol className="mt-1 grid sm:grid-cols-2">
                        {course.lessons.map((lesson, number) => (
                          <li key={lesson.id}>
                            <Link href={`/belajar/${id}/${lesson.id}`}>
                              <span className="w-5 shrink-0 text-muted-foreground tabular-nums">{number + 1}</span>
                              {lesson.title[locale]}
                            </Link>
                          </li>
                        ))}
                      </ol>
                    </details>
                  </article>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <section className="learn-lab">
        <div>
          <h2 className="text-heading font-bold tracking-tight">{lab("title")}</h2>
          <p className="mt-2 max-w-sm text-pretty">{lab("intro")}</p>
          <Button asChild className="mt-5">
            <Link href="/belajar/lab">
              {core("lab")} <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <div className="learn-globe" aria-hidden>
          <Image src="/images/home/earth.webp" width={200} height={200} alt="" />
          <Image src="/images/home/water-drop-3d.webp" width={80} height={80} alt="" />
          <Image src="/images/journey/electricity.webp" width={80} height={80} alt="" />
          <Image src="/images/home/search.webp" width={120} height={120} alt="" />
        </div>
      </section>
    </div>
  );
}
