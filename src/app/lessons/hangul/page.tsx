import type { Metadata } from "next";
import HangulPage from "../../../views/Hangul";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Learn Hangul Korean Alphabet & Pronunciation",
  description:
    "Master Korean consonants, vowels, double consonants, and batchim with Khmer sound guides, example words, and native pronunciation audio.",
  path: "/lessons/hangul",
  keywords: ["Learn Hangul", "Korean alphabet Khmer", "Batchim pronunciation"],
});

export default function Page() {
  return <HangulPage />;
}
