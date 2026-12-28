import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { GameHub } from "@/features/game/game-hub";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("game") };
}

export default async function GamePage() {
  const { default: messages } = await import(`@/features/game/messages/${await getLocale()}.json`);
  const t = await getTranslations("Pages");

  return (
    <PageMessages messages={{ Game: messages }}>
      <GameHub title={t("game")} />
    </PageMessages>
  );
}
