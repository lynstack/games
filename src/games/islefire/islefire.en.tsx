import {
  GamepadIcon,
  GlobeIcon,
  OfflineIcon,
  PhoneIcon,
} from "@/icons/icons.tsx";
import type { GameWords } from "@/games/game.ts";
import card from "./media/en/card.jpg";
import duel from "./media/en/duel.webp";
import fight from "./media/en/fight.webp";
import islands from "./media/en/islands.webp";
import light from "./media/en/light.webp";
import policy from "./privacy.en.md";
import ring from "./media/en/ring.webp";
import ship from "./media/en/ship.webp";
import wind from "./media/en/wind.webp";

export const en: GameWords = {
  tagline: "Relight the sea",
  summary:
    "A naval action game: steer, turn your guns, and light the flames of the islands again.",
  lead: "The flames of the islands have gone out, and something in the dark put them out. Hoist the red sails, turn your guns and bring the light home.",
  status: "Coming to iPhone and iPad",
  sceneAlt:
    "A junk with flames on its red sails, beside a beacon that has just been lit",
  facts: [
    {
      icon: PhoneIcon,
      name: "Devices",
      value: "iPhone and iPad, iOS 16 or later",
    },
    { icon: GamepadIcon, name: "Controls", value: "Two thumbs, or a gamepad" },
    {
      icon: OfflineIcon,
      name: "Connection",
      value: "None needed, and no account",
    },
    { icon: GlobeIcon, name: "Languages", value: "English and Vietnamese" },
  ],
  features: [
    {
      title: "Fight with your whole ship",
      text: "Your guns fire from the sides, so every battle is won at the helm: turn, line up your broadside, fire, and slip away before the answer comes. Steer with one thumb, fire with the other.",
      shot: fight,
      alt: "The player's junk turns its side to Red Fang, a ship with the head of a crocodile, and fires",
    },
    {
      title: "Face what lives out there",
      text: "A serpent that closes its ring around you. A tree that walks. A demon hidden in the wind. Every boss shows its attack before it lands, and every attack has a way out.",
      shot: ring,
      alt: "A striped sea serpent has closed its body into a ring around the player's ship",
    },
    {
      title: "A new mission on every shore",
      text: "Light beacons, race through gates, bring castaways home, tow wrecks, hold a harbour through the night, slip through a blockade.",
      shot: light,
      alt: "A beacon burns on the water behind the player's ship while a foe closes in",
    },
    {
      title: "Make the ship your own",
      text: "Choose a ship, a weapon and the skills that go with them. Upgrade the hull, fit new parts, hoist new sails.",
      shot: ship,
      alt: "The workshop: a list of ships with their health, damage and speed, beside the chosen one in the harbour",
    },
    {
      title: "Challenge the captains",
      text: "Duel captains steered by the computer, round after round. Whoever loses a round picks the next card first, and one card can turn the match.",
      shot: duel,
      alt: "Four cards to choose from after a lost round: Thunder, Fire trail, All-round guns and Whirlpools",
    },
    {
      title: "A story told by lamplight",
      text: "From a turquoise cove to a storm that somebody keeps in a bottle, through seas inspired by Vietnam.",
      shot: islands,
      alt: "The chart of Lantern Cove, with a dotted line from island to island",
    },
  ],
  contact:
    "It helps to know your device, its iOS version, the version of the game (at the foot of Settings) and the island you were at.",
  questions: [
    { question: "Can I play offline?", answer: "Yes, the whole game." },
    {
      question: "Where is my progress?",
      answer:
        "On your device only. Deleting the game deletes it, unless your device backup holds it.",
    },
    {
      question: "How do I change the language?",
      answer: (
        <>
          In <em>Settings &gt; Game</em>: English or Vietnamese.
        </>
      ),
    },
    {
      question: "The game is not smooth.",
      answer: (
        <>
          Choose a lower quality in <em>Settings &gt; Graphics</em>.
        </>
      ),
    },
    {
      question: "Why is there no button to watch an ad?",
      answer: "It shows only while an ad is ready, which needs a connection.",
    },
  ],
  card,
  trailer: {
    address: "/islefire/trailer-en.mp4",
    length: "0:28",
    poster: wind,
  },
  policy,
};
