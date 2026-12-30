import type { ReactNode } from "react";

export interface IconProps {
  /** Its size and place: `size-5` for 20 px. It takes the color of the text around it. */
  readonly className?: string;
}

/**
 * What an icon is drawn in that the set of Gốm lacks, the same as there:
 * a grid of 24 and a line of 2 with round ends. It is hidden from screen
 * readers, as the text beside it says what it means.
 */
export function IconFrame(props: IconProps & { readonly children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="16"
    >
      {props.children}
    </svg>
  );
}
