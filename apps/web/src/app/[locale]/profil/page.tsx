import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { badgesFor } from "@/content/badges";
import { courses } from "@/content/courses";
import { NoteList } from "@/features/course/note-list";
import { BadgeProfile } from "@/features/badges/badge-profile";
import { UsageDashboard } from "@/features/usage/dashboard";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("profil"), robots: { index: false } };
}

export default async function ProfilePage() {
  const locale = await getLocale();
  const { default: usage } = await import(`@/features/usage/messages/${locale}.json`);

  return (
    <>
      <BadgeProfile
        badges={badgesFor(locale)}
        courses={courses.map(({ id, title, lessons }) => ({
          id,
          title: title[locale],
          lessons: lessons.map((lesson) => lesson.id),
        }))}
      >
        <PageMessages messages={{ Usage: usage }}>
          <UsageDashboard />
        </PageMessages>
      </BadgeProfile>
      <NoteList
        lessons={Object.fromEntries(
          courses.flatMap((course) =>
            course.lessons.map((lesson) => [
              `${course.id}/${lesson.id}`,
              `${course.title[locale]} · ${lesson.title[locale]}`,
            ]),
          ),
        )}
      />
    </>
  );
}
