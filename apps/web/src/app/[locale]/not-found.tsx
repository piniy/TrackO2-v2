import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <>
      <h1 className="text-heading font-bold tracking-tight">{t("title")}</h1>
      <Button asChild className="mt-6">
        <Link href="/">{t("home")}</Link>
      </Button>
    </>
  );
}
