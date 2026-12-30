# Lynstack games

The site of the games by Lynstack, at <https://lynstack.github.io/games/>: what each game is, its support and its privacy policy, in English and Vietnamese.

It is built with [Next.js](https://nextjs.org) as plain files, and drawn with [Gốm](https://lynstack.github.io/gom/), the design system of the Lynstack apps.

## Addresses

| Address                  | Page                                      |
| ------------------------ | ----------------------------------------- |
| `/games/`                | Every game                                |
| `/games/<game>/`         | A game, with its support under `#support` |
| `/games/<game>/privacy/` | Its privacy policy                        |

Each is there in Vietnamese under `/games/vi/`, in the same shape: `/games/vi/<game>/privacy/`.

Stores and the games themselves link to a game's page and to its policy, so **these addresses never change**. Some of them still end in `#vi`, from when a page held both languages: such a page sends the reader on to the one in Vietnamese. New links name the page itself. `scripts/site.test.ts` lists the addresses that were handed out, and fails when one leads nowhere.

## Work on it

```sh
pnpm install
pnpm dev      # http://localhost:4320/games
pnpm check    # Builds, then tests, types, lint and format. Before every commit.
```

A push to `main` puts the site online.

## Add a game

1. Make a folder in `src/games`, like [`islefire`](src/games/islefire): its words and its policy in each language, its pictures, and `world.css` with its colors.
2. Put its icon and its trailers in `public/<game>`.
3. Import its `world.css` in `src/globals.css`, and add the game to `src/games/games.ts`.
4. Once a store or a build holds its addresses, add them to `PROMISED` in `scripts/site.test.ts`.

## When a store has a game

Put the address of its page there under `stores` in the game's file, like [`islefire.ts`](src/games/islefire/islefire.ts). A button to the store then stands on the game's page, and the line that says that the game is coming is gone. A store that is `null` is not shown.

Read `facts` and `contact` in the game's words again as well: a new store often brings new devices.
