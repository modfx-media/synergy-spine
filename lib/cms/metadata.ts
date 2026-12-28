import type { Metadata } from "next"

import { loadRoutedContent } from "@/lib/cms/load"
import {
  applyPublishedTwitterTitle,
  isCmsOnlyBlogPost,
  mergeCmsMetadata,
  mergeCmsOnlyPostHead,
  readCmsSeo,
} from "@/lib/cms/mergeDesigned"
import { cmsConfigured } from "@/lib/cms/queries"
import { withCMS } from "@/lib/cms/safe"
import { rootMetadata } from "@/lib/site-metadata"

/** Pages without their own twitter object inherit the site twitter card, titled from the CMS when published. */
function withSiteTwitter(metadata: Metadata, cmsTitle?: string): Metadata {
  if (metadata.twitter !== undefined) return metadata
  return applyPublishedTwitterTitle({ ...metadata, twitter: rootMetadata.twitter }, cmsTitle)
}

export async function withCMSMetadata(path: string, fallback: Metadata): Promise<Metadata> {
  if (!cmsConfigured()) return withSiteTwitter(fallback)
  return withCMS(async () => {
    const routed = await loadRoutedContent(path)
    if (!routed) return withSiteTwitter(fallback)
    const merged = isCmsOnlyBlogPost(path)
      ? mergeCmsOnlyPostHead(fallback, routed.doc, path)
      : mergeCmsMetadata(fallback, routed.doc)
    return withSiteTwitter(merged, readCmsSeo(routed.doc).title)
  }, withSiteTwitter(fallback))
}
