import type { Metadata } from "next";
import ExamGuide from "../../views/ExamGuide";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EPS-TOPIK Timed CBT Mock Exam",
  description:
    "Take realistic timed EPS-TOPIK Reading and Listening mock exams with CBT split-screen layout, question navigator, and detailed answer review.",
  path: "/exam",
  keywords: ["EPS-TOPIK mock exam", "EPS CBT test online", "EPS-TOPIK timed exam"],
});

export default function Page() {
  return <ExamGuide />;
}
