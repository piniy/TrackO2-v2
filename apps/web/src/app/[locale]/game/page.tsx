import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { badgesFor } from "@/content/badges";
import { GameMenu } from "@/features/game/game-menu";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("game") };
}

export default async function GamePage() {
  const locale = await getLocale();
  const t = await getTranslations("Pages");
  const { default: messages } = await import(`@/features/game/messages/${locale}.json`);
  const badges = badgesFor(locale).filter(({ kind }) => kind === "game");

  return (
    <PageMessages messages={{ Game: messages }}>
      <h1 className="mb-6 text-display font-bold tracking-tight">{t("game")}</h1>
      <GameMenu badges={Object.fromEntries(badges.map(({ id, name }) => [id, name]))} />
    </PageMessages>
  );
}
