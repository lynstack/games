import { gamePath, policyPath } from "@/site/locale.ts";
import { GAMES } from "@/games/games.ts";
import Link from "next/link";
import type { Locale } from "@/site/locale.ts";
import { MailLink } from "@/chrome/mail-link.tsx";
import { QUIET_LINK } from "@/chrome/text-link.ts";
import { WORDS } from "@/site/words.ts";

/** The foot of every page: each game with its support and its policy, and how to reach us. */
export function SiteFooter(props: { readonly locale: Locale }) {
  const { locale } = props;
  const words = WORDS[locale];
  return (
    <footer className="border-t border-border text-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:justify-between">
        <div className="space-y-2">
          <p className="font-semibold">{words.siteName}</p>
          <p>
            <MailLink />
          </p>
          <p className="text-muted-foreground">{words.copyright}</p>
        </div>
        <nav
          aria-label={words.games}
          className="flex flex-wrap gap-x-16 gap-y-8"
        >
          {GAMES.map((game) => (
            <ul className="space-y-2" key={game.slug}>
              <li>
                <Link
                  className={QUIET_LINK}
                  href={gamePath(game.slug, locale)}
                  translate="no"
                >
                  {game.name}
                </Link>
              </li>
              <li>
                <Link
                  className={QUIET_LINK}
                  href={`${gamePath(game.slug, locale)}#support`}
                >
                  {words.support}
                </Link>
              </li>
              <li>
                <Link
                  className={QUIET_LINK}
                  href={policyPath(game.slug, locale)}
                >
                  {words.privacy}
                </Link>
              </li>
            </ul>
          ))}
        </nav>
      </div>
    </footer>
  );
}
