import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/lora/700.css";
import "@/globals.css";

import { BASE_PATH } from "@/site/base-path.ts";
import type { Locale } from "@/site/locale.ts";
import type { ReactNode } from "react";
import { WORDS } from "@/site/words.ts";
import { preloadFonts } from "@/chrome/fonts.ts";

/**
 * Gives the page the colors that the system asks for, before the first
 * paint and while the page is open: Gốm reads them from a class.
 */
const SCHEME_SCRIPT = `(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const set = () => document.documentElement.classList.toggle("dark", dark.matches);
  dark.addEventListener("change", set);
  set();
})();`;

/**
 * Takes `/islefire/privacy/#vi` to `/vi/islefire/privacy/`, before the
 * first paint. A page once held both languages, and the games and the
 * stores still link to it so. A host of files never sees what stands
 * after the `#`, so only the page itself can send the reader on.
 */
const MOVED_SCRIPT = `if (location.hash === "#vi") {
  location.replace("${BASE_PATH}/vi" + location.pathname.slice(${BASE_PATH.length}));
}`;

/** The document of every page, in the language of what it holds. */
export function SiteDocument(props: {
  readonly children: ReactNode;
  readonly locale: Locale;
}) {
  const { locale } = props;
  preloadFonts(locale);
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {locale === "en" ? <script>{MOVED_SCRIPT}</script> : null}
        <script>{SCHEME_SCRIPT}</script>
      </head>
      {/* Its id is where `#en` leads, which the games link to as well. */}
      <body id={locale}>
        <a
          className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-(--z-overlay)"
          href="#content"
        >
          {WORDS[locale].skip}
        </a>
        {props.children}
      </body>
    </html>
  );
}
