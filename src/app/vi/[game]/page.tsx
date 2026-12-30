import { gameOf, gameParams } from "@/games/games.ts";
import { GamePage } from "@/game-page/game-page.tsx";
import type { Metadata } from "next";
import { gameMetadata } from "@/site/metadata.ts";

interface Props {
  readonly params: Promise<{ readonly game: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = gameParams;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { game } = await props.params;
  return gameMetadata(gameOf(game), "vi");
}

export default async function Page(props: Props) {
  const { game } = await props.params;
  return <GamePage game={gameOf(game)} locale="vi" />;
}
