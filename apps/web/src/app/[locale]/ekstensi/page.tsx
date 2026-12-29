import { Download } from "lucide-react";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { Button } from "@/components/ui/button";
import { download } from "@/features/extension/demo";
import { DemoPlayer } from "@/features/extension/demo-player";
import type messages from "@/features/extension/messages/id.json";
import type usage from "@/features/usage/messages/id.json";
import { Link } from "@/i18n/navigation";

async function texts(): Promise<typeof messages> {
  return (await import(`@/features/extension/messages/${await getLocale()}.json`)).default;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await texts();
  return { title: t.title, description: t.intro };
}

export default async function ExtensionPage() {
  const t = await texts();
  const usageTexts: typeof usage = (await import(`@/features/usage/messages/${await getLocale()}.json`)).default;

  return (
    <PageMessages messages={{ Extension: t, Usage: usageTexts }}>
      <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <h1 className="text-display font-bold tracking-tight">{t.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{t.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="text-base">
              <a href={download} download>
                <Download aria-hidden /> {t.download}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base">
              <Link href="/profil#pemakaian">{t.dashboard}</Link>
            </Button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{t.version}</p>
        </div>
        <section aria-label={t.demo} className="glass-scene min-w-0 rounded-3xl p-3 sm:p-6">
          <DemoPlayer />
        </section>
      </div>

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <section>
          <h2 className="text-heading font-bold">{t.install}</h2>
          <ol className="mt-6">
            {Object.values(t.installSteps).map((step, index) => (
              <li key={step} className="relative flex gap-4 pb-6 last:pb-0 not-last:before:absolute not-last:before:top-10 not-last:before:bottom-0 not-last:before:left-5 not-last:before:w-px not-last:before:bg-border">
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground tabular-nums">
                  {index + 1}
                </span>
                <span className="pt-2">{step}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-3xl bg-muted p-6 sm:p-7">
          <h2 className="text-title font-bold">{t.limits}</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5">
            {Object.values(t.limitList).map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted-foreground">
            <a className="underline" href="https://github.com/Adr1enR1chard/ecologits-extension" target="_blank" rel="noreferrer">
              {t.credit}
            </a>
          </p>
        </section>
      </div>
    </PageMessages>
  );
}
