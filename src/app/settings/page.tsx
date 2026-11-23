import type { Metadata } from "next";
import SettingsPage from "../../views/Settings";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Settings & Offline Content",
  description: "Change interface language (English / Khmer), dark mode, text size, backup/restore progress, and offline content.",
  path: "/settings",
});

export default function Page() {
  return <SettingsPage />;
}
