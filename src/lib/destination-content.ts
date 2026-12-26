// Destination content sourced from Sanity via the build-time snapshot
// (scripts/fetch-content.mjs -> src/content/destinations.json).
import destinations from "@/content/destinations.json";
import vanuatu from "@/content/vanuatu.json";
import type { DestinationPageData } from "@/components/DestinationPageTemplate";

// Client-supplied programs stay separate so Sanity snapshot refreshes cannot erase them.
const map = { ...destinations, vanuatu } as Record<string, DestinationPageData>;

export function getDestination(slug: string): DestinationPageData {
  const d = map[slug];
  if (!d) throw new Error(`Unknown destination slug: "${slug}"`);
  return d;
}
