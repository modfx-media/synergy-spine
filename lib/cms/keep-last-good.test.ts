import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

import { fetchLiveGoogleReviews } from "../google-reviews"
import { isProductionBuild } from "./safe"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")

function source(relative: string): string {
  return readFileSync(path.join(root, relative), "utf8")
}

test("fallback helper calls connection() outside next build", () => {
  const safe = source("lib/cms/safe.ts")
  assert.match(safe, /await connection\(\)/)
  assert.match(safe, /phase-production-build/)
  assert.match(safe, /serveUncachedFallback/)
  assert.equal(isProductionBuild(), process.env.NEXT_PHASE === "phase-production-build")
})

test("cached CMS, sitemap, ranked, blob, and Places reads throw instead of returning fallbacks", () => {
  const reviews = source("lib/google-reviews.ts")
  assert.match(reviews, /unstable_cache/)
  assert.match(reviews, /AbortSignal\.timeout\(PLACES_TIMEOUT_MS\)/)
  assert.match(reviews, /throw new Error/)
  assert.match(reviews, /serveUncachedFallback\(fallbackPayload\(\)\)/)
  assert.doesNotMatch(reviews, /if \(!response\.ok \|\| data\.error\) \{\s*console\.error[\s\S]*return fallbackPayload/)

  const load = source("lib/cms/load.ts")
  assert.doesNotMatch(load, /withCMS/)
  assert.match(load, /cachedPublishedRoutedContent/)

  const sitemapMeta = source("lib/cms/sitemap.ts")
  assert.doesNotMatch(sitemapMeta, /withCMS/)
  assert.match(sitemapMeta, /cachedSitemapMeta/)

  const sitemap = source("app/sitemap.ts")
  assert.match(sitemap, /getSiteBlogPostsStrict/)
  assert.match(sitemap, /getPublishedSitemapMeta/)
  assert.match(sitemap, /throw error/)
  assert.doesNotMatch(sitemap, /getSiteBlogPosts\(\)\.catch/)

  const posts = source("lib/ranked/posts.ts")
  assert.match(posts, /throw err/)
  assert.match(posts, /failed to load content calendar/)
  assert.match(posts, /throw err/)
  assert.match(posts, /article HTML missing/)

  const docs = source("lib/ranked/google-doc.ts")
  assert.match(docs, /throw new Error\(`\[ranked\] Google Doc export/)

  const published = source("lib/cms/published-posts.ts")
  assert.match(published, /if \(!\(error instanceof BlobNotFoundError\)\) throw error/)
  assert.match(published, /getSiteBlogPostsStrict/)

  const blobCover = source("lib/ranked/cover.ts")
  assert.match(blobCover, /if \(!\(err instanceof BlobNotFoundError\)\) throw err/)

  const catchAll = source("app/(site)/[...path]/page.tsx")
  assert.match(catchAll, /loadRoutedContent/)
  assert.match(catchAll, /notFound\(\)/)

  const blog = source("app/(site)/blog/[slug]/page.tsx")
  assert.match(blog, /if \(!data\) throw cmsError/)
  assert.doesNotMatch(blog, /withCMS\(\(\) => getCMSBlogPost/)
})

test("Places live fetch throws on missing credentials, HTTP failure, and missing count", async () => {
  const originalFetch = globalThis.fetch
  const originalKey = process.env.GOOGLE_PLACES_API_KEY
  const originalAlt = process.env.GOOGLE_API_KEY
  const originalPlace = process.env.GOOGLE_PLACE_ID

  try {
    delete process.env.GOOGLE_PLACES_API_KEY
    delete process.env.GOOGLE_API_KEY
    await assert.rejects(() => fetchLiveGoogleReviews(), /credentials are not configured/)

    process.env.GOOGLE_PLACES_API_KEY = "test-key"
    process.env.GOOGLE_PLACE_ID = "ChIJRRy3B_RwIocRQU5yc89u0Wg"

    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ error: { message: "nope" } }), {
        status: 500,
        headers: { "content-type": "application/json" },
      })) as typeof fetch
    await assert.rejects(() => fetchLiveGoogleReviews(), /nope/)

    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ rating: 4.9, reviews: [] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })) as typeof fetch
    await assert.rejects(() => fetchLiveGoogleReviews(), /review count/)
  } finally {
    globalThis.fetch = originalFetch
    if (originalKey === undefined) delete process.env.GOOGLE_PLACES_API_KEY
    else process.env.GOOGLE_PLACES_API_KEY = originalKey
    if (originalAlt === undefined) delete process.env.GOOGLE_API_KEY
    else process.env.GOOGLE_API_KEY = originalAlt
    if (originalPlace === undefined) delete process.env.GOOGLE_PLACE_ID
    else process.env.GOOGLE_PLACE_ID = originalPlace
  }
})
