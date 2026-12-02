import assert from "node:assert/strict"
import test from "node:test"

import {
  bookingLabelForOrigin,
  hrefIsAtlasPortal,
  hrefIsTel,
  inferBookingPostMessage,
  originIsBookingWidget,
  trackBookingClick,
  trackClickToCall,
  trackEvent,
  trackLead,
} from "./analytics"

test("hrefIsTel recognizes telephone links", () => {
  assert.equal(hrefIsTel("tel:+15058912280"), true)
  assert.equal(hrefIsTel("TEL:+15058912280"), true)
  assert.equal(hrefIsTel(" https://example.com"), false)
  assert.equal(hrefIsTel(""), false)
})

test("hrefIsAtlasPortal detects the patient portal host", () => {
  assert.equal(
    hrefIsAtlasPortal("https://www.atlaschirosys.com/booking/#/login?s=13323023"),
    true,
  )
  assert.equal(hrefIsAtlasPortal("https://synergyspineandnerve.com/booking/"), false)
})

test("originIsBookingWidget allows known widget hosts only", () => {
  assert.equal(originIsBookingWidget("https://api.leadconnectorhq.com"), true)
  assert.equal(originIsBookingWidget("https://api.knock-knockapp.com"), true)
  assert.equal(originIsBookingWidget("https://evil.example"), false)
  assert.equal(originIsBookingWidget(""), false)
})

test("bookingLabelForOrigin maps hosts to labels", () => {
  assert.equal(bookingLabelForOrigin("https://api.knock-knockapp.com"), "booking_knock_knock")
  assert.equal(bookingLabelForOrigin("https://www.atlaschirosys.com"), "booking_atlas")
  assert.equal(bookingLabelForOrigin("https://api.leadconnectorhq.com"), "booking_ghl")
})

test("inferBookingPostMessage ignores resize and ready noise", () => {
  assert.equal(
    inferBookingPostMessage("https://api.leadconnectorhq.com", { type: "HEIGHT_CHANGED", height: 800 }),
    null,
  )
  assert.equal(
    inferBookingPostMessage("https://api.leadconnectorhq.com", "ready"),
    null,
  )
})

test("inferBookingPostMessage returns a lead label on submit-like messages", () => {
  assert.equal(
    inferBookingPostMessage("https://api.leadconnectorhq.com", { type: "form_submitted" }),
    "booking_ghl",
  )
  assert.equal(
    inferBookingPostMessage("https://api.knock-knockapp.com", "appointment_booked"),
    "booking_knock_knock",
  )
  assert.equal(
    inferBookingPostMessage("https://evil.example", { type: "form_submitted" }),
    null,
  )
})

test("track helpers no-op without window.gtag and call gtag when it is a function", () => {
  const g = globalThis as unknown as { window?: { gtag?: unknown } }
  const original = g.window
  const calls: unknown[][] = []
  g.window = {
    gtag: (...args: unknown[]) => {
      calls.push(args)
    },
  }
  trackEvent("click_to_call", { event_label: "x" })
  trackClickToCall("tel:+15058912280")
  trackLead("contact_form")
  trackBookingClick("atlas_portal")
  assert.equal(calls.length, 4)
  assert.deepEqual(calls[0][0], "event")
  assert.deepEqual(calls[0][1], "click_to_call")
  assert.deepEqual(calls[2][1], "generate_lead")
  assert.deepEqual(calls[3][1], "booking_click")

  g.window = { gtag: "not-a-function" }
  trackLead("should_not_throw")
  assert.equal(calls.length, 4)

  if (typeof original === "undefined") {
    g.window = undefined
  } else {
    g.window = original
  }
})
