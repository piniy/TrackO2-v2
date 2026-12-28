import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import type { ReactNode } from "react";
import { coreLesson, type CoreLesson } from "./core-path";
import { RememberPosition } from "./remember-position";

export async function coreLessonMetadata(id: CoreLesson): Promise<Metadata> {
  return { title: coreLesson(id).title[await getLocale()] };
}

export async function CoreLessonPage({ id, children }: { id: CoreLesson; children: ReactNode }) {
  const { default: lessons } = await import(`./messages/${await getLocale()}.json`);
  return (
    <NextIntlClientProvider messages={{ ...(await getMessages()), Lessons: lessons }}>
      <RememberPosition lesson={id} />
      {children}
    </NextIntlClientProvider>
  );
}
