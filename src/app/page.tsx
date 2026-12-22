import type { Metadata } from "next";
import { Hero } from "@/components/marketing/hero";
import { ProblemSection } from "@/components/marketing/problem-section";
// import { ForBrandsSection } from "@/components/marketing/for-brands-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { WhatsAppSection } from "@/components/marketing/whatsapp-section";
import { ProductShowcaseSection } from "@/components/marketing/product-showcase-section";
import { DashboardSection } from "@/components/marketing/dashboard-section";
// import { ShopifySection } from "@/components/marketing/shopify-section";
import { FaqSection, faqs } from "@/components/marketing/faq-section";
// import { AboutSection } from "@/components/marketing/about-section";
// import { WaitlistSection } from "@/components/marketing/waitlist-section";
import { JsonLd } from "@/components/seo/json-ld";
import {
  createMetadata,
  faqSchema,
  organizationSchema,
  softwareApplicationSchema,
  websiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "UGCFlow | WhatsApp Review & UGC Collection for Shopify D2C Brands",
  description:
    "UGCFlow is being built to help Indian Shopify D2C brands collect post-delivery reviews, photos and videos through WhatsApp. Join the early-access waitlist.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema,
          websiteSchema,
          softwareApplicationSchema,
          faqSchema(faqs),
        ]}
      />
      <Hero />
      <ProblemSection />
      {/* <ForBrandsSection /> */}
      <HowItWorksSection />
      <WhatsAppSection />
      <ProductShowcaseSection />
      <DashboardSection />
      {/* <ShopifySection /> */}
      <FaqSection />
      {/* <AboutSection /> */}
      {/* <WaitlistSection /> */}
    </>
  );
}
