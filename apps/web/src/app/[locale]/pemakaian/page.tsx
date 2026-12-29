import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

/** The tracker moved to the profile. Old links keep working. */
export default async function UsagePage() {
  redirect({ href: "/profil#pemakaian", locale: await getLocale() });
}
