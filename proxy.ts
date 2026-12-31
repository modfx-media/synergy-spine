import { NextResponse, type NextRequest } from "next/server"

import { canonicalBlogPath } from "@/lib/blog-duplicate-redirects"
import { redirectProductionVercelHost } from "@/lib/vercelHostRedirect"

function isPayloadPath(pathname: string): boolean {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/api" ||
    pathname.startsWith("/api/")
  )
}

function isPublicPage(pathname: string): boolean {
  if (isPayloadPath(pathname)) return false
  if (pathname.startsWith("/_next")) return false
  if (pathname.startsWith("/next/preview")) return false
  return !pathname.includes(".")
}

export function proxy(request: NextRequest) {
  const hostRedirect = redirectProductionVercelHost(request)
  if (hostRedirect) return hostRedirect

  const { pathname } = request.nextUrl

  const canonicalBlog = canonicalBlogPath(pathname)
  if (canonicalBlog) {
    const url = new URL(canonicalBlog, request.url)
    url.search = request.nextUrl.search
    return NextResponse.redirect(url, 308)
  }

  if (isPublicPage(pathname) && pathname !== "/" && !pathname.endsWith("/")) {
    // request.nextUrl.clone() re-normalizes the pathname on serialize, silently
    // dropping the appended slash — build a plain URL instead.
    return NextResponse.redirect(new URL(`${pathname}/`, request.url), 308)
  }

  if (isPayloadPath(pathname) && !pathname.endsWith("/") && !pathname.includes(".")) {
    const url = new URL(`${pathname}/`, request.url)
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|map|txt|xml|woff2?|mp4|webm)$).*)",
  ],
}
