# Lynstack games — Agent Instructions

The public site of the games by Lynstack. [README.md](README.md) says what it holds, which addresses it has, the commands, and how a game is added.

This version of Next.js may differ from what you know: read the guide in `node_modules/next/dist/docs/` before you use a part of it. Gốm is documented at <https://lynstack.github.io/gom/llms.txt>.

## Where things live

- `src/app`: the routes, and little else. `(en)` and `vi` each have their own document, so that `lang` is right without a script.
- `src/games`: a folder for each game, with all that is said and shown of it. Nothing about a single game stands elsewhere, save its icon and trailers in `public`.
- `src/home`, `src/game-page`, `src/policy-page`: the three pages, the same for every game.
- `src/site`: the site's own words, its languages and addresses. `src/chrome`: what stands around a page.
- `src/icons`: the marks of the stores, and the icons that Gốm lacks. Look in `@lynstack/gom-react/icons` first.

## Rules

- A color is a token of Gốm. A game's colors are the same tokens with other values, in its `world.css`: text needs 4.5:1 on what it stands on, the edge of a control 3:1.
- A link that is not a `Link` of Next.js, and a file of `public`, go through `addressOf` (`src/site/site.ts`), which adds the folder of the site.
- Every text is there in English and in Vietnamese, and says the same.

## Workflow profile

Facts about this project for the workflow skills (`plan-change`, `prove-tests`, `find-cause`, `finish-change`), installed with `npx skills add lynstack/agent-skills --global`. A change that makes a line here untrue updates it.

- **Checks**: `pnpm check` before every commit. It builds first: the tests read `out`.
- **Ask first**: any change to the words of a privacy policy; showing a game that is not on the site yet; a new dependency; a push to `main`, which publishes. Never: change or remove an address in `PROMISED`.
- **Risky changes**: the addresses, `basePath` and `trailingSlash`, which stores and released builds rely on; a privacy policy, which has to match what the game does and what its store page declares.
- **Cases**: English and Vietnamese; light and dark; 320 px wide and desktop; an old link that ends in `#vi`, which leads on to the page in Vietnamese.
- **Tests**: `scripts/site.test.ts` follows every link of the built pages.
- **Seeing it**: `pnpm dev`, port 4320, under `/games`. For the built files, serve a folder that has `out` in it under the name `games`.
- **Commits**: `feat: …`, `fix: …`, in the imperative.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
