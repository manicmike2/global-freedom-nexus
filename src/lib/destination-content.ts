// Destination content sourced from Sanity via the build-time snapshot
// (scripts/fetch-content.mjs -> src/content/destinations.json).
import destinations from "@/content/destinations.json";
import licenses from "@/content/destination-licenses.json";
import vanuatu from "@/content/vanuatu.json";
import vanuatuImage from "@/assets/dest-vanuatu.jpg";
import type { DestinationPageData } from "@/components/DestinationPageTemplate";

// Client-supplied programs stay separate so Sanity snapshot refreshes cannot erase them.
const map = {
  ...destinations,
  vanuatu: { ...vanuatu, image: vanuatuImage },
} as Record<string, DestinationPageData>;

// Licenses are not modelled in Sanity, so they are attached here for the same reason.
const licenseMap = licenses as Record<string, DestinationPageData["licenses"]>;

export function getDestination(slug: string): DestinationPageData {
  const d = map[slug];
  if (!d) throw new Error(`Unknown destination slug: "${slug}"`);
  const destinationLicenses = licenseMap[slug];
  return destinationLicenses ? { ...d, licenses: destinationLicenses } : d;
}
