import type { Metadata } from "next";
import { SiteDocument } from "@/chrome/site-document.tsx";
import { WORDS } from "@/site/words.ts";
import { addressOf } from "@/site/site.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { homePath } from "@/site/locale.ts";

export const metadata: Metadata = { title: "Page not found" };

/** What GitHub Pages serves, as `404.html`, for every address that leads nowhere. */
export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en">
      <main
        className="mx-auto grid min-h-dvh max-w-xl content-center justify-items-start gap-6 px-5"
        id="content"
      >
        <h1 className="text-3xl font-semibold tracking-tight">
          This page does not exist
        </h1>
        <p lang="vi">Trang này không tồn tại.</p>
        <div className="flex flex-wrap gap-3">
          <a
            className={buttonRecipe({ variant: "primary" })}
            href={addressOf(homePath("en"))}
          >
            {WORDS.en.homeTitle}
          </a>
          <a
            className={buttonRecipe({ variant: "outline" })}
            href={addressOf(homePath("vi"))}
            lang="vi"
          >
            {WORDS.vi.homeTitle}
          </a>
        </div>
      </main>
    </SiteDocument>
  );
}
