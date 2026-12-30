import { unstable_rethrow } from "next/navigation"

/**
 * Wrap a cached CMS read with a designed static fallback.
 *
 * - The inner `fn` is expected to be (or contain) an `unstable_cache` / fetch
 *   call that **throws** on failure so Next.js keeps the stale last-good data
 *   in the data cache during background revalidation.
 * - On a caught error we first call `unstable_rethrow` so internal signals
 *   (notFound, redirect, dynamic usage) still propagate correctly.
 * - We then log once and return the designed fallback **without** any dynamic
 *   API (connection, headers, cookies, noStore), so a failed
 *   read never switches a route from static to dynamic and never 500s a page
 *   that has designed content.
 */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    unstable_rethrow(error)
    console.error("[cms]", error)
    return fallback
  }
}
