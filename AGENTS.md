# Project architecture
- Client-supplied destination content lives separately from the Sanity-generated snapshot and is merged by the destination content accessor, so content refreshes cannot erase programs not yet maintained in Studio.
- The live domain is hosted on Vercel, not Lovable, so `/__l5e/` asset addresses return 404 there: keep site pictures in `src/assets` (imported) or `public`, never as `.asset.json` pointers.
- Destination fields Sanity does not model (such as licenses) live in their own content file and are attached by the destination content accessor, so snapshot refreshes cannot drop them.
- `vercel.json` sends a strict Content-Security-Policy with no inline scripts: put startup scripts in `public`, and add any new outside service (scripts, pictures, embeds, requests) to the matching directive or the live site blocks it while the preview still works.
- Text from Sanity is rendered through `ArticleBody` and structured data through `toJsonLd`, never as raw HTML, so Studio access cannot run code in visitors' browsers.
- `scripts/content-guard.mjs` keeps the committed content snapshot when Sanity is unreachable or loses entries, so a content accident cannot take pages down.
- Pages put their content in `<main id="main-content" tabIndex={-1}>` between Header and Footer; the skip link and page-change focus depend on it.
- Visitor contact, newsletter and unsubscribe requests use native mailto links, not Supabase; preserve historical enquiry records when retiring the integration.
