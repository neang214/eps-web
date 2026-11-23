import type { Metadata } from "next";
import { VocabPage } from "../../../views/Vocab";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EPS-TOPIK Korean Vocabulary by Industry",
  description:
    "Browse and review EPS-TOPIK Korean workplace vocabulary grouped by manufacturing, construction, agriculture, fishery, safety, and everyday life with audio and flashcards.",
  path: "/lessons/words",
  keywords: ["EPS-TOPIK vocabulary", "Korean workplace words", "EPS flashcards"],
});

export default function Page() {
  return <VocabPage />;
}
