import type { Metadata } from "next";

export const rootMetadata: Metadata = {
  title: {
    default:
      "Chiropractor in Rio Rancho, NM | Synergy Spine & Nerve Center",
    template: "%s | Synergy Spine & Nerve, Rio Rancho NM",
  },
  description:
    "Rio Rancho chiropractor for back pain, sciatica, disc, neuropathy, and family care. 20+ years at 1453 Rio Rancho Blvd. Serving Albuquerque, Corrales, and Bernalillo. Call (505) 891-2280.",
  metadataBase: new URL("https://synergyspineandnerve.com"),
  openGraph: {
    title: "Chiropractor in Rio Rancho, NM | Synergy Spine & Nerve",
    description:
      "Evidence-based chiropractic for spine and nerve pain. Same-week visits. Rio Rancho office serving the Albuquerque metro.",
    url: "https://synergyspineandnerve.com/",
    type: "website",
    siteName: "Synergy Spine and Nerve Center",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chiropractor in Rio Rancho, NM | Synergy Spine & Nerve",
    description:
      "Chiropractic care in Rio Rancho, NM for back pain, sciatica, discs, and family care.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // DO NOT REMOVE: Google Search Console site verification. Keep permanently.
  verification: {
    google: "dJ3k9kDSyULRLNB670eeUVggenhGH3OTvaZLABGgPAw",
  },
};
