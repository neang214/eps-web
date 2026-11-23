import type { Metadata } from "next";
import { Suspense } from "react";
import { VocabReview } from "../../../../views/Vocab";
import { pageMetadata } from "../../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Vocabulary Flashcard Review (Spaced Repetition)",
  description: "Review due EPS-TOPIK Korean vocabulary flashcards with spaced repetition and native audio.",
  path: "/lessons/words/review",
});

export default function Page() {
  return (
    <Suspense>
      <VocabReview />
    </Suspense>
  );
}
