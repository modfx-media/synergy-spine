import { CMSRoute } from "@/components/cms/CMSRoute";
import type { Metadata } from "next";
import { withCMSMetadata } from "@/lib/cms/metadata";
import LocalSeoPage, { buildLocalSeoMetadata } from "@/components/LocalSeoPage";

const CITY = "San Felipe Pueblo";
const STATE = "New Mexico";
const SLUG = "chiropractic-san-felipe-pueblo-nm";
const META_TITLE = "Chiropractor in San Felipe Pueblo, NM | Synergy Spine & Nerve Center";
const META_DESCRIPTION = "Looking for a chiropractor in San Felipe Pueblo, NM? Synergy Spine and Nerve Center serves San Felipe Pueblo and surrounding areas. Call (505) 891-2280 to schedule.";
const HERO_HEADING = "TRUSTED CHIROPRACTOR IN SAN FELIPE PUEBLO, NM";
const INTRO = "At Synergy Spine and Nerve, we offer personalized chiropractic care designed to support your body's natural ability to heal and function at its best. Serving the San Felipe Pueblo, NM community, our team is committed to providing gentle, effective treatments that address the root causes of pain and discomfort without relying on medications or surgery.";
const NEARBY: string[] = ["San Ysidro", "Peña Blanca", "Sandia Park", "Peralta", "Santa Ana Pueblo", "Placitas"];

const cmsFallbackMetadata: Metadata = buildLocalSeoMetadata({
  cityName: CITY,
  slug: SLUG,
  metaTitle: META_TITLE,
  metaDescription: META_DESCRIPTION,
});

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMetadata("/chiropractic-san-felipe-pueblo-nm", cmsFallbackMetadata);
}

function PageContent() {
  return (
    <LocalSeoPage
      cityName={CITY}
      stateName={STATE}
      slug={SLUG}
      metaTitle={META_TITLE}
      metaDescription={META_DESCRIPTION}
      heroHeading={HERO_HEADING}
      introParagraph={INTRO}
      nearbyAreas={NEARBY}
    />
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chiropractic-san-felipe-pueblo-nm">
      <PageContent />
    </CMSRoute>
  );
}
