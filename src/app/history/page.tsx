import type { Metadata } from "next";
import { History } from "../../views/Notebook";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mock Exam Attempt History",
  description: "View your past EPS-TOPIK mock exam scores and review previous attempts.",
  path: "/history",
  noIndex: true,
});

export default function Page() {
  return <History />;
}
