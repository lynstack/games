import type { PerLocale } from "@/site/locale.ts";

interface Words {
  readonly siteName: string;
  readonly homeTitle: string;
  readonly homeLead: string;
  readonly aboutGame: (game: string) => string;
  readonly availableOn: string;
  readonly watchTrailer: string;
  readonly support: string;
  readonly questions: string;
  readonly privacy: string;
  readonly skip: string;
  readonly writeToUs: string;
  readonly games: string;
  readonly copyright: string;
}

/** What the site itself says. What it says of a game is with the game. */
export const WORDS: PerLocale<Words> = {
  en: {
    siteName: "Lynstack games",
    homeTitle: "Games by Lynstack",
    homeLead: "Get to know each game, and find help when you need it.",
    aboutGame: (game) => `About ${game}`,
    availableOn: "Available on",
    watchTrailer: "Watch the trailer",
    support: "Support",
    questions: "Common questions",
    privacy: "Privacy policy",
    skip: "Skip to content",
    writeToUs: "Write to us",
    games: "Games",
    copyright: "© 2026 Lynstack",
  },
  vi: {
    siteName: "Trò chơi Lynstack",
    homeTitle: "Trò chơi của Lynstack",
    homeLead: "Tìm hiểu từng trò chơi, và tìm hỗ trợ khi bạn cần.",
    aboutGame: (game) => `Xem ${game}`,
    availableOn: "Có trên",
    watchTrailer: "Xem video giới thiệu",
    support: "Hỗ trợ",
    questions: "Câu hỏi thường gặp",
    privacy: "Chính sách quyền riêng tư",
    skip: "Đến nội dung chính",
    writeToUs: "Viết cho chúng tôi",
    games: "Trò chơi",
    copyright: "© 2026 Lynstack",
  },
};
