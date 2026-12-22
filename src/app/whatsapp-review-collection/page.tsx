import type { Metadata } from "next";
import { landingPages } from "@/lib/landing-pages";
import { createMetadata } from "@/lib/seo";
import { LandingPageTemplate } from "@/components/marketing/landing-page";

const page = landingPages["/whatsapp-review-collection"];

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function Page() {
  return <LandingPageTemplate page={page} />;
}
