import { HEADER_LINK } from "@/chrome/text-link.ts";
import type { Ground } from "@/chrome/lynstack-mark.tsx";
import { LanguageLink } from "@/chrome/language-link.tsx";
import type { Locale } from "@/site/locale.ts";
import Link from "next/link";
import { WORDS } from "@/site/words.ts";
import { LynstackMark } from "@/chrome/lynstack-mark.tsx";
import { homePath } from "@/site/locale.ts";

/** The top of the page that stands at `pathOf` in each language: the way home, and the other language. */
export function SiteHeader(props: {
  /** What the header stands on: a game's own dark ground, or that of the site, light or dark. */
  readonly ground: Ground;
  readonly locale: Locale;
  readonly pathOf: (locale: Locale) => string;
}) {
  return (
    <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
      <Link
        className={`${HEADER_LINK} gap-2.5 font-semibold`}
        href={homePath(props.locale)}
      >
        <LynstackMark ground={props.ground} />
        {WORDS[props.locale].siteName}
      </Link>
      <LanguageLink locale={props.locale} pathOf={props.pathOf} />
    </header>
  );
}
