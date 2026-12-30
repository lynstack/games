import type { PerLocale } from "@/site/locale.ts";
import type { MDXContent } from "mdx/types";
import type { IconProps } from "@/icons/icon-frame.tsx";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { Stores } from "@/games/stores.ts";

/** A thing to do in the game, beside a picture of it. */
export interface Feature {
  readonly title: string;
  readonly text: string;
  readonly shot: StaticImageData;
  /** What the picture shows, for who can't see it. */
  readonly alt: string;
}

/** One thing to know of a game before playing it. */
export interface Fact {
  readonly icon: (props: IconProps) => ReactNode;
  readonly name: string;
  readonly value: string;
}

/** A question that players ask, and its answer. */
export interface Question {
  readonly question: string;
  readonly answer: ReactNode;
}

export interface Trailer {
  /** The address of the film in `public`. */
  readonly address: string;
  /** How long it is, as `0:28`. */
  readonly length: string;
  /** The picture before it plays. */
  readonly poster: StaticImageData;
}

/** What the site says of a game in one language. */
export interface GameWords {
  readonly tagline: string;
  /** The game in a sentence: for its card, a search engine and a shared link. */
  readonly summary: string;
  /** The first words of the game's page. */
  readonly lead: string;
  /** What is said of the game while no store has it. */
  readonly status: string;
  readonly sceneAlt: string;
  /** What decides whether the game is for you: devices, controls, languages. */
  readonly facts: readonly Fact[];
  /** The first and the last take a row of their own. */
  readonly features: readonly Feature[];
  /** What to write in a message to us. */
  readonly contact: string;
  readonly questions: readonly Question[];
  /** The picture that a shared link shows. */
  readonly card: StaticImageData;
  readonly trailer: Trailer;
  readonly policy: MDXContent;
}

export interface Game {
  /** The game's folder in every address. Stores and builds hold it: never change it. */
  readonly slug: string;
  readonly name: string;
  /** The class that gives the game's part of a page its colors and typeface. */
  readonly world: string;
  /** The address of the icon in `public`, 256 px square. */
  readonly icon: string;
  /**
   * A wide scene of the game, behind the first words of its page. What
   * matters in it stands in the right half: the words cover the left.
   */
  readonly scene: StaticImageData;
  readonly stores: Stores;
  readonly words: PerLocale<GameWords>;
}
