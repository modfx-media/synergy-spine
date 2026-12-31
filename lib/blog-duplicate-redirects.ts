/**
 * Payload CMS copies of repo blog articles that were published under a second slug.
 * Keep the repo URL; permanently redirect the CMS slug to it.
 *
 * CMS post IDs (still published until unpublished in admin):
 * 34, 32, 28, 26.
 */
export const BLOG_DUPLICATE_REDIRECTS: Readonly<Record<string, string>> = {
  "headache-habits-migraine-doctor-can-fix":
    "stop-daily-triggers-with-a-migraine-specialist-nearby",
  "reclaim-weekend-hikes-with-a-sciatica-doctor":
    "weekend-hiking-relief-with-a-sciatica-doctor-nearby",
  "neck-pain-friendly-car-setup-in-rio-rancho":
    "set-up-your-car-to-reduce-neck-pain-in-rio-rancho",
  "hidden-neck-injury-after-rio-rancho-car-accident":
    "delayed-neck-pain-after-car-accidents-in-rio-rancho",
}

export function canonicalBlogSlug(slug: string): string | null {
  return BLOG_DUPLICATE_REDIRECTS[slug] ?? null
}

export function isRedirectedBlogSlug(slug: string | null | undefined): boolean {
  return Boolean(slug && slug in BLOG_DUPLICATE_REDIRECTS)
}

/** Canonical public path (`/blog/:kept/`) for a duplicate blog URL, or null. */
export function canonicalBlogPath(pathname: string): string | null {
  const trimmed = pathname.split("?")[0]?.split("#")[0] ?? ""
  const parts = trimmed.split("/").filter(Boolean)
  if (parts.length !== 2 || parts[0] !== "blog" || parts[1] === "page") return null
  const canonical = canonicalBlogSlug(parts[1] ?? "")
  return canonical ? `/blog/${canonical}/` : null
}

export function blogDuplicateRedirects(): Array<{
  source: string
  destination: string
  permanent: true
}> {
  return Object.entries(BLOG_DUPLICATE_REDIRECTS).flatMap(([from, to]) => [
    {
      source: `/blog/${from}`,
      destination: `/blog/${to}/`,
      permanent: true as const,
    },
    {
      source: `/blog/${from}/`,
      destination: `/blog/${to}/`,
      permanent: true as const,
    },
  ])
}
