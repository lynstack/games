import { HomePage } from "@/home/home-page.tsx";
import { homeMetadata } from "@/site/metadata.ts";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
