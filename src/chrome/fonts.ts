import type { Locale } from "@/site/locale.ts";
import { preload } from "react-dom";

const LATIN: readonly string[] = [
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-400-normal.woff2",
    import.meta.url,
  ).pathname,
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-500-normal.woff2",
    import.meta.url,
  ).pathname,
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-600-normal.woff2",
    import.meta.url,
  ).pathname,
];

/** The letters that only Vietnamese has are files of their own. */
const VIETNAMESE: readonly string[] = [
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-400-normal.woff2",
    import.meta.url,
  ).pathname,
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-500-normal.woff2",
    import.meta.url,
  ).pathname,
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-600-normal.woff2",
    import.meta.url,
  ).pathname,
];

/**
 * Asks for the typeface with the document, before the browser has read
 * the stylesheet that names it: a text that is first drawn in another
 * one moves when its own arrives.
 */
export function preloadFonts(locale: Locale) {
  for (const font of locale === "vi" ? [...LATIN, ...VIETNAMESE] : LATIN) {
    preload(font, { as: "font", crossOrigin: "anonymous", type: "font/woff2" });
  }
}
