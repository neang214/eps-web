import type { Metadata } from "next";
import { Privacy } from "../../views/Info";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for EPS-TOPIK Go web and mobile study apps.",
  path: "/privacy",
});

export default function Page() {
  return <Privacy />;
}
