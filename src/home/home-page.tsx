import { gamePath, homePath, policyPath } from "@/site/locale.ts";
import { ChevronRightIcon } from "@lynstack/gom-react/icons/chevron-right";
import { GAMES } from "@/games/games.ts";
import type { Game } from "@/games/game.ts";
import { GameScene } from "@/games/game-scene.tsx";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import Link from "next/link";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import type { Locale } from "@/site/locale.ts";
import { SiteFooter } from "@/chrome/site-footer.tsx";
import { SiteHeader } from "@/chrome/site-header.tsx";
import { WORDS } from "@/site/words.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { openStores } from "@/games/stores.ts";

export function HomePage(props: { readonly locale: Locale }) {
  const { locale } = props;
  const words = WORDS[locale];
  return (
    <>
      <SiteHeader ground="site" locale={locale} pathOf={homePath} />
      <main className="mx-auto max-w-6xl px-5 pt-8 pb-20 sm:px-8" id="content">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {words.homeTitle}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
          {words.homeLead}
        </p>
        <ul className="mt-10 grid gap-8">
          {GAMES.map((game) => (
            <li key={game.slug}>
              <GameCard game={game} locale={locale} />
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

/** A game among the others: its scene, what it is, and its pages. */
function GameCard(props: { readonly game: Game; readonly locale: Locale }) {
  const { game, locale } = props;
  const words = WORDS[locale];
  const said = game.words[locale];
  const stores = openStores(game.stores);
  return (
    <article
      className={`${game.world} relative isolate overflow-hidden rounded-3xl bg-background text-foreground`}
    >
      <GameScene game={game} locale={locale} />
      <div className="relative flex flex-col items-start gap-4 px-6 pt-72 pb-8 sm:px-10 sm:pt-100 sm:pb-10 lg:min-h-130 lg:max-w-xl lg:justify-center lg:pt-10">
        <h2
          className="font-game text-4xl font-bold tracking-wider uppercase sm:text-5xl"
          translate="no"
        >
          {game.name}
        </h2>
        <p className="max-w-md text-lg text-pretty">{said.summary}</p>
        <p className="text-muted-foreground">
          {stores.length === 0
            ? said.status
            : `${words.availableOn} ${stores.map(({ name }) => name).join(", ")}`}
        </p>
        <Link
          className={buttonRecipe({
            className: "mt-2",
            size: "lg",
            variant: "primary",
          })}
          href={gamePath(game.slug, locale)}
        >
          {words.aboutGame(game.name)}
          <ChevronRightIcon className="shrink-0" />
        </Link>
        <div className="-ms-4 flex flex-wrap">
          <Link
            className={buttonRecipe({ variant: "ghost" })}
            href={`${gamePath(game.slug, locale)}#support`}
          >
            <HelpIcon className="shrink-0" />
            {words.support}
          </Link>
          <Link
            className={buttonRecipe({ variant: "ghost" })}
            href={policyPath(game.slug, locale)}
          >
            <LockIcon className="shrink-0" />
            {words.privacy}
          </Link>
        </div>
      </div>
    </article>
  );
}
