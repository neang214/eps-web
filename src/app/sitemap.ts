import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";
import { INDUSTRY_TAGS } from "../types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{ path: string; priority: number }> = [
    { path: "/", priority: 1.0 },
    { path: "/lessons", priority: 0.9 },
    { path: "/practice", priority: 0.9 },
    { path: "/exam", priority: 0.9 },
    { path: "/lessons/hangul", priority: 0.85 },
    { path: "/lessons/numbers", priority: 0.85 },
    { path: "/lessons/words", priority: 0.85 },
    { path: "/lessons/grammar", priority: 0.85 },
    { path: "/lessons/situations", priority: 0.8 },
    { path: "/lessons/interview", priority: 0.85 },
    { path: "/lessons/words/review", priority: 0.7 },
    { path: "/lessons/words/all", priority: 0.75 },
    ...INDUSTRY_TAGS.map((tag) => ({ path: `/lessons/words/${tag}`, priority: 0.75 })),
    { path: "/lessons/grammar/quiz", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/privacy", priority: 0.5 },
  ];

  return staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
