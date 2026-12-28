import { getLocale, getTranslations } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { Button } from "@/components/ui/button";
import type gameMessages from "@/features/game/messages/id.json";
import type homeMessages from "@/features/home/messages/id.json";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { courses } from "@/content/courses";
import { CourseShowcase } from "@/features/home/course-showcase";
import { Earth } from "@/features/home/earth";
import { CalculatorEntry } from "@/features/calculator/entry";
import { HomeHero } from "@/features/home/home-hero";
import { TeamStory } from "@/features/home/team-story";
import { PromptJourney } from "@/features/home/prompt-journey";
import { QuickGuess } from "@/features/home/quick-guess";
import { Link } from "@/i18n/navigation";

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations("Home");
  const home: typeof homeMessages = (await import(`@/features/home/messages/${locale}.json`)).default;
  const game: typeof gameMessages = (await import(`@/features/game/messages/${locale}.json`)).default;

  const calculator = (await import(`@/features/calculator/messages/${locale}.json`)).default;

  return (
    <div className="home-page">
      <HomeHero title={t("title")} intro={t("intro")} calculate={t("calculate")} shortCalculate={t("shortCalculate")} learn={t("learn")} />
      <PromptJourney texts={home} />
      <div className="home-game bg-secondary py-16 md:py-24">
        <section className="page max-w-3xl">
          <h2 className="text-heading font-bold tracking-tight">
            {game.energyQuestion}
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
      </div>
      <section id="carbsculator" className="page calculator-entry">
        <div>
          <h2 className="text-display font-bold tracking-tight">CarbsCulator</h2>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">{calculator.intro}</p>
          <div className="calculator-orbit" aria-hidden>
            <Image src="/images/home/calculator.webp" alt="" width={320} height={320} className="calculator-art" />
            <Image src="/images/journey/electricity.webp" alt="" width={80} height={80} className="orbit-energy" />
            <Image src="/images/journey/cloud.webp" alt="" width={120} height={96} className="orbit-cloud" />
          </div>
        </div>
        <PageMessages messages={{ Calculator: calculator }}>
          <CalculatorEntry />
        </PageMessages>
      </section>
      <CourseShowcase
        copy={{ explore: home.explore, next: home.next, prev: home.prev, all: home.all }}
        slides={courses.map((course) => ({
          id: course.id,
          title: course.title[locale],
          href: `/belajar/${course.id}`,
        }))}
      />
      <TeamStory />
      <section className="home-close">
        <div className="page">
          <div>
            <h2 className="text-display font-bold tracking-tight text-night-foreground">{home.closing}</h2>
            <Button asChild size="lg" className="mt-7 bg-highlight text-primary hover:bg-highlight/90">
              <Link href="/belajar">{t("learn")} <ArrowRight aria-hidden /></Link>
            </Button>
          </div>
          <Earth />
        </div>
      </section>
    </div>
  );
}
