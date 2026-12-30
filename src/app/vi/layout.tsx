import type { ReactNode } from "react";
import { SiteDocument } from "@/chrome/site-document.tsx";

export default function Layout(props: { readonly children: ReactNode }) {
  return <SiteDocument locale="vi">{props.children}</SiteDocument>;
}
