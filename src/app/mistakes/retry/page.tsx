import type { Metadata } from "next";
import { Suspense } from "react";
import { MistakesRetry } from "../../../views/Notebook";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Retry Mistakes",
  description: "Practice your saved mistake questions until you get them right in a row.",
  path: "/mistakes/retry",
  noIndex: true,
});

export default function Page() {
  return (
    <Suspense>
      <MistakesRetry />
    </Suspense>
  );
}
