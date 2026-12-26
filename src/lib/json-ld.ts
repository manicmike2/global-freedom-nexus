/** Serialises structured data so text inside it can never close the script tag it sits in. */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
