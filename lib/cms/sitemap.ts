import { unstable_cache } from "next/cache"

import { cmsConfigured, getCMS, type RoutedContent } from "@/lib/cms/queries"
import { CMS_CACHE_REVALIDATE, CMS_CACHE_TAG } from "@/lib/cms/cache"
import { normalizePath } from "@/lib/cms/paths"

export type SitemapMeta = {
  updatedAt?: string
  skip: boolean
}

async function loadPublishedSitemapMeta(): Promise<Array<[string, SitemapMeta]>> {
  const payload = await getCMS()
  const map = new Map<string, SitemapMeta>()

  for (const collection of ["pages", "posts"] as const) {
    let page = 1
    while (page < 200) {
      const result = await payload.find({
        collection,
        where: { _status: { equals: "published" } },
        limit: 200,
        page,
        depth: 0,
        overrideAccess: false,
        pagination: true,
      })
      for (const doc of result.docs as unknown as RoutedContent["doc"][]) {
        if (typeof doc.path !== "string" || !doc.path) continue
        const meta = doc.meta
        const updated = doc.sourceUpdatedAt || doc.updatedAt
        map.set(normalizePath(doc.path), {
          updatedAt: updated ? String(updated) : undefined,
          skip: Boolean(meta?.noIndex || meta?.excludeFromSitemap),
        })
      }
      if (!result.hasNextPage) break
      page += 1
    }
  }

  return [...map.entries()]
}

const cachedSitemapMeta = unstable_cache(loadPublishedSitemapMeta, ["cms-sitemap-meta"], {
  revalidate: CMS_CACHE_REVALIDATE,
  tags: [CMS_CACHE_TAG],
})

/** Strict CMS sitemap metadata. Throws on database errors so a failed read cannot drop exclusion rules. */
export function getPublishedSitemapMeta(): Promise<Map<string, SitemapMeta>> {
  if (!cmsConfigured()) return Promise.resolve(new Map())
  return cachedSitemapMeta().then((entries) => new Map(entries))
}
