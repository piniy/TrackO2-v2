import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { team } from "@/content/team";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Team");
  return { title: t("title"), description: t("why") };
}

export default async function TeamPage() {
  const t = await getTranslations("Team");

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{t("why")}</p>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {team.map(({ name, photo, role }, index) => (
          <li key={photo} className="overflow-hidden rounded-xl border bg-card">
            <Image
              src={`/images/team/${photo}.webp`}
              alt=""
              width={640}
              height={800}
              loading={index < 3 ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 24rem, 50vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold">{name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t(role)}</p>
            </div>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-title font-bold">{t("video")}</h2>
      <video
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
