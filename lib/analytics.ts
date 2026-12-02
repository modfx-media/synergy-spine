export const GA4_MEASUREMENT_ID = "G-QPZT8FNXYE"

type GtagFn = (...args: unknown[]) => void

function getGtag(): GtagFn | undefined {
  if (typeof window === "undefined") return undefined
  const gtag = (window as unknown as { gtag?: unknown }).gtag
  if (typeof gtag !== "function") return undefined
  return gtag as GtagFn
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  const gtag = getGtag()
  if (typeof gtag !== "function") return
  if (params) {
    gtag("event", name, params)
  } else {
    gtag("event", name)
  }
}

export function trackClickToCall(label = "tel_link") {
  trackEvent("click_to_call", {
    event_category: "conversion",
    event_label: label,
  })
}

export function trackLead(label: string) {
  trackEvent("generate_lead", {
    event_category: "conversion",
    event_label: label,
  })
}

export function trackBookingClick(label: string) {
  trackEvent("booking_click", {
    event_category: "conversion",
    event_label: label,
  })
}

/** Opens the on-site GoHighLevel booking modal. */
export function trackBookClick() {
  trackBookingClick("ghl_modal")
}

/** Kept for PhoneLeadLink compatibility; LeadTracker also catches tel: clicks. */
export function trackPhoneClick() {
  trackClickToCall("phone_click")
}

const BOOKING_ORIGINS = [
  "leadconnectorhq.com",
  "msgsndr.com",
  "gohighlevel.com",
  "knock-knockapp.com",
  "atlaschirosys.com",
]

const SUBMIT_TOKENS = [
  "booking_complete",
  "booking-complete",
  "booking_confirmed",
  "booking-confirmed",
  "appointment_booked",
  "appointment-booked",
  "appointment_scheduled",
  "appointment-scheduled",
  "form_submit",
  "form-submit",
  "form_submitted",
  "form-submitted",
  "formsubmitted",
  "schedule_success",
  "scheduled_success",
  "reservation_complete",
  "reservation-complete",
  "submit_success",
  "submitted_successfully",
]

const IGNORE_TOKENS = [
  "height",
  "resize",
  "iframe_ready",
  "page-changed",
  "page_changed",
  "loaded",
  "ready",
  "scroll",
]

export function originIsBookingWidget(origin: string): boolean {
  if (typeof origin !== "string" || origin.length === 0) return false
  const lower = origin.toLowerCase()
  for (let i = 0; i < BOOKING_ORIGINS.length; i += 1) {
    if (lower.indexOf(BOOKING_ORIGINS[i]) !== -1) return true
  }
  return false
}

export function bookingLabelForOrigin(origin: string): string {
  const lower = typeof origin === "string" ? origin.toLowerCase() : ""
  if (lower.indexOf("knock-knock") !== -1) return "booking_knock_knock"
  if (lower.indexOf("atlaschirosys") !== -1) return "booking_atlas"
  return "booking_ghl"
}

function payloadToString(data: unknown): string {
  if (typeof data === "string") return data
  if (data == null) return ""
  try {
    return JSON.stringify(data)
  } catch {
    return ""
  }
}

/** Returns a generate_lead label when a booking widget reports a completed submit. Ignores resize/ready noise. */
export function inferBookingPostMessage(origin: string, data: unknown): string | null {
  if (!originIsBookingWidget(origin)) return null
  const text = payloadToString(data).toLowerCase()
  if (!text) return null
  for (let i = 0; i < IGNORE_TOKENS.length; i += 1) {
    if (text === IGNORE_TOKENS[i] || text.indexOf(`"${IGNORE_TOKENS[i]}"`) !== -1) {
      const hasSubmit = SUBMIT_TOKENS.some((token) => text.indexOf(token) !== -1)
      if (!hasSubmit) return null
    }
  }
  for (let i = 0; i < SUBMIT_TOKENS.length; i += 1) {
    if (text.indexOf(SUBMIT_TOKENS[i]) !== -1) {
      return bookingLabelForOrigin(origin)
    }
  }
  return null
}

export function hrefIsTel(href: string): boolean {
  if (typeof href !== "string") return false
  return href.trim().toLowerCase().indexOf("tel:") === 0
}

export function hrefIsAtlasPortal(href: string): boolean {
  if (typeof href !== "string") return false
  return href.toLowerCase().indexOf("atlaschirosys.com") !== -1
}
