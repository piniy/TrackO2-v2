import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { Button } from "@/components/ui/button";
import { Calculator } from "@/features/calculator/calculator";
import type messages from "@/features/calculator/messages/id.json";
import { Link } from "@/i18n/navigation";

async function texts(): Promise<typeof messages> {
  return (await import(`@/features/calculator/messages/${await getLocale()}.json`)).default;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: "CarbsCulator", description: (await texts()).intro };
}

export default async function CalculatorPage() {
  const t = await texts();

  return (
    <PageMessages messages={{ Calculator: t }}>
      <h1 className="text-heading font-bold tracking-tight">CarbsCulator</h1>
      <p className="mt-3 mb-8 text-muted-foreground">{t.intro}</p>
      <Calculator />
      <h2 className="mt-10 text-lg font-semibold">{t.limitsTitle}</h2>
      <p className="mt-2 max-w-3xl text-muted-foreground">{t.limits}</p>
      <Button asChild variant="outline" className="mt-6">
        <Link href="/belajar/lab">{t.lab}</Link>
      </Button>
    </PageMessages>
  );
}
