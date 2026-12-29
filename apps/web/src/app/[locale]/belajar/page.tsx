import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { courses, findCourse, parts } from "@/content/courses";
import { courseIllustration } from "@/content/courses/illustrations";
import { ContinueCard, CourseCard } from "@/features/course/learn-progress";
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

  return (
    <div className="learn-page">
      <h1 className="text-display font-bold tracking-tight text-primary">{pages("belajar")}</h1>
      <ContinueCard
        courses={courses.map(({ id, title, lessons }) => ({
          id,
          title: title[locale],
          image: courseIllustration(id),
          lessons: lessons.map((lesson) => ({ id: lesson.id, title: lesson.title[locale] })),
        }))}
      />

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
                  <CourseCard
                    key={id}
                    id={id}
                    title={course.title[locale]}
                    summary={course.summary[locale]}
                    image={courseIllustration(id)}
                    lessons={course.lessons.map((lesson) => ({ id: lesson.id, title: lesson.title[locale] }))}
                  />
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
