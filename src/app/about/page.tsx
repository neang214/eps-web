import type { Metadata } from "next";
import { About } from "../../views/Info";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About EPS-TOPIK Go",
  description: "Learn about EPS-TOPIK Go, an independent bilingual (English & Khmer) Korean exam preparation app.",
  path: "/about",
});

export default function Page() {
  return <About />;
}
