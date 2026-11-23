import type { Metadata } from "next";
import NumbersPage from "../../../views/Numbers";
import { pageMetadata } from "../../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Korean Numbers: Sino-Korean, Native & Counters",
  description:
    "Learn Sino-Korean and Native Korean numbers, time, money, dates, and workplace counters with audio for EPS-TOPIK.",
  path: "/lessons/numbers",
  keywords: ["Korean numbers", "Sino-Korean Native Korean", "EPS-TOPIK counters"],
});

export default function Page() {
  return <NumbersPage />;
}
