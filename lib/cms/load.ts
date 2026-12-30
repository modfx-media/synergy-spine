import { draftMode } from "next/headers"
import { unstable_cache } from "next/cache"
import { cache } from "react"

import { cmsConfigured, queryRoutedContentByPath, type RoutedContent } from "@/lib/cms/queries"
import { CMS_CACHE_REVALIDATE, CMS_CACHE_TAG } from "@/lib/cms/cache"

const cachedPublishedRoutedContent = unstable_cache(
  (path: string) => queryRoutedContentByPath(path, false),
  ["cms-routed-content"],
  { revalidate: CMS_CACHE_REVALIDATE, tags: [CMS_CACHE_TAG] },
)

/**
 * Published doc on the public site. Draft versions only when preview mode is on.
 * Throws on CMS/database errors so a lookup failure is not treated as "not found".
 * A successful query with no document still returns null.
 */
export const loadRoutedContent = cache(async (path: string): Promise<RoutedContent | null> => {
  if (!cmsConfigured()) return null
  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {
    draft = false
  }
  if (draft) return queryRoutedContentByPath(path, true)
  return cachedPublishedRoutedContent(path)
})
