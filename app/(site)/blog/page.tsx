import { CMSRoute } from "@/components/cms/CMSRoute";
import type { Metadata } from "next";
import { withCMSMetadata } from "@/lib/cms/metadata";
import { BlogListing } from "@/components/BlogListing";
import { getSiteBlogPosts } from "@/lib/cms/published-posts";
import { SITE_ORIGIN } from "@/lib/site";

export const revalidate = 3600;
const cmsFallbackMetadata: Metadata = {
  title: {
    absolute: "Chiropractic Health Blog | Synergy Spine & Nerve Center",
  },
  description:
    "Educational articles on chiropractic care, spinal health, nutrition, and natural wellness from the team at Synergy Spine and Nerve Center in Rio Rancho, NM.",
  alternates: { canonical: `${SITE_ORIGIN}/blog/` },
  openGraph: {
    title: "Chiropractic Health Blog | Synergy Spine & Nerve Center",
    description:
      "Educational articles on chiropractic care, spinal health, nutrition, and natural wellness.",
    url: `${SITE_ORIGIN}/blog/`,
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMetadata("/blog", cmsFallbackMetadata);
}

async function BlogIndexPageContent() {
  const posts = await getSiteBlogPosts();
  return <BlogListing page={1} posts={posts} />;
}

export default function BlogIndexPage() {
  return (
    <CMSRoute path="/blog">
      <BlogIndexPageContent />
    </CMSRoute>
  );
}
