import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PageMessages } from "@/components/layout/page-messages";
import { BoardGame } from "@/features/game/board/board-game";
import type messages from "@/features/game/messages/id.json";

async function texts(): Promise<typeof messages> {
  return (await import(`@/features/game/messages/${await getLocale()}.json`)).default;
}

export async function generateMetadata(): Promise<Metadata> {
  const { board } = await texts();
  return { title: board.title, description: board.text };
}

export default async function BoardPage() {
  return (
    <PageMessages messages={{ Game: await texts() }}>
      <BoardGame />
    </PageMessages>
  );
}
