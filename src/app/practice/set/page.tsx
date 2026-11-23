import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeSet } from "../../../views/Practice";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Practice Question Set",
  description: "Practice EPS-TOPIK Reading and Listening questions with instant feedback and explanations.",
  path: "/practice/set",
  noIndex: true,
});

export default function Page() {
  return (
    <Suspense>
      <PracticeSet />
    </Suspense>
  );
}
