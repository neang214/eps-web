import type { Metadata } from "next";
import GrammarPage from "../../../views/Grammar";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EPS-TOPIK Korean Grammar & Sentence Patterns",
  description:
    "Learn essential Korean grammar particles, verb endings, connectors, and expressions with English and Khmer explanations and examples.",
  path: "/lessons/grammar",
  keywords: ["EPS-TOPIK grammar", "Korean grammar Khmer", "Korean sentence patterns"],
});

export default function Page() {
  return <GrammarPage />;
}
