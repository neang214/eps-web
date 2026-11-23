import type { Metadata } from "next";
import { LessonsHub } from "../../views/Lessons";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Korean Lessons: Hangul, Numbers, Vocab, Grammar & Interview",
  description:
    "Structured EPS-TOPIK Korean lessons from Hangul alphabet and Korean numbers to workplace vocabulary, grammar patterns, real-life dialogues, and Stage 2 interview prep.",
  path: "/lessons",
});

export default function Page() {
  return <LessonsHub />;
}
