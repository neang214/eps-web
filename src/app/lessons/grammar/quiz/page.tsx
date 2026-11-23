import type { Metadata } from "next";
import { Suspense } from "react";
import GrammarQuizPage from "../../../../views/GrammarQuiz";
import { pageMetadata } from "../../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Korean Grammar Quiz",
  description: "Test your understanding of EPS-TOPIK Korean grammar patterns and sentence meanings.",
  path: "/lessons/grammar/quiz",
});

export default function Page() {
  return (
    <Suspense>
      <GrammarQuizPage />
    </Suspense>
  );
}
