import { HomePage } from "@/home/home-page.tsx";
import { homeMetadata } from "@/site/metadata.ts";

export const metadata = homeMetadata("vi");

export default function Page() {
  return <HomePage locale="vi" />;
}
