// Protects the live site from accidental or malicious changes in Sanity:
// a wiped or half-deleted dataset must not take pages down with it.

/** Turns any slug into a safe, lowercase web address part. */
export function safeSlug(slug) {
  return String(slug ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Keeps the previous list when the new one is empty or lost more than half its entries. */
export function guardList(next, previous, label, warn = console.warn) {
  const before = previous?.length ?? 0;
  if (before > 0 && next.length < before / 2) {
    warn(`[fetch-content] ${label}: only ${next.length} of ${before} entries came back; keeping the saved copy`);
    return previous;
  }
  return next;
}

/** Destination pages are fixed web addresses, so each one keeps its last good copy and picture. */
export function guardDestinations(next, previous, warn = console.warn) {
  const result = { ...next };
  for (const [slug, saved] of Object.entries(previous ?? {})) {
    if (!result[slug]?.country) {
      warn(`[fetch-content] destination "${slug}" is missing in Sanity; keeping the saved copy`);
      result[slug] = saved;
    } else if (!result[slug].image) {
      warn(`[fetch-content] destination "${slug}" has no picture in Sanity; keeping the saved one`);
      result[slug] = { ...result[slug], image: saved.image, imageAlt: saved.imageAlt };
    }
  }
  return result;
}
