import type { Metadata } from "next";
import { More } from "../../views/Info";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Menu",
  description: "Settings, mistakes notebook, about, and privacy policy.",
  path: "/more",
});

export default function Page() {
  return <More />;
}
