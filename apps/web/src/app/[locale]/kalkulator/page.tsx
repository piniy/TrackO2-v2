import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { Button } from "@/components/ui/button";
import { defaultScenario, scenarioFrom } from "@/lib/science/calculator";
import { Calculator } from "@/features/calculator/calculator";
import type messages from "@/features/calculator/messages/id.json";
import { Link } from "@/i18n/navigation";

async function texts(): Promise<typeof messages> {
  return (await import(`@/features/calculator/messages/${await getLocale()}.json`)).default;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: "CarbsCulator", description: (await texts()).intro };
}

export default async function CalculatorPage({ searchParams }: PageProps<"/[locale]/kalkulator">) {
  const initial = scenarioFrom(await searchParams) ?? defaultScenario;
  const t = await texts();

  return (
    <PageMessages messages={{ Calculator: t }}>
      <Calculator key={JSON.stringify(initial)} initial={initial} />
      <section className="mt-8 flex flex-wrap items-center justify-between gap-5 lg:flex-nowrap">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold">{t.limitsTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.limits}</p>
        </div>
        <Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal">
          <Link href="/profil#pemakaian">{t.usage}</Link>
        </Button>
        <Button asChild className="h-auto min-h-12 whitespace-normal">
          <Link href="/belajar/lab">{t.lab} <ArrowRight aria-hidden /></Link>
        </Button>
      </section>
    </PageMessages>
  );
}
