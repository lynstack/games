import type { Game } from "@/games/game.ts";
import type { Locale } from "@/site/locale.ts";
import type { Metadata } from "next";
import { WORDS } from "@/site/words.ts";
import { gamePath, homePath, policyPath } from "@/site/locale.ts";
import { addressOf, urlOf, urlOfPicture } from "@/site/site.ts";

/** What a page says of itself in `locale`, at `pathOf` in each language. */
function metadataOf(
  locale: Locale,
  pathOf: (locale: Locale) => string,
  said: { readonly description: string; readonly title: string },
): Metadata {
  return {
    ...said,
    alternates: {
      canonical: urlOf(pathOf(locale)),
      languages: { en: urlOf(pathOf("en")), vi: urlOf(pathOf("vi")) },
    },
    openGraph: {
      ...said,
      locale: locale === "en" ? "en_US" : "vi_VN",
      siteName: WORDS[locale].siteName,
      type: "website",
      url: urlOf(pathOf(locale)),
    },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  const { homeLead, homeTitle } = WORDS[locale];
  return {
    ...metadataOf(locale, homePath, {
      description: homeLead,
      title: homeTitle,
    }),
    icons: [
      {
        media: "(prefers-color-scheme: light)",
        url: addressOf("/lynstack-mark.svg"),
      },
      {
        media: "(prefers-color-scheme: dark)",
        url: addressOf("/lynstack-mark-on-dark.svg"),
      },
    ],
  };
}

export function gameMetadata(game: Game, locale: Locale): Metadata {
  const { card, summary, tagline } = game.words[locale];
  const metadata = metadataOf(locale, (each) => gamePath(game.slug, each), {
    description: summary,
    title: `${game.name}: ${tagline}`,
  });
  return {
    ...metadata,
    icons: addressOf(game.icon),
    openGraph: {
      ...metadata.openGraph,
      images: [
        {
          alt: game.words[locale].sceneAlt,
          height: card.height,
          url: urlOfPicture(card.src),
          width: card.width,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function policyMetadata(game: Game, locale: Locale): Metadata {
  return {
    ...metadataOf(locale, (each) => policyPath(game.slug, each), {
      description: game.words[locale].summary,
      title: `${game.name}: ${WORDS[locale].privacy.toLowerCase()}`,
    }),
    icons: addressOf(game.icon),
  };
}
