"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SignInLink } from "@/features/account/sign-in-link";
import { MyAvatar } from "@/features/profile/avatar";
import { Link } from "@/i18n/navigation";
import { NavLinks } from "./nav-links";

export function MobileMenu() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" size="icon" aria-label={t("menu")} className="lg:hidden">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent showCloseButton={false} aria-describedby={undefined} className="p-4">
        <div className="flex items-center justify-between">
          <SheetTitle className="px-3">{t("menu")}</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label={t("close")}>
              <XIcon />
            </Button>
          </SheetClose>
        </div>
        <NavLinks className="flex-col" onNavigate={close} />
        <Button asChild variant="secondary">
          <Link href="/profil" onClick={close}>
            <MyAvatar className="size-7" /> {t("profile")}
          </Link>
        </Button>
        <SignInLink onClick={close}>{t("signIn")}</SignInLink>
      </SheetContent>
    </Sheet>
  );
}
