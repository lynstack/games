import { CONTACT } from "@/site/site.ts";
import { TEXT_LINK } from "@/chrome/text-link.ts";

export function MailLink() {
  return (
    <a className={TEXT_LINK} href={`mailto:${CONTACT}`} translate="no">
      {CONTACT}
    </a>
  );
}
