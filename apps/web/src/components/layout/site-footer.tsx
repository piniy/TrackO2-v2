import { ExternalLinkIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navItems } from "./nav-items";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=SMA%20Negeri%202%20Semarang%2C%20Jl.%20Sendangguwo%20Baru%20No.%201%2C%20Gemah%2C%20Pedurungan%2C%20Semarang";
const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-night-muted hover:text-night-foreground hover:underline";

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  return (
    <footer className="bg-night text-sm text-night-foreground">
      <div className="page grid gap-8 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-lg font-semibold">TraCkO₂</p>
          <p className="mt-2 text-night-muted">{t("about")}</p>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            SMA Negeri 2 Semarang
            <ExternalLinkIcon className="size-4" aria-hidden />
            <span className="sr-only">
              {t("map")} {t("newTab")}
            </span>
          </a>
        </div>
        <nav aria-label={t("explore")} className="flex flex-wrap gap-x-6">
          {navItems.map(({ href, label }) => (
            <Link key={href} href={href} className={linkClass}>
              {nav(label)}
            </Link>
          ))}
          <Link href="/tim" className={linkClass}>
            {nav("team")}
          </Link>
        </nav>
      </div>
      <div className="page text-night-muted">
        <p className="border-t border-night-muted/20 py-5">© 2026 TraCkO₂</p>
      </div>
    </footer>
  );
}
