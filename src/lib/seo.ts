import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eps-prep.pages.dev";
export const SITE_NAME = "EPS TOPIK: Korean Exam Prep";
export const SITE_TITLE = "EPS TOPIK: Korean Exam Prep — CBT & UBT Practice, Vocab & Mock Tests";
export const SITE_DESCRIPTION =
  "Free bilingual (English & Khmer) EPS-TOPIK Korean exam preparation: Hangul, Korean numbers, industry vocabulary with audio, grammar lessons, CBT & UBT practice sets, timed mock exams, and Skill Test & Interview prep.";

export const DEFAULT_KEYWORDS = [
  "EPS-TOPIK",
  "EPS TOPIK",
  "EPS TOPIK: Korean Exam Prep",
  "EPS Prep",
  "EPS Study",
  "Korean Exam Prep",
  "EPS-TOPIK CBT",
  "EPS-TOPIK UBT",
  "EPS-TOPIK Mock Exam",
  "EPS-TOPIK Practice",
  "EPS-TOPIK Khmer",
  "EPS-TOPIK Cambodia",
  "EPS-TOPIK Vocabulary",
  "EPS-TOPIK Grammar",
  "EPS Skill Test Interview",
  "រៀនភាសាកូរ៉េ EPS-TOPIK",
];

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  return {
    title,
    description,
    keywords: [...DEFAULT_KEYWORDS, ...keywords],
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: "/icon.png", width: 512, height: 512, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/icon.png"],
    },
  };
}
