import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { badgesFor } from "@/content/badges";
import { ExtensionLink } from "@/features/account/extension-link";
import { BadgeAward } from "@/features/badges/badge-award";
import { routing } from "@/i18n/routing";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });

export const viewport: Viewport = { themeColor: "#fffdf8" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return {
    title: { default: "TraCkO₂", template: "%s · TraCkO₂" },
    description: t("description"),
  };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const t = await getTranslations("Nav");

  return (
    <html lang={locale} className={`${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t("skip")}
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="page flex-1 py-12 outline-none">
            {children}
          </main>
          <SiteFooter />
          <ExtensionLink />
          <BadgeAward badges={badgesFor(locale)} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
