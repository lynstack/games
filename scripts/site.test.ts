import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { runInNewContext } from "node:vm";
import { test } from "node:test";

import { BASE_PATH } from "../src/site/base-path.ts";

/*
 * Reads the site as `pnpm build` wrote it, which is what GitHub Pages
 * serves: build first.
 */
const OUT = path.join(import.meta.dirname, "../out");

/** What the stores and the games that are out hold. A line here is never changed or removed. */
const PROMISED = [
  "/games/islefire/",
  "/games/islefire/#en",
  "/games/islefire/#vi",
  "/games/islefire/privacy/",
  "/games/islefire/privacy/#en",
  "/games/islefire/privacy/#vi",
  "/games/islefire/icon.png",
];

/** The file that GitHub Pages answers `address` with. */
function fileOf(address: string): string {
  const [name = ""] = address.split(/[?#]/u);
  assert.ok(
    name.startsWith(`${BASE_PATH}/`),
    `${address} is outside the site's folder`,
  );
  const file = path.join(OUT, decodeURI(name.slice(BASE_PATH.length)));
  return name.endsWith("/") ? path.join(file, "index.html") : file;
}

/** What keeps `address` from leading somewhere, or nothing. */
function faultOf(address: string): string | undefined {
  const file = fileOf(address);
  if (!existsSync(file)) {
    return `${address} leads to no file`;
  }
  const [, id] = address.split("#");
  if (id !== undefined && !readFileSync(file, "utf8").includes(` id="${id}"`)) {
    return `${address} names no part of its page`;
  }
  return undefined;
}

test("every address that was handed out still leads somewhere", () => {
  assert.deepEqual(
    PROMISED.map((address) => faultOf(address)).filter(Boolean),
    [],
  );
});

test("a page in English sends #vi on to the same page in Vietnamese", () => {
  for (const address of PROMISED.filter((each) => each.endsWith("#vi"))) {
    const html = readFileSync(fileOf(address), "utf8");
    const [, script = ""] =
      /<script>(if \(location\.hash[\s\S]*?)<\/script>/u.exec(html) ?? [];
    const { hash, pathname } = new URL(address, "https://example.com");
    const sentTo: string[] = [];
    runInNewContext(script, {
      location: {
        hash,
        pathname,
        replace: (to: string) => {
          sentTo.push(to);
        },
      },
    });
    assert.deepEqual(sentTo, [pathname.replace("/games/", "/games/vi/")]);
    assert.equal(faultOf(sentTo[0] ?? ""), undefined);
  }
});

test("every link, picture and file of every page leads somewhere", () => {
  const pages = readdirSync(OUT, { recursive: true, encoding: "utf8" }).filter(
    (file) => file.endsWith(".html"),
  );
  assert.ok(pages.length > 0, "there are no pages: run `pnpm build` first");

  const faults = pages.flatMap((page) => {
    // Next.js asks for a connection to the host, which is no file.
    const html = readFileSync(path.join(OUT, page), "utf8").replaceAll(
      /<link rel="preconnect"[^>]*>/gu,
      "",
    );
    const own = `${BASE_PATH}/${page.replace(/index\.html$/u, "")}`;
    return [...html.matchAll(/ (?:href|src|poster)="([^"]+)"/gu)]
      .map(([, address = ""]) =>
        address.startsWith("#") ? `${own}${address}` : address,
      )
      .filter((address) => !/^(?:https?|mailto|data):/u.test(address))
      .map((address) => faultOf(address))
      .filter((fault) => fault !== undefined)
      .map((fault) => `${page}: ${fault}`);
  });
  assert.deepEqual(faults, []);
});
