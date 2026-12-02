import { NextResponse, type NextRequest } from "next/server"

/** Canonical production origin. Used only for the exact synergy-spine.vercel.app host. */
export const CANONICAL_ORIGIN = "https://synergyspineandnerve.com"

/** Production Vercel deployment host only. Preview hosts (*.vercel.app with a suffix) must not match. */
export const PRODUCTION_VERCEL_HOST = "synergy-spine.vercel.app"

export function hostnameFromHostHeader(host: string | null | undefined): string {
  if (typeof host !== "string" || host.length === 0) return ""
  const trimmed = host.trim()
  const withoutPort = trimmed.charAt(0) === "["
    ? trimmed
    : trimmed.split(":")[0]
  return withoutPort.toLowerCase()
}

export function isProductionVercelHost(host: string | null | undefined): boolean {
  return hostnameFromHostHeader(host) === PRODUCTION_VERCEL_HOST
}

export function canonicalUrlForRequest(request: NextRequest): string {
  const pathname = request.nextUrl.pathname || "/"
  const search = request.nextUrl.search || ""
  return `${CANONICAL_ORIGIN}${pathname}${search}`
}

/** 301 synergy-spine.vercel.app → https://synergyspineandnerve.com + same path. Preview deployments are untouched. */
export function redirectProductionVercelHost(request: NextRequest): NextResponse | null {
  const host = request.headers.get("host") || request.nextUrl.hostname
  if (!isProductionVercelHost(host)) return null
  return NextResponse.redirect(canonicalUrlForRequest(request), 301)
}
