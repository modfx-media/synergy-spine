import { CMSRoute } from "@/components/cms/CMSRoute";
import type { Metadata } from "next";
import { withCMSMetadata } from "@/lib/cms/metadata";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/home/AnnouncementBar";
import HeroSection from "@/components/home/HeroSection";
import PrinciplesSection from "@/components/home/PrinciplesSection";
import FeaturesBar from "@/components/home/FeaturesBar";
import DoctorSnippet from "@/components/home/DoctorSnippet";
import VideoSection from "@/components/home/VideoSection";
import HealCTASection from "@/components/home/HealCTASection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import LatestBlogSection from "@/components/home/LatestBlogSection";
import MapSection from "@/components/home/MapSection";
import CTASection from "@/components/home/CTASection";
import HomeLocalIntent from "@/components/home/HomeLocalIntent";
import HomeFaq from "@/components/home/HomeFaq";
import { organizationSchema, SITE_ORIGIN } from "@/lib/site";
import { getDisplayedGoogleReviews } from "@/lib/google-reviews";

export const revalidate = 3600;
const cmsFallbackMetadata: Metadata = {
  title: {
    absolute: "Chiropractor in Rio Rancho, NM | Synergy Spine & Nerve Center",
  },
  description:
    "Looking for a chiropractor in Rio Rancho, NM? Synergy Spine and Nerve Center treats back pain, sciatica, disc herniation, neuropathy, and family care. 20+ years. Call (505) 891-2280.",
  alternates: {
    canonical: `${SITE_ORIGIN}/`,
  },
  openGraph: {
    title: "Chiropractor in Rio Rancho, NM | Synergy Spine & Nerve",
    description:
      "Evidence-based chiropractic in Rio Rancho. Serving Albuquerque, Corrales, Bernalillo, and the East Mountains.",
    url: `${SITE_ORIGIN}/`,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMetadata("/", cmsFallbackMetadata);
}

async function HomeContent() {
  const googleReviews = await getDisplayedGoogleReviews();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema(`${SITE_ORIGIN}/`, googleReviews)),
        }}
      />
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <PrinciplesSection />
        <FeaturesBar />
        <DoctorSnippet />
        <HomeLocalIntent />
        <VideoSection />
        <HealCTASection />
        {googleReviews.reviews.length > 0 ? (
          <TestimonialsSection reviews={googleReviews.reviews} meta={googleReviews.meta} />
        ) : null}
        <HomeFaq />
        <LatestBlogSection />
        <CTASection />
        <MapSection />
      </main>
      <Footer />
    </>
  );
}

export default function Home() {
  return (
    <CMSRoute path="/">
      <HomeContent />
    </CMSRoute>
  );
}
