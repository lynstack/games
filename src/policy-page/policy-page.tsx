import { gamePath, policyPath } from "@/site/locale.ts";
import type { Game } from "@/games/game.ts";
import Link from "next/link";
import type { Locale } from "@/site/locale.ts";
import { SiteFooter } from "@/chrome/site-footer.tsx";
import { SiteHeader } from "@/chrome/site-header.tsx";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** The privacy policy of a game. */
export function PolicyPage(props: {
  readonly game: Game;
  readonly locale: Locale;
}) {
  const { game, locale } = props;
  const Policy = game.words[locale].policy;
  return (
    <>
      <SiteHeader
        ground="site"
        locale={locale}
        pathOf={(each) => policyPath(game.slug, each)}
      />
      <main className="mx-auto max-w-2xl px-5 pt-6 pb-20" id="content">
        <Link
          className={buttonRecipe({ className: "-ms-4 mb-4", variant: "link" })}
          href={gamePath(game.slug, locale)}
        >
          <span aria-hidden>←</span> <span translate="no">{game.name}</span>
        </Link>
        <article className="[&_time]:mt-3 [&_time]:block [&_time]:text-sm [&_time]:text-muted-foreground">
          <Policy />
        </article>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
