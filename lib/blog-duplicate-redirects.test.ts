import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

import { mergeBlogPosts } from "./cms/blog-index"
import type { BlogPost } from "./blog-posts"
import {
  BLOG_DUPLICATE_REDIRECTS,
  blogDuplicateRedirects,
  canonicalBlogPath,
  canonicalBlogSlug,
  isRedirectedBlogSlug,
} from "./blog-duplicate-redirects"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

function post(slug: string, isoDate = "2026-10-20"): BlogPost {
  return {
    slug,
    title: slug,
    excerpt: slug,
    category: "Chiropractic Care",
    date: "October 20, 2026",
    isoDate,
    readTime: "6 min read",
    featureImage: null,
  }
}

test("duplicate CMS slugs map to the kept repo slugs", () => {
  assert.equal(
    canonicalBlogSlug("headache-habits-migraine-doctor-can-fix"),
    "stop-daily-triggers-with-a-migraine-specialist-nearby",
  )
  assert.equal(
    canonicalBlogSlug("reclaim-weekend-hikes-with-a-sciatica-doctor"),
    "weekend-hiking-relief-with-a-sciatica-doctor-nearby",
  )
  assert.equal(
    canonicalBlogSlug("neck-pain-friendly-car-setup-in-rio-rancho"),
    "set-up-your-car-to-reduce-neck-pain-in-rio-rancho",
  )
  assert.equal(
    canonicalBlogSlug("hidden-neck-injury-after-rio-rancho-car-accident"),
    "delayed-neck-pain-after-car-accidents-in-rio-rancho",
  )
  assert.equal(canonicalBlogSlug("stop-daily-triggers-with-a-migraine-specialist-nearby"), null)
  assert.equal(isRedirectedBlogSlug("headache-habits-migraine-doctor-can-fix"), true)
  assert.equal(isRedirectedBlogSlug("stop-daily-triggers-with-a-migraine-specialist-nearby"), false)
})

test("canonicalBlogPath accepts slash and no-slash duplicate URLs", () => {
  assert.equal(
    canonicalBlogPath("/blog/headache-habits-migraine-doctor-can-fix"),
    "/blog/stop-daily-triggers-with-a-migraine-specialist-nearby/",
  )
  assert.equal(
    canonicalBlogPath("/blog/headache-habits-migraine-doctor-can-fix/"),
    "/blog/stop-daily-triggers-with-a-migraine-specialist-nearby/",
  )
  assert.equal(canonicalBlogPath("/blog/stop-daily-triggers-with-a-migraine-specialist-nearby/"), null)
  assert.equal(canonicalBlogPath("/blog/page/2/"), null)
})

test("mergeBlogPosts drops redirected CMS duplicates and keeps the repo article", () => {
  const fallback = [
    post("stop-daily-triggers-with-a-migraine-specialist-nearby"),
    post("weekend-hiking-relief-with-a-sciatica-doctor-nearby", "2026-10-13"),
  ]
  const cms = [
    post("headache-habits-migraine-doctor-can-fix"),
    post("reclaim-weekend-hikes-with-a-sciatica-doctor", "2026-10-11"),
    post("neuropathy-treatment-chiropractic-care", "2026-10-01"),
  ]
  const merged = mergeBlogPosts(fallback, cms)
  assert.deepEqual(
    merged.map((item) => item.slug),
    [
      "stop-daily-triggers-with-a-migraine-specialist-nearby",
      "weekend-hiking-relief-with-a-sciatica-doctor-nearby",
      "neuropathy-treatment-chiropractic-care",
    ],
  )
})

test("next.config, proxy, sitemap, and the blog page use the duplicate redirect map", () => {
  const nextConfig = readFileSync(path.join(root, "next.config.ts"), "utf8")
  const proxy = readFileSync(path.join(root, "proxy.ts"), "utf8")
  const sitemap = readFileSync(path.join(root, "app/sitemap.ts"), "utf8")
  const blogPage = readFileSync(path.join(root, "app/(site)/blog/[slug]/page.tsx"), "utf8")
  const merge = readFileSync(path.join(root, "lib/cms/blog-index.ts"), "utf8")

  assert.match(nextConfig, /blogDuplicateRedirects/)
  assert.match(proxy, /canonicalBlogPath/)
  assert.match(sitemap, /canonicalBlogPath|isRedirectedBlogSlug/)
  assert.match(blogPage, /permanentRedirect/)
  assert.match(blogPage, /canonicalBlogSlug/)
  assert.match(merge, /isRedirectedBlogSlug/)

  const redirects = blogDuplicateRedirects()
  assert.equal(redirects.length, Object.keys(BLOG_DUPLICATE_REDIRECTS).length * 2)
  for (const rule of redirects) {
    assert.equal(rule.permanent, true)
    assert.match(rule.destination, /^\/blog\/.+\/$/)
  }
})
