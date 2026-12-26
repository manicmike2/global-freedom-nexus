import { describe, expect, it } from "vitest";
import middleware from "../../middleware";
import vercel from "../../vercel.json";
import { getDestination } from "@/lib/destination-content";
import { getDestinationPath } from "@/lib/destinations";
import { prerenderRoutes } from "@/routes-list";

const route = "/citizenship-by-investment/vanuatu";

describe("Vanuatu destination integration", () => {
  it("resolves the supplied program and includes it in static rendering", () => {
    expect(getDestinationPath("Vanuatu")).toBe(route);
    expect(getDestination("vanuatu").canonicalPath).toBe(route);
    expect(prerenderRoutes).toContain(route);
    expect(getDestination("vanuatu").investmentOptions.map(option => option.amount)).toEqual(["From $135,000", "From $165,000"]);
  });

  it("redirects the legacy Vanuatu URL to its program rather than the directory", () => {
    expect(vercel.redirects.find(rule => rule.source === "/vanuatu")?.destination).toBe(route);
    const response = middleware(new Request("https://www.globalfreedomcapital.com/Vanuatu/?ref=test"));
    expect(response?.status).toBe(301);
    expect(response?.headers.get("location")).toBe(`https://www.globalfreedomcapital.com${route}?ref=test`);
  });

  it("leaves the canonical Vanuatu page available to crawlers", () => {
    expect(middleware(new Request(`https://www.globalfreedomcapital.com${route}`, { headers: { "user-agent": "Googlebot" } }))).toBeUndefined();
  });
});