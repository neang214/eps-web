import type { Metadata } from "next";
import InterviewPrep from "../../../views/InterviewPrep";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EPS Skill Test & Interview Prep (Stage 2)",
  description:
    "Prepare for the EPS-TOPIK Stage 2 Skill Test and job interview with examiner Korean commands, self-introduction builder, and common Q&A with audio.",
  path: "/lessons/interview",
  keywords: ["EPS skill test", "EPS interview questions Korean", "Korean self introduction 자기소개"],
});

export default function Page() {
  return <InterviewPrep />;
}
