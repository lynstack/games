import { LANGUAGE_NAMES, otherLocale } from "@/site/locale.ts";
import type { Locale } from "@/site/locale.ts";
import { GlobeIcon } from "@/icons/icons.tsx";
import { HEADER_LINK } from "@/chrome/text-link.ts";
import { addressOf } from "@/site/site.ts";

/**
 * A link to the same page in the other language. It is a plain link:
 * each language is a document of its own, which is loaded whole. Its id
 * is where `#vi` leads on a page in English when no script runs
 * (`SiteDocument`).
 */
export function LanguageLink(props: {
  readonly locale: Locale;
  readonly pathOf: (locale: Locale) => string;
}) {
  const to = otherLocale(props.locale);
  return (
    <a
      className={`${HEADER_LINK} gap-2 text-sm font-medium`}
      href={addressOf(props.pathOf(to))}
      hrefLang={to}
      id={to}
      lang={to}
    >
      <GlobeIcon className="size-4.5" />
      {LANGUAGE_NAMES[to]}
    </a>
  );
}
