import { IconFrame } from "@/icons/icon-frame.tsx";
import type { IconProps } from "@/icons/icon-frame.tsx";

/** A phone: the devices that a game runs on. */
export function PhoneIcon(props: IconProps) {
  return (
    <IconFrame {...props}>
      <rect height="19" rx="3" width="12" x="6" y="2.5" />
      <path d="M11 18h2" />
    </IconFrame>
  );
}

/** A gamepad: how a game is steered. */
export function GamepadIcon(props: IconProps) {
  return (
    <IconFrame {...props}>
      <path d="M7.5 6.5h9a5 5 0 0 1 4.9 4.2l.6 4a2.7 2.7 0 0 1-4.7 2.2L15.5 15h-7l-1.8 1.9A2.7 2.7 0 0 1 2 14.7l.6-4a5 5 0 0 1 4.9-4.2Z" />
      <path d="M8.5 9v3M7 10.5h3M14.5 10.5h.01M17 10.5h.01" />
    </IconFrame>
  );
}

/** Waves struck through: no connection. */
export function OfflineIcon(props: IconProps) {
  return (
    <IconFrame {...props}>
      <path d="M3 3l18 18" />
      <path d="M12 19.5h.01" />
      <path d="M8.5 16a5 5 0 0 1 7 0" />
      <path d="M5 12.5a10 10 0 0 1 5.2-2.7M19 12.5a10 10 0 0 0-2.8-1.9" />
      <path d="M2 9a15 15 0 0 1 4.3-2.8M22 9A15 15 0 0 0 11.2 5" />
    </IconFrame>
  );
}

/** A globe: the languages of a game or a page. */
export function GlobeIcon(props: IconProps) {
  return (
    <IconFrame {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" />
    </IconFrame>
  );
}

/** A filled triangle: play. */
export function PlayIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      fill="currentColor"
      height="16"
      viewBox="0 0 24 24"
      width="16"
    >
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
    </svg>
  );
}
