import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import destinations from "@/content/destinations.json";
import { getDestination } from "@/lib/destination-content";

const inPublic = (url: string) => existsSync(path.resolve("public", url.replace(/^\//, "")));

describe("site pictures on the externally hosted live site", () => {
  it("never points a destination at a Lovable-only picture address", () => {
    for (const slug of [...Object.keys(destinations), "vanuatu"]) {
      const { image } = getDestination(slug);
      expect(image, slug).toBeTruthy();
      expect(image, slug).not.toContain("/__l5e/");
    }
  });

  it.each(["sao-tome-and-principe", "sierra-leone"])("shows the supplied license on %s", (slug) => {
    const items = getDestination(slug).licenses?.items ?? [];
    expect(items).toHaveLength(1);
    expect(inPublic(items[0].image!)).toBe(true);
  });

  it("ships the default picture used when a page is shared", () => {
    expect(inPublic("/og-image.jpg")).toBe(true);
  });
});
