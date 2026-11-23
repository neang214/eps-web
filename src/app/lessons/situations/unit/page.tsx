import type { Metadata } from "next";
import { Suspense } from "react";
import { UnitPage } from "../../../../views/Lessons";
import { pageMetadata } from "../../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Situation Lesson Unit",
  description: "Interactive EPS-TOPIK dialogue, grammar, vocabulary, and 5-question check.",
  path: "/lessons/situations/unit",
  noIndex: true,
});

export default function Page() {
  return (
    <Suspense>
      <UnitPage />
    </Suspense>
  );
}
