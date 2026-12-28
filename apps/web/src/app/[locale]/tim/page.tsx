import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { TeamStory } from "@/features/home/team-story";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Team");
  return { title: t("title"), description: t("why") };
}

export default async function TeamPage() {
  const t = await getTranslations("Team");

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-3 mb-8 max-w-2xl text-lg text-muted-foreground">{t("why")}</p>
      <TeamStory />
      <h2 className="mt-12 text-title font-bold">{t("video")}</h2>
      <video
        id="video"
        controls
        playsInline
        preload="none"
        poster="/images/team/video-poster.webp"
        aria-label={t("video")}
        className="mt-4 aspect-video w-full max-w-3xl rounded-xl bg-night"
      >
        <source src="/videos/tracko2.mp4" type="video/mp4" />
      </video>
    </>
  );
}
