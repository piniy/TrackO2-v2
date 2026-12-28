import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { badgesFor } from "@/content/badges";
import { courses } from "@/content/courses";
import { BadgeProfile } from "@/features/badges/badge-profile";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("profil"), robots: { index: false } };
}

export default async function ProfilePage() {
  const locale = await getLocale();
  const t = await getTranslations("Pages");

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{t("profil")}</h1>
      <BadgeProfile
        badges={badgesFor(locale)}
        courses={courses.map(({ id, title, lessons }) => ({
          id,
          title: title[locale],
          lessons: lessons.map((lesson) => lesson.id),
        }))}
      />
    </>
  );
}
