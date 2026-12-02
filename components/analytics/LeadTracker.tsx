"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

import {
  hrefIsAtlasPortal,
  hrefIsTel,
  inferBookingPostMessage,
  trackBookingClick,
  trackClickToCall,
  trackLead,
} from "@/lib/analytics"

function normalizePath(pathname: string): string {
  if (typeof pathname !== "string" || pathname.length === 0) return "/"
  if (pathname !== "/" && pathname.charAt(pathname.length - 1) === "/") {
    return pathname.slice(0, -1)
  }
  return pathname
}

function closestAnchor(node: EventTarget | null): HTMLAnchorElement | null {
  if (typeof Element === "undefined") return null
  if (!(node instanceof Element)) return null
  const found = node.closest("a")
  return found instanceof HTMLAnchorElement ? found : null
}

/**
 * Invisible GA4 lead tracking. Renders nothing. Catches tel: clicks, Atlas
 * outbound clicks, booking-widget postMessage submits, and Formsubmit thank-you views.
 */
export default function LeadTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof document === "undefined" || typeof document.addEventListener !== "function") {
      return
    }

    const onClick = (event: Event) => {
      const anchor = closestAnchor(event.target)
      if (!anchor) return
      const href = anchor.getAttribute("href") || ""
      if (hrefIsTel(href)) {
        trackClickToCall(href)
        return
      }
      if (hrefIsAtlasPortal(href)) {
        trackBookingClick("atlas_portal")
      }
    }

    const onMessage = (event: MessageEvent) => {
      const origin = typeof event.origin === "string" ? event.origin : ""
      const label = inferBookingPostMessage(origin, event.data)
      if (typeof label === "string" && label.length > 0) {
        trackLead(label)
      }
    }

    document.addEventListener("click", onClick, true)
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("message", onMessage)
    }

    return () => {
      document.removeEventListener("click", onClick, true)
      if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
        window.removeEventListener("message", onMessage)
      }
    }
  }, [])

  useEffect(() => {
    const path = normalizePath(pathname || "")
    if (path === "/contact-us/thank-you") {
      trackLead("contact_form_thank_you")
    }
  }, [pathname])

  return null
}
