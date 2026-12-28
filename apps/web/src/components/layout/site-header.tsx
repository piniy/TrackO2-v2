import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { SignInLink } from "@/features/account/sign-in-link";
import { MyAvatar } from "@/features/profile/avatar";
import { Link } from "@/i18n/navigation";
import { LanguageMenu } from "./language-menu";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export async function SiteHeader() {
  const t = await getTranslations("Nav");

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="page flex min-h-18 items-center gap-2">
        <Logo />
        <NavLinks className="mx-auto hidden lg:flex" />
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LanguageMenu />
          <Button asChild variant="ghost" size="icon" className="hidden lg:inline-flex">
            <Link href="/profil" aria-label={t("profile")} title={t("profile")}>
              <MyAvatar className="size-8" />
            </Link>
          </Button>
          <SignInLink className="hidden lg:inline-flex">{t("signIn")}</SignInLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
