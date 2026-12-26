// Blog articles are now sourced from Sanity. The build-time snapshot
// (scripts/fetch-content.mjs) writes src/content/articles.json, which this
// module re-exports through the existing `Article` interface and helpers so
// the rest of the app is unchanged.
import data from "@/content/articles.json";

export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  cluster: string;
  content: string;
  /** Cover photo URL on the Sanity CDN, present only when one was added in Studio. */
  image?: string;
  imageAlt?: string;
}

/** Sized cover photo URL; pass a format when the consumer cannot negotiate one (link previews). */
export function coverImageUrl(image: string, width: number, format?: "jpg"): string {
  return `${image}?w=${width}&q=80&fit=max&${format ? `fm=${format}` : "auto=format"}`;
}

const OTHER = "More Insights";

// Normalise so articles created in Sanity without a category/cluster/read time
// still render correctly and are never hidden from the Insights page.
export const articles: Article[] = (data as Article[]).map((a) => ({
  ...a,
  cluster: a.cluster?.trim() || OTHER,
  category: a.category?.trim() || (a.cluster?.trim() || "Insight"),
  readTime: a.readTime?.trim() || "5 min",
}));

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

// Preferred display order; any other cluster found in Sanity is appended,
// with the catch-all group last, so every article always appears.
const PREFERRED = [
  "Citizenship by Investment",
  "Golden Visas",
  "Second Citizenship for Americans",
  "Global Mobility Strategy",
];

const found = Array.from(new Set(articles.map((a) => a.cluster)));
const orderedClusters = [
  ...PREFERRED.filter((c) => found.includes(c)),
  ...found.filter((c) => !PREFERRED.includes(c) && c !== OTHER).sort(),
  ...(found.includes(OTHER) ? [OTHER] : []),
];

export const topicClusters = orderedClusters.map((cluster) => ({
  cluster,
  articles: articles.filter((a) => a.cluster === cluster),
}));
