import type { Metadata } from "next";
import { WordsByIndustry } from "../../../../views/Vocab";
import { pageMetadata } from "../../../../lib/seo";
import { INDUSTRY_TAGS } from "../../../../types";

const LABELS: Record<string, string> = {
  all: "All Korean Vocabulary",
  chemicals: "Chemicals Industry Korean Vocabulary",
  metals: "Metals & Manufacturing Korean Vocabulary",
  food: "Food Processing Korean Vocabulary",
  electronics: "Electronics Industry Korean Vocabulary",
  "workplace-safety": "Workplace Safety Korean Vocabulary",
  general: "General Everyday Korean Vocabulary",
  construction: "Construction Korean Vocabulary",
  agriculture: "Agriculture Korean Vocabulary",
  fishery: "Fishery Korean Vocabulary",
};

export function generateStaticParams() {
  return [{ tag: "all" }, ...INDUSTRY_TAGS.map((tag) => ({ tag }))];
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag } = await params;
  const label = LABELS[tag] ?? "Korean Vocabulary";
  return pageMetadata({
    title: `${label} — EPS-TOPIK`,
    description: `Study and search ${label.toLowerCase()} with English and Khmer translations, example sentences, and audio.`,
    path: `/lessons/words/${tag}`,
  });
}

export default async function Page({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  return <WordsByIndustry tag={tag} />;
}
