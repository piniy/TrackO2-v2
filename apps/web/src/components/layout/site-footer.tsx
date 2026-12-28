import { ExternalLinkIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";
import { navItems } from "./nav-items";

const school = "SMA Negeri 2 Semarang";
const address = encodeURIComponent(`${school}, Jl. Sendangguwo Baru No. 1, Gemah, Pedurungan, Semarang`);
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${address}`;
const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-night-muted hover:text-night-foreground hover:underline";

export async function SiteFooter() {
  const locale = await getLocale();
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  return (
    <footer className="bg-night text-sm text-night-foreground">
      <div className="page grid gap-6 py-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="min-w-0">
          <div className="-ml-3 w-fit [&_img]:brightness-175">
            <Logo />
          </div>
          <p className="mt-2 text-night-muted">{t("about")}</p>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {school}
            <ExternalLinkIcon className="size-4" aria-hidden />
            <span className="sr-only">
              {t("map")} {t("newTab")}
            </span>
          </a>
          <nav aria-label={t("explore")} className="mt-3 flex flex-wrap gap-x-5">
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
        <iframe
          title={`Google Maps · ${school}`}
          className="h-52 w-full rounded-xl border-0 bg-primary sm:h-60"
          src={`https://maps.google.com/maps?q=${address}&z=15&hl=${locale}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      </div>
      <div className="page text-night-muted">
        <p className="pb-6 text-center">TraCkO₂ © 2026</p>
      </div>
    </footer>
  );
}
