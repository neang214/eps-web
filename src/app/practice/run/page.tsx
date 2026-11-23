import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeRun } from "../../../views/Practice";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Practice Session",
  description: "Practice EPS-TOPIK Korean questions by unit or flagged questions.",
  path: "/practice/run",
  noIndex: true,
});

export default function Page() {
  return (
    <Suspense>
      <PracticeRun />
    </Suspense>
  );
}
