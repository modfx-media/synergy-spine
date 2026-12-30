import { unstable_rethrow } from "next/navigation"
import { connection } from "next/server"

/** True while `next build` is prerendering. Fallback HTML may be stored then so the build can finish. */
export function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build"
}

/**
 * Serve designed fallback content without writing it into the ISR cache.
 * `connection()` opts this render into request-time work. During ISR background
 * regeneration that fails the regeneration, so Next keeps the last good page.
 * `next build` skips `connection()` so an unreachable database still produces a
 * successful static build; those fallback pages keep the route `revalidate`
 * (3600s) and the existing on-demand revalidation hooks.
 */
export async function serveUncachedFallback<T>(fallback: T): Promise<T> {
  if (!isProductionBuild()) {
    await connection()
  }
  return fallback
}

export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    unstable_rethrow(error)
    console.error("[cms]", error)
    return serveUncachedFallback(fallback)
  }
}
