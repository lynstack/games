import Image from "next/image";
import { addressOf } from "@/site/site.ts";

export type Ground = "dark" | "site";

/**
 * The lynx of Lynstack, beside the name of the site. The files are the
 * originals, one for a light and one for a dark ground: never redraw,
 * stretch or recolor it, or put it on a picture. Its colors belong to it
 * alone and are not tokens.
 */
export function LynstackMark(props: { readonly ground: Ground }) {
  const onDark = addressOf("/lynstack-mark-on-dark.svg");
  if (props.ground === "dark") {
    return <Image alt="" height={32} src={onDark} width={32} />;
  }
  return (
    <>
      <Image
        alt=""
        className="dark:hidden"
        height={32}
        src={addressOf("/lynstack-mark.svg")}
        width={32}
      />
      <Image
        alt=""
        className="hidden dark:block"
        height={32}
        src={onDark}
        width={32}
      />
    </>
  );
}
