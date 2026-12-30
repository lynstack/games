import type { Game } from "@/games/game.ts";
import { GameFacts } from "@/game-page/game-facts.tsx";
import { GameFeatures } from "@/game-page/game-features.tsx";
import { GameHero } from "@/game-page/game-hero.tsx";
import { GameScene } from "@/games/game-scene.tsx";
import { GameSupport } from "@/game-page/game-support.tsx";
import type { Locale } from "@/site/locale.ts";
import { SiteFooter } from "@/chrome/site-footer.tsx";
import { SiteHeader } from "@/chrome/site-header.tsx";
import { TrailerPlayer } from "@/game-page/trailer-player.tsx";
import { WORDS } from "@/site/words.ts";
import { addressOf } from "@/site/site.ts";
import { gamePath } from "@/site/locale.ts";

/**
 * What a game is, in the game's own colors, then its support in those of
 * the site. The stores name this page as the game's support page.
 */
export function GamePage(props: {
  readonly game: Game;
  readonly locale: Locale;
}) {
  const { game, locale } = props;
  const { facts, features, trailer } = game.words[locale];
  return (
    <>
      <main id="content">
        <div className={`${game.world} bg-background text-foreground`}>
          <div className="relative isolate">
            {/* On a small screen the scene starts under the header: the
                logo of Lynstack never stands on a picture. */}
            <div className="absolute inset-0 top-19 lg:top-0">
              <GameScene game={game} locale={locale} />
            </div>
            <SiteHeader
              ground="dark"
              locale={locale}
              pathOf={(each) => gamePath(game.slug, each)}
            />
            <GameHero game={game} locale={locale} />
          </div>
          <div className="mx-auto max-w-6xl space-y-16 px-5 pt-6 pb-20 sm:px-8 lg:space-y-24 lg:pb-28">
            <GameFacts facts={facts} />
            <TrailerPlayer
              label={WORDS[locale].watchTrailer}
              length={trailer.length}
              poster={trailer.poster.src}
              src={addressOf(trailer.address)}
            />
            <GameFeatures features={features} />
          </div>
        </div>
        <GameSupport game={game} locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
