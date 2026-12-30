import type { NextConfig } from "next";
import { BASE_PATH } from "./src/site/base-path.ts";
import createMdx from "@next/mdx";

/**
 * Every page is written as a file into `out`, which GitHub Pages serves
 * from the folder `BASE_PATH`. `trailingSlash` writes a page as
 * `islefire/index.html`, at the address with a slash that the stores and
 * the games hold.
 */
const config: NextConfig = {
  basePath: BASE_PATH,
  // Each language has a document of its own, so no one layout could hold
  // the page of an address that leads nowhere.
  experimental: { globalNotFound: true },
  images: { unoptimized: true },
  output: "export",
  trailingSlash: true,
  turbopack: {
    root: import.meta.dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },
};

// A policy is Markdown that holds an element of HTML, its date. Its file
// ends in `.md`, so it is told to be read as MDX, which keeps that.
export default createMdx({
  extension: /\.md$/u,
  options: { format: "mdx" },
})(config);
