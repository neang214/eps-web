import type { Metadata } from "next";
import { Suspense } from "react";
import Results from "../../../views/Results";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mock Exam Results",
  description: "Review your EPS-TOPIK mock exam score and question-by-question explanations.",
  path: "/exam/results",
  noIndex: true,
});

export default function Page() {
  return (
    <Suspense>
      <Results />
    </Suspense>
  );
}
