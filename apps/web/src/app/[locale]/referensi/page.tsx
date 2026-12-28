import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { referenceGroups } from "@/content/references";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("referensi") };
}

export default async function ReferencesPage() {
  const locale = await getLocale();
  const pages = await getTranslations("Pages");
  const t = await getTranslations("References");
  const course = await getTranslations("Course");
  const others = locale === "id" ? "dkk." : locale === "en" ? "et al." : "等";

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-heading font-bold tracking-tight">{pages("referensi")}</h1>
      {referenceGroups.map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="mt-10">
          <h2 id={group.id} className="text-title font-bold">
            {group.title[locale]}
          </h2>
          <ul className="mt-4 divide-y rounded-xl border bg-card">
            {group.items.map((item) => (
              <li key={item.url} className="p-5 sm:p-6">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  lang="en"
                  className="text-lg font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {item.title}
                  <span className="sr-only" lang={locale}>
                    {" "}
                    {course("newTab")}
                  </span>
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.author.replace("dkk.", others)} · {item.year}
                </p>
                <p className="mt-3">{item.use[locale]}</p>
                <p className="mt-1 text-muted-foreground">
                  {t("limit")}: {item.limit[locale]}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
