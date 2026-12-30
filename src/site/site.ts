import { BASE_PATH } from "./base-path.ts";

/** Where the public reads the site, with no folder and no slash at its end. */
const ORIGIN = "https://lynstack.github.io";

/** Where a player writes to. */
export const CONTACT = "timphan.dev@gmail.com";

/**
 * The address of a file of `public`, as the browser asks for it. Next.js
 * writes the folder of the site before the address of a `Link` and of an
 * imported picture, and of nothing else.
 */
export function addressOf(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** The whole URL of the page at `path`, such as `/islefire/`. */
export function urlOf(path: string): string {
  return `${ORIGIN}${addressOf(path)}`;
}

/** The whole URL of an imported picture, whose `src` holds the folder already. */
export function urlOfPicture(src: string): string {
  return `${ORIGIN}${src}`;
}
