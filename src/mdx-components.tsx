import type { MDXComponents } from "mdx/types";
import { TEXT_LINK } from "@/chrome/text-link.ts";

/** How each element of a text in Markdown is drawn. */
const COMPONENTS: MDXComponents = {
  a: ({ children, ...props }) => (
    <a {...props} className={TEXT_LINK}>
      {children}
    </a>
  ),
  h1: ({ children, ...props }) => (
    <h1
      {...props}
      className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2 {...props} className="mt-12 text-xl font-semibold">
      {children}
    </h2>
  ),
  p: (props) => <p {...props} className="mt-4 text-pretty" />,
  ul: (props) => (
    <ul
      {...props}
      className="mt-3 list-disc space-y-2 ps-5 marker:text-input"
    />
  ),
};

/** Next.js asks for the elements by this name. */
export function useMDXComponents(): MDXComponents {
  return COMPONENTS;
}
