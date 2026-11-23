import type { Metadata } from "next";
import { MistakesPage } from "../../views/Notebook";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mistake Notebook",
  description: "Review and retry wrong answers from your EPS-TOPIK mock exams.",
  path: "/mistakes",
});

export default function Page() {
  return <MistakesPage />;
}
