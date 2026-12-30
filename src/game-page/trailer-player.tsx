"use client";

import { useRef, useState } from "react";
import { PlayIcon } from "@/icons/icons.tsx";
import { TRAILER } from "@/game-page/trailer-id.ts";

/**
 * The trailer of a game: its picture under a play button, then the film
 * with the browser's own controls. Nothing of the film is loaded before
 * it is asked for. With no script the button is a link to the film.
 */
export function TrailerPlayer(props: {
  readonly label: string;
  readonly length: string;
  readonly poster: string;
  readonly src: string;
}) {
  const { label, length, poster, src } = props;
  const film = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <section
      aria-label={label}
      className="relative scroll-mt-6 overflow-hidden rounded-2xl bg-card"
      id={TRAILER}
    >
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Nobody speaks, and the words are in the picture. */}
      <video
        className="aspect-1280/590 w-full object-cover outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2"
        controls={started}
        onPlay={() => {
          setStarted(true);
        }}
        playsInline
        poster={poster}
        preload="none"
        ref={film}
        src={src}
        tabIndex={started ? 0 : -1}
      />
      {started ? null : (
        <a
          className="group absolute inset-0 grid place-items-center bg-background/35 outline-ring transition-colors hover:bg-background/20 focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4"
          href={src}
          onClick={(event) => {
            event.preventDefault();
            setStarted(true);
            film.current?.focus();
            film.current?.play().catch(() => undefined);
          }}
        >
          <span className="flex items-center gap-4 rounded-full bg-background/85 p-2 pe-6 font-medium sm:p-3 sm:pe-8 sm:text-lg">
            <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105 sm:size-16">
              <PlayIcon className="size-5 translate-x-px sm:size-7" />
            </span>
            {label}
            <span className="text-muted-foreground tabular-nums">{length}</span>
          </span>
        </a>
      )}
    </section>
  );
}
