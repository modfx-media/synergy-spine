import assert from "node:assert/strict"
import test from "node:test"
import { NextRequest } from "next/server"

import {
  CANONICAL_ORIGIN,
  canonicalUrlForRequest,
  hostnameFromHostHeader,
  isProductionVercelHost,
  redirectProductionVercelHost,
} from "./vercelHostRedirect"

function request(url: string, host?: string) {
  const headers = new Headers()
  if (typeof host === "string") headers.set("host", host)
  return new NextRequest(url, { headers })
}

test("hostnameFromHostHeader strips a port and lowercases", () => {
  assert.equal(hostnameFromHostHeader("synergy-spine.vercel.app:443"), "synergy-spine.vercel.app")
  assert.equal(hostnameFromHostHeader("Synergy-Spine.Vercel.App"), "synergy-spine.vercel.app")
  assert.equal(hostnameFromHostHeader(""), "")
  assert.equal(hostnameFromHostHeader(null), "")
})

test("isProductionVercelHost matches only the exact production host", () => {
  assert.equal(isProductionVercelHost("synergy-spine.vercel.app"), true)
  assert.equal(isProductionVercelHost("synergy-spine.vercel.app:443"), true)
  assert.equal(isProductionVercelHost("SYNERGY-SPINE.VERCEL.APP"), true)
  assert.equal(isProductionVercelHost("synergy-spine-git-main-modfx-media.vercel.app"), false)
  assert.equal(isProductionVercelHost("synergy-spine-abc123.vercel.app"), false)
  assert.equal(isProductionVercelHost("synergyspineandnerve.com"), false)
  assert.equal(isProductionVercelHost("www.synergyspineandnerve.com"), false)
  assert.equal(isProductionVercelHost("www.synergy-spine.vercel.app"), false)
})

test("canonicalUrlForRequest keeps the path and query", () => {
  const req = request("https://synergy-spine.vercel.app/contact-us/?ref=gsc")
  assert.equal(
    canonicalUrlForRequest(req),
    `${CANONICAL_ORIGIN}/contact-us/?ref=gsc`,
  )
})

test("redirectProductionVercelHost 301s the production Vercel host and preserves the path", () => {
  const req = request("https://synergy-spine.vercel.app/schedule/", "synergy-spine.vercel.app")
  const res = redirectProductionVercelHost(req)
  assert.ok(res)
  assert.equal(res!.status, 301)
  assert.equal(res!.headers.get("location"), `${CANONICAL_ORIGIN}/schedule/`)
})

test("redirectProductionVercelHost does not touch preview deployments or the canonical host", () => {
  const preview = request(
    "https://synergy-spine-git-fix-lead-tracking.vercel.app/booking/",
    "synergy-spine-git-fix-lead-tracking.vercel.app",
  )
  assert.equal(redirectProductionVercelHost(preview), null)

  const canonical = request("https://synergyspineandnerve.com/booking/", "synergyspineandnerve.com")
  assert.equal(redirectProductionVercelHost(canonical), null)
})
