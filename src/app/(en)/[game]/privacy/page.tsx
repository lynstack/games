import { gameOf, gameParams } from "@/games/games.ts";
import type { Metadata } from "next";
import { PolicyPage } from "@/policy-page/policy-page.tsx";
import { policyMetadata } from "@/site/metadata.ts";

interface Props {
  readonly params: Promise<{ readonly game: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = gameParams;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { game } = await props.params;
  return policyMetadata(gameOf(game), "en");
}

export default async function Page(props: Props) {
  const { game } = await props.params;
  return <PolicyPage game={gameOf(game)} locale="en" />;
}
