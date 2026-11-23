import type { Metadata } from "next";
import { SituationsList } from "../../../views/Lessons";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Workplace & Daily Situation Lessons",
  description: "Step-by-step Korean workplace dialogue lessons, vocabulary checks, and listening practice for EPS-TOPIK.",
  path: "/lessons/situations",
});

export default function Page() {
  return <SituationsList />;
}
