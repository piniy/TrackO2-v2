import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function GameHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  const t = useTranslations("Game");
  return (
    <div className="mx-auto -mt-6 mb-4 flex max-w-5xl flex-wrap items-center gap-x-2 gap-y-3">
      <Button asChild variant="ghost" size="icon">
        <Link href="/game" aria-label={t("menu.back")} title={t("menu.back")}>
          <ArrowLeft />
        </Link>
      </Button>
      <h1 className="mr-auto text-title font-bold">{title}</h1>
      {children}
    </div>
  );
}
