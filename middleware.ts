// Vercel Edge Middleware — runs before redirects/rewrites/prerender/bot handling.
// Responsibilities:
//   1. Redirect apex → www for ALL requests (including bots), first hop.
//   2. Normalize uppercase paths to lowercase (single-hop 301 where possible
//      by chaining known legacy lowercase paths to their canonical targets).
// Works on any Vercel project (framework-agnostic).

export const config = {
  // Skip static assets and Vercel internals so redirects don't fire for JS/CSS/images.
  matcher: "/((?!_next/|_vercel/|assets/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)",
};

// Known legacy lowercase paths that already have a canonical target.
// Used to collapse "/Malta" → "/golden-visa/malta" in a single 301 hop.
const LEGACY_MAP: Record<string, string> = {
  "/home": "/",
  "/consultation-request": "/contact",
  "/greece": "/golden-visa/greece",
  "/portugal": "/golden-visa/portugal",
  "/hungary": "/golden-visa/hungary",
  "/malta": "/golden-visa/malta",
  "/uae": "/golden-visa/uae",
  "/panama": "/golden-visa/panama",
  "/turkey": "/citizenship-by-investment/turkey",
  "/grenada": "/citizenship-by-investment/grenada",
  "/saint-kitts-nevis": "/citizenship-by-investment/saint-kitts-nevis",
  "/saint-lucia": "/citizenship-by-investment/saint-lucia",
  "/vanuatu": "/citizenship-by-investment/vanuatu",
  "/egypt": "/destinations",
  "/category/country-guides": "/destinations",
  "/category/immigration-news": "/insights",
  "/category/uncategorized": "/resources/blog",
  "/golden-visas": "/golden-visa",
  "/antigua-barbuda": "/citizenship-by-investment/antigua-barbuda",
};

export default function middleware(request: Request): Response | undefined {
  const url = new URL(request.url);

  // 1) apex → www (before anything else, including prerender/bot handling)
  if (url.hostname === "globalfreedomcapital.com") {
    url.hostname = "www.globalfreedomcapital.com";
    return Response.redirect(url.toString(), 301);
  }

  let pathname = url.pathname;

  // 2) Strip trailing slash (except root). Vercel's trailingSlash:false also does
  //    this, but doing it here guarantees a single hop when combined with the
  //    lowercase step below.
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.replace(/\/+$/, "");
  }

  // 3) Lowercase — if any uppercase char, redirect (single hop to canonical
  //    target when the lowercased path is a known legacy alias).
  if (/[A-Z]/.test(pathname)) {
    const lower = pathname.toLowerCase();
    const target = LEGACY_MAP[lower] ?? lower;
    url.pathname = target;
    return Response.redirect(url.toString(), 301);
  }

  // 4) If we only stripped a trailing slash, emit the 301 now.
  if (pathname !== url.pathname) {
    url.pathname = pathname;
    return Response.redirect(url.toString(), 301);
  }

  return undefined;
}
