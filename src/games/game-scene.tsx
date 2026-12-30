import type { Game } from "@/games/game.ts";
import Image from "next/image";
import type { Locale } from "@/site/locale.ts";

/**
 * The scene of a game, behind the words of the box it stands in, which
 * is `relative`. On a phone it takes the top of the box and fades into
 * the game's ground; on a wide screen it fills the box, dark where the
 * words are.
 */
export function GameScene(props: {
  readonly game: Game;
  readonly locale: Locale;
}) {
  const { game, locale } = props;
  return (
    <div className="absolute inset-x-0 top-0 h-88 sm:h-120 lg:h-full">
      <Image
        alt={game.words[locale].sceneAlt}
        className="size-full object-cover object-[92%_50%] lg:object-right"
        preload
        src={game.scene}
      />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/10 via-45% to-background/40 lg:via-transparent lg:via-30%" />
      <div className="absolute inset-0 hidden bg-linear-to-r from-background via-background/75 via-40% to-transparent to-70% lg:block" />
    </div>
  );
}
