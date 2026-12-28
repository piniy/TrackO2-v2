import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import type { ReactNode } from "react";

/** Adds texts that only this part of the site needs, so other pages do not load them. */
export async function PageMessages({ messages, children }: { messages: object; children: ReactNode }) {
  return (
    <NextIntlClientProvider messages={{ ...(await getMessages()), ...messages }}>{children}</NextIntlClientProvider>
  );
}
