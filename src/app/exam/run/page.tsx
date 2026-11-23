import type { Metadata } from "next";
import ExamRun from "../../../views/ExamRun";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mock Exam in Progress",
  description: "Timed EPS-TOPIK CBT mock exam runner.",
  path: "/exam/run",
  noIndex: true,
});

export default function Page() {
  return <ExamRun />;
}
