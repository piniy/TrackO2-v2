import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { LabPage } from "@/features/lab/lab-page";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Lab");
  return { title: t("title"), description: t("intro") };
}

export default async function Page() {
  const t = await getTranslations("Lab");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-heading font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-3 mb-8 text-muted-foreground">{t("intro")}</p>
      <Suspense>
        <LabPage />
      </Suspense>
      <h2 className="mt-10 text-lg font-semibold">{t("limitsTitle")}</h2>
      <p className="mt-2 text-muted-foreground">{t("limits")}</p>
    </div>
  );
}
