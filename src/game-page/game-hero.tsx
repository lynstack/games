import type { Game } from "@/games/game.ts";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import Image from "next/image";
import { PlayIcon } from "@/icons/icons.tsx";
import type { Locale } from "@/site/locale.ts";
import { TrailerLink } from "@/game-page/trailer-link.tsx";
import { WORDS } from "@/site/words.ts";
import { addressOf } from "@/site/site.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { openStores } from "@/games/stores.ts";

/** The first words of a game's page, over its scene: its name, what it asks of you, and where to go from here. */
export function GameHero(props: {
  readonly game: Game;
  readonly locale: Locale;
}) {
  const { game, locale } = props;
  const words = WORDS[locale];
  const said = game.words[locale];
  const stores = openStores(game.stores);
  return (
    <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 pt-48 pb-12 sm:px-8 sm:pt-76 lg:min-h-[min(42rem,85svh)] lg:justify-center lg:pt-8 lg:pb-24">
      <Image
        alt=""
        className="size-16 rounded-2xl sm:size-20"
        height={80}
        src={addressOf(game.icon)}
        width={80}
      />
      <h1 className="font-game font-bold text-balance">
        <span
          className="block text-5xl tracking-wider uppercase sm:text-6xl lg:text-7xl"
          translate="no"
        >
          {game.name}
        </span>
        <span className="mt-3 block text-2xl text-primary sm:text-3xl">
          {said.tagline}
        </span>
      </h1>
      <p className="max-w-lg text-lg text-pretty">{said.lead}</p>
      {stores.length === 0 ? (
        <p className="text-muted-foreground">{said.status}</p>
      ) : (
        <div>
          <p className="text-muted-foreground" id="stores">
            {words.availableOn}
          </p>
          <ul
            aria-labelledby="stores"
            className="mt-3 inline-grid gap-3 min-[22rem]:grid-cols-2"
          >
            {stores.map(({ address, mark: Mark, name }) => (
              <li key={name}>
                <a
                  className="flex h-13 items-center gap-2.5 rounded-xl bg-foreground px-3.5 sm:gap-3 sm:ps-4 sm:pe-6 font-semibold text-background outline-ring transition-colors hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2"
                  href={address}
                  translate="no"
                >
                  <Mark className="size-6 shrink-0" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-1 flex flex-wrap gap-3 max-sm:w-full max-sm:*:grow">
        <TrailerLink variant={stores.length === 0 ? "primary" : "outline"}>
          <PlayIcon className="shrink-0" />
          {words.watchTrailer}
        </TrailerLink>
        <a
          className={buttonRecipe({ size: "lg", variant: "outline" })}
          href="#support"
        >
          <HelpIcon className="shrink-0" />
          {words.support}
        </a>
      </div>
    </div>
  );
}
