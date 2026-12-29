import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { BlokGame } from "@/features/game/blok/blok-game";
import type messages from "@/features/game/messages/id.json";

async function texts(): Promise<typeof messages> {
  return (await import(`@/features/game/messages/${await getLocale()}.json`)).default;
}

export async function generateMetadata(): Promise<Metadata> {
  const { blok } = await texts();
  return { title: blok.title, description: blok.text };
}

export default async function BlokPage() {
  return (
    <PageMessages messages={{ Game: await texts() }}>
      <BlokGame />
    </PageMessages>
  );
}
