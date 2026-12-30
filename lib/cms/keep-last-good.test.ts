import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

import { fetchLiveGoogleReviews } from "../google-reviews"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")

function source(relative: string): string {
  return readFileSync(path.join(root, relative), "utf8")
}

/** Recursively collect all .ts/.tsx files under `dir` (relative to root). */
function walkSourceFiles(dir: string): string[] {
  const abs = path.join(root, dir)
  const results: string[] = []
  try {
    const entries = readdirSync(abs, { withFileTypes: true })
    for (const entry of entries) {
      const rel = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        results.push(...walkSourceFiles(rel))
      } else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) {
        results.push(rel)
      }
    }
  } catch {
    // directory may not exist – skip silently
  }
  return results
}

// ── Test 1: No source file calls connection() or serveUncachedFallback ──────

test("no source file under app/(site), app/sitemap.ts, lib, or components calls connection() or serveUncachedFallback", () => {
  const dirs = ["app/(site)", "lib", "components"]
  const allFiles: string[] = []
  for (const dir of dirs) {
    allFiles.push(...walkSourceFiles(dir))
  }
  // Also include app/sitemap.ts explicitly
  allFiles.push("app/sitemap.ts")

  const offenders: string[] = []
  for (const file of allFiles) {
    const src = source(file)
    if (/connection\(\)/.test(src)) {
      offenders.push(`${file}: connection()`)
    }
    if (/serveUncachedFallback/.test(src)) {
      offenders.push(`${file}: serveUncachedFallback`)
    }
  }

  assert.deepEqual(offenders, [], `Found forbidden calls:\n${offenders.join("\n")}`)
})

// ── Test 2: lib/cms/safe.ts does not import from "next/server" ──────────────

test("lib/cms/safe.ts does not import from next/server", () => {
  const safe = source("lib/cms/safe.ts")
  assert.doesNotMatch(safe, /from\s+["']next\/server["']/)
})

// ── Test 3: Cached reads still throw on failure ─────────────────────────────

test("cached CMS, sitemap, ranked, blob, and Places reads throw instead of returning fallbacks", () => {
  // Google reviews: unstable_cache, Places timeout, throws, Blob snapshot
  const reviews = source("lib/google-reviews.ts")
  assert.match(reviews, /unstable_cache/)
  assert.match(reviews, /AbortSignal\.timeout\(PLACES_TIMEOUT_MS\)/)
  assert.match(reviews, /throw new Error/)
  assert.match(reviews, /cache\/google-reviews-last-good\.json/)

  // CMS load: uses cachedPublishedRoutedContent, not withCMS
  const load = source("lib/cms/load.ts")
  assert.doesNotMatch(load, /withCMS/)
  assert.match(load, /cachedPublishedRoutedContent/)

  // Sitemap meta: uses cachedSitemapMeta, not withCMS
  const sitemapMeta = source("lib/cms/sitemap.ts")
  assert.doesNotMatch(sitemapMeta, /withCMS/)
  assert.match(sitemapMeta, /cachedSitemapMeta/)

  // Sitemap route: Promise.allSettled, no "throw error"
  const sitemap = source("app/sitemap.ts")
  assert.match(sitemap, /getSiteBlogPostsStrict/)
  assert.match(sitemap, /getPublishedSitemapMeta/)
  assert.match(sitemap, /Promise\.allSettled/)
  assert.doesNotMatch(sitemap, /throw error/)
  assert.doesNotMatch(sitemap, /getSiteBlogPosts\(\)\.catch/)

  // Ranked posts: throws on failure
  const posts = source("lib/ranked/posts.ts")
  assert.match(posts, /throw err/)
  assert.match(posts, /failed to load content calendar/)
  assert.match(posts, /article HTML missing/)

  // Google docs: throws on failure
  const docs = source("lib/ranked/google-doc.ts")
  assert.match(docs, /throw new Error\(`\[ranked\] Google Doc export/)

  // Published posts: BlobNotFoundError handling + strict variant
  const published = source("lib/cms/published-posts.ts")
  assert.match(published, /if \(!\(error instanceof BlobNotFoundError\)\) throw error/)
  assert.match(published, /getSiteBlogPostsStrict/)

  // Cover blob: BlobNotFoundError handling
  const blobCover = source("lib/ranked/cover.ts")
  assert.match(blobCover, /if \(!\(err instanceof BlobNotFoundError\)\) throw err/)

  // Catch-all route: loadRoutedContent + notFound()
  const catchAll = source("app/(site)/[...path]/page.tsx")
  assert.match(catchAll, /loadRoutedContent/)
  assert.match(catchAll, /notFound\(\)/)

  // Blog page: throws when cmsError and no data
  const blog = source("app/(site)/blog/[slug]/page.tsx")
  assert.match(blog, /if \(cmsError && !data\) throw cmsError/)
  assert.doesNotMatch(blog, /withCMS\(\(\) => getCMSBlogPost/)
})

// ── Test 4: Places live fetch throws on missing credentials, HTTP failure, and missing count ──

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
