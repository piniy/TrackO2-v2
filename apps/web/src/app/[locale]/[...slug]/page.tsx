import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { legacyPages } from "@/lib/legacy-redirects";

// Stands in for pages that are still being moved from the Vite site. A real
// route folder takes priority over this one. Delete it once none are left.
const pending = new Set<string>(Object.values(legacyPages).filter((path) => path === "/masuk" || path === "/akun"));

type Section = "masuk" | "akun";

export function generateStaticParams() {
  return [...pending].map((path) => ({ slug: path.slice(1).split("/") }));
}

async function sectionOf(params: PageProps<"/[locale]/[...slug]">["params"]) {
  const { slug } = await params;
  if (!pending.has(`/${slug.join("/")}`)) notFound();
  return slug[0] as Section;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[...slug]">): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t(await sectionOf(params)), robots: { index: false } };
}

export default async function PendingPage({ params }: PageProps<"/[locale]/[...slug]">) {
  const section = await sectionOf(params);
  const pages = await getTranslations("Pages");
  const t = await getTranslations("Pending");

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{pages(section)}</h1>
      <p className="mt-4 text-muted-foreground">{t("body")}</p>
    </>
  );
}
