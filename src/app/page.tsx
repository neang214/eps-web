import type { Metadata } from "next";
import Home from "../views/Home";
import { pageMetadata } from "../lib/seo";

const homeMeta = pageMetadata({
  title: "Korean Exam Prep (CBT & UBT), Vocab & Mock Tests",
  description:
    "Study for the EPS-TOPIK Korean test in English and Khmer: Hangul, industry vocabulary with audio, grammar patterns, CBT & UBT practice sets, timed mock exams, and Skill Test & Interview prep.",
  path: "/",
});

export const metadata: Metadata = {
  ...homeMeta,
  title: {
    absolute: "EPS TOPIK: Korean Exam Prep — CBT & UBT Practice, Vocab & Mock Tests",
  },
};

export default function Page() {
  return <Home />;
}
