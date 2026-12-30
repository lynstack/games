import { CONTACT } from "@/site/site.ts";
import type { Game } from "@/games/game.ts";
import Link from "next/link";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import { MailIcon } from "@lynstack/gom-react/icons/mail";
import type { Locale } from "@/site/locale.ts";
import { MailLink } from "@/chrome/mail-link.tsx";
import { WORDS } from "@/site/words.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { policyPath } from "@/site/locale.ts";

/** What players ask about a game, and how to reach us. */
export function GameSupport(props: {
  readonly game: Game;
  readonly locale: Locale;
}) {
  const { game, locale } = props;
  const words = WORDS[locale];
  const said = game.words[locale];
  return (
    <section
      aria-labelledby="support"
      className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-5 py-20 sm:px-8 lg:grid-cols-[2fr_3fr]"
    >
      <div>
        <h2
          className="scroll-mt-10 text-3xl font-semibold tracking-tight"
          id="support"
        >
          {words.support}
        </h2>
        <p className="mt-4 max-w-prose text-pretty text-muted-foreground">
          {said.contact}
        </p>
        <a
          className={buttonRecipe({
            className: "mt-6",
            size: "lg",
            variant: "primary",
          })}
          href={`mailto:${CONTACT}?subject=${encodeURIComponent(game.name)}`}
        >
          <MailIcon className="shrink-0" />
          {words.writeToUs}
        </a>
        <p className="mt-4">
          <MailLink />
        </p>
        <Link
          className={buttonRecipe({ className: "-ms-4 mt-2", variant: "link" })}
          href={policyPath(game.slug, locale)}
        >
          <LockIcon className="shrink-0" />
          {words.privacy}
        </Link>
      </div>
      <div>
        <h3 className="text-lg font-semibold">{words.questions}</h3>
        <dl className="mt-4 divide-y divide-border border-y border-border">
          {said.questions.map(({ answer, question }) => (
            <div className="py-5" key={question}>
              <dt className="font-medium">{question}</dt>
              <dd className="mt-1 max-w-prose text-pretty text-muted-foreground">
                {answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
