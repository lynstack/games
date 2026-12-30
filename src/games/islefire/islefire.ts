import type { Game } from "@/games/game.ts";
import scene from "./media/scene.webp";
import { en } from "./islefire.en.tsx";
import { vi } from "./islefire.vi.tsx";

export const islefire: Game = {
  slug: "islefire",
  name: "Islefire",
  world: "world-islefire",
  icon: "/islefire/icon.png",
  scene,
  stores: {
    appStore: null,
    googlePlay: null,
    steam: null,
    epic: null,
  },
  words: { en, vi },
};
