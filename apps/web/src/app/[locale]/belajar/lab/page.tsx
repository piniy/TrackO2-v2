import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { StudyHeading } from "@/features/course/study-heading";
import { LabPage } from "@/features/lab/lab-page";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Lab");
  return { title: t("title"), description: t("intro") };
}

export default async function Page() {
  const t = await getTranslations("Lab");

  return (
    <div className="study-lab mx-auto -mt-6 max-w-3xl" data-topic="lab">
      <StudyHeading title={t("title")} image="/images/home/earth.webp">
        {t("intro")}
      </StudyHeading>
      <Suspense>
        <LabPage />
      </Suspense>
      <h2 className="mt-10 text-lg font-semibold">{t("limitsTitle")}</h2>
      <p className="mt-2 text-muted-foreground">{t("limits")}</p>
    </div>
  );
}
