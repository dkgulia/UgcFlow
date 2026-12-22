import type { Metadata } from "next";
import { Hero } from "@/components/marketing/hero";
import { ProblemSection } from "@/components/marketing/problem-section";
// import { ForBrandsSection } from "@/components/marketing/for-brands-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { WhatsAppSection } from "@/components/marketing/whatsapp-section";
import { ProductShowcaseSection } from "@/components/marketing/product-showcase-section";
import { DashboardSection } from "@/components/marketing/dashboard-section";
// import { ShopifySection } from "@/components/marketing/shopify-section";
import { FaqSection } from "@/components/marketing/faq-section";
// import { AboutSection } from "@/components/marketing/about-section";
// import { WaitlistSection } from "@/components/marketing/waitlist-section";

export const metadata: Metadata = {
  title: {
    absolute: "UGCFlow: Turn delivered orders into customer stories",
  },
  description:
    "UGCFlow helps growing Indian D2C brands collect product reviews, customer photos and videos through WhatsApp after every Shopify delivery.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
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
