import { getLocale, getTranslations } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { Button } from "@/components/ui/button";
import type gameMessages from "@/features/game/messages/id.json";
import type homeMessages from "@/features/home/messages/id.json";
import { PromptJourney } from "@/features/home/prompt-journey";
import { QuickGuess } from "@/features/home/quick-guess";
import { Link } from "@/i18n/navigation";

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations("Home");
  const home: typeof homeMessages = (await import(`@/features/home/messages/${locale}.json`)).default;
  const game: typeof gameMessages = (await import(`@/features/game/messages/${locale}.json`)).default;

  return (
    <>
      <section className="max-w-2xl pb-12 md:pt-6">
        <h1 className="text-display font-bold tracking-tight">{t("title")}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{t("intro")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/belajar">{t("learn")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/kalkulator">{t("calculate")}</Link>
          </Button>
        </div>
      </section>

      <PromptJourney texts={home} />

      <section className="mx-auto mt-16 max-w-2xl">
        <h2 className="text-title font-bold">
          {home.guess}: {game.energyQuestion}
        </h2>
        <div className="mt-5">
          <PageMessages messages={{ Game: game }}>
            <QuickGuess />
          </PageMessages>
        </div>
        <Button asChild variant="outline" className="mt-5">
          <Link href="/game">{home.more}</Link>
        </Button>
      </section>
    </>
  );
}
