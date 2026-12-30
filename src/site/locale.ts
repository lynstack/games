/** The languages of the site. The code is what `lang` of a document says. */
export type Locale = "en" | "vi";

/** What holds one thing for each language. */
export type PerLocale<Value> = Readonly<Record<Locale, Value>>;

/** The name of each language, in itself. */
export const LANGUAGE_NAMES: PerLocale<string> = {
  en: "English",
  vi: "Tiếng Việt",
};

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "vi" : "en";
}

/** The first page in `locale`. English has the addresses with no folder. */
export function homePath(locale: Locale): string {
  return locale === "en" ? "/" : "/vi/";
}

/** The page of the game `slug` in `locale`. Its support is the part `#support`. */
export function gamePath(slug: string, locale: Locale): string {
  return `${homePath(locale)}${slug}/`;
}

/** The privacy policy of the game `slug` in `locale`. */
export function policyPath(slug: string, locale: Locale): string {
  return `${gamePath(slug, locale)}privacy/`;
}
