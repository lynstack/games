import type { Game } from "@/games/game.ts";
import { islefire } from "@/games/islefire/islefire.ts";

/** Every game of the site, in the order of the first page. */
export const GAMES: readonly Game[] = [islefire];

/** The parameters of the pages that each game has. */
export function gameParams(): { game: string }[] {
  return GAMES.map(({ slug }) => ({ game: slug }));
}

/** The game that an address names. The build asks only for those of `gameParams`. */
export function gameOf(slug: string): Game {
  const found = GAMES.find((game) => game.slug === slug);
  if (found === undefined) {
    throw new Error(`No game has the address ${slug}.`);
  }
  return found;
}
