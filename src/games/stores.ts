import {
  AppStoreMark,
  EpicMark,
  GooglePlayMark,
  SteamMark,
} from "@/icons/store-marks.tsx";
import type { IconProps } from "@/icons/icon-frame.tsx";
import type { ReactNode } from "react";

/**
 * Where a game can be had: the address of its page in each store, or
 * `null` while it is not there. The site shows only those that it has.
 */
export interface Stores {
  readonly appStore: `https://apps.apple.com/${string}` | null;
  readonly googlePlay: `https://play.google.com/store/apps/${string}` | null;
  readonly steam: `https://store.steampowered.com/app/${string}` | null;
  readonly epic: `https://store.epicgames.com/${string}` | null;
}

interface Store {
  readonly mark: (props: IconProps) => ReactNode;
  /** The same in every language. */
  readonly name: string;
}

/** In the order in which they are shown. */
const STORES: readonly (Store & { readonly key: keyof Stores })[] = [
  { key: "appStore", mark: AppStoreMark, name: "App Store" },
  { key: "googlePlay", mark: GooglePlayMark, name: "Google Play" },
  { key: "steam", mark: SteamMark, name: "Steam" },
  { key: "epic", mark: EpicMark, name: "Epic Games" },
];

/** The stores that have the game. */
export function openStores(
  stores: Stores,
): readonly (Store & { readonly address: string })[] {
  return STORES.flatMap(({ key, mark, name }) => {
    const address = stores[key];
    return address === null ? [] : [{ address, mark, name }];
  });
}
