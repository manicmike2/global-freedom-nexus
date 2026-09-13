# Fix: new Sanity articles not appearing on the site or in SEO

## What's actually happening

Verified against your live Sanity dataset:

- Sanity has **17** blog posts. The site's stored copy of the content has **16** — the newest one, "The Quiet Exodus: Americans Are Seeking Options, Not Necessarily the Exit", is missing.
- The sitemap lists only **15** article links, so the two most recent articles are invisible to Google even once they publish.
- The two newest articles have **no publish date** set in Sanity. The site sorts and labels articles by publish date, so they sort unpredictably and show a blank date.

The site does not read Sanity live — it takes a snapshot of the content each time the site is rebuilt, so pages stay fast and fully readable by Google. That snapshot is currently out of date, and the sitemap is maintained by hand instead of being generated, so it drifts every time an article is added.

## The fix

1. **Refresh the content snapshot** so all 17 articles (including "The Quiet Exodus") appear on the blog and Insights pages, each with its own page, title, description and canonical link.
2. **Generate the sitemap automatically at build time** from the article list plus the fixed pages, instead of the hand-maintained file. New articles then enter the sitemap by themselves — no more drift.
3. **Handle missing publish dates**: fall back to the article's creation/update date so ordering is correct and no article shows a blank date.
4. **Make future articles appear without developer work**: confirm/attach the Sanity publish webhook so adding an article in Studio triggers a rebuild, and the article goes live within minutes.

## Technical notes

- `scripts/fetch-content.mjs` runs before `vite build`; re-run it to rewrite `src/content/articles.json` (and destinations/pages/FAQ). Add `coalesce(publishedAt, _createdAt)` for the date and for `order()`.
- Replace the static `public/sitemap.xml` with a build step (`scripts/generate-sitemap.mjs`, run after the content fetch) that emits `dist/sitemap.xml` from `src/routes-list.ts` — that list already derives `/insights/:slug` from `articles.json`, so article routes, prerendered HTML and sitemap stay in one source of truth. Keep the `https://www.globalfreedomcapital.com` host and `lastmod` from Sanity `_updatedAt`.
- Prerendering (`scripts/prerender.mjs`) already loops over `prerenderRoutes`, so the new articles get static HTML automatically once the snapshot refreshes.
- Sanity → deploy webhook: verify the deploy hook exists in the Sanity project; if not, I'll note the exact steps for you to add it (that part is done in the Sanity and hosting dashboards, not in code).

## After deploy

Re-submit the sitemap in Search Console so Google picks up the new article URLs.
