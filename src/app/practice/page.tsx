import type { Metadata } from "next";
import { PracticeSetup } from "../../views/Practice";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EPS-TOPIK CBT & UBT Practice Questions (Reading & Listening)",
  description:
    "Practice EPS-TOPIK Reading and Listening questions by set, unit, or flagged items with slow audio playback and English & Khmer explanations.",
  path: "/practice",
  keywords: ["EPS-TOPIK practice test", "EPS CBT practice", "EPS UBT practice"],
});

export default function Page() {
  return <PracticeSetup />;
}
