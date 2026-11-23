import type { Metadata } from "next";
import { About } from "../../views/Info";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About EPS TOPIK: Korean Exam Prep",
  description: "Learn about EPS TOPIK: Korean Exam Prep, an independent bilingual (English & Khmer) Korean exam preparation app.",
  path: "/about",
});

export default function Page() {
  return <About />;
}
