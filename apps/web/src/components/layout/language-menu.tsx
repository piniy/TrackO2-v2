"use client";

import { CheckIcon, ChevronDownIcon, GlobeIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const languages = {
  id: { short: "ID", name: "Bahasa Indonesia" },
  en: { short: "EN", name: "English" },
  "zh-CN": { short: "中文", name: "简体中文" },
};

export function LanguageMenu() {
  const t = useTranslations("Nav");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" aria-label={`${t("language")}: ${languages[current].name}`}>
          <GlobeIcon />
          {languages[current].short}
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {routing.locales.map((locale) => (
          <DropdownMenuItem key={locale} asChild className="min-h-11 px-3">
            <Link
              href={pathname}
              locale={locale}
              lang={locale}
              scroll={false}
              aria-current={locale === current ? "true" : undefined}
            >
              {languages[locale].name}
              {locale === current && <CheckIcon className="ml-auto" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
