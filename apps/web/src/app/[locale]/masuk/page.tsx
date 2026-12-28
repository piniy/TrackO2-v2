import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AccountForm } from "@/features/account/account-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages");
  return { title: t("masuk"), robots: { index: false } };
}

export default function SignInPage() {
  return <AccountForm />;
}
