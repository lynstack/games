"use client";

import type { ReactNode } from "react";
import { TRAILER } from "@/game-page/trailer-id.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** The way down to the trailer, which it starts as well: a press asks to watch, not to press again. */
export function TrailerLink(props: {
  readonly children: ReactNode;
  readonly variant: "outline" | "primary";
}) {
  return (
    <a
      className={buttonRecipe({ size: "lg", variant: props.variant })}
      href={`#${TRAILER}`}
      onClick={() => {
        const film = document.querySelector<HTMLVideoElement>(
          `#${TRAILER} video`,
        );
        // A browser that refuses leaves the film with its own controls.
        film?.play().catch(() => undefined);
      }}
    >
      {props.children}
    </a>
  );
}
