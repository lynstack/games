import type { Feature } from "@/games/game.ts";
import Image from "next/image";

/** What there is to do in a game, each beside a picture of it. The first and the last take a row of their own, and face each other. */
export function GameFeatures(props: { readonly features: readonly Feature[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-20">
      {props.features.map((feature) => (
        <li
          className="flex flex-col gap-5 md:first:col-span-2 md:last:col-span-2 lg:first:grid lg:first:grid-cols-[2fr_1fr] lg:first:items-center lg:first:gap-10 lg:last:grid lg:last:grid-cols-[1fr_2fr] lg:last:items-center lg:last:gap-10 lg:last:[&>img]:order-last"
          key={feature.title}
        >
          <Image
            alt={feature.alt}
            // The picture was cut out of a frame with round corners, which
            // these cover at every size.
            className="w-full rounded-[2.4%/5.2%]"
            src={feature.shot}
          />
          <div>
            <h2 className="font-game text-2xl font-bold text-balance lg:text-3xl">
              {feature.title}
            </h2>
            <p className="mt-3 max-w-prose text-pretty text-muted-foreground">
              {feature.text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
