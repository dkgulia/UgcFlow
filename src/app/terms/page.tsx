import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "@/components/marketing/legal-layout";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbSchema,
  createMetadata,
  webPageSchema,
} from "@/lib/seo";

const termsDescription =
  "The terms that apply when you use the UGCFlow pre-launch website and join the early-access waitlist, including the limits of product previews.";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use | UGCFlow",
  description: termsDescription,
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p>
          These terms apply to <strong>ugcflow.nexoraagent.online</strong> and the early-access
          form on it. By using this website, you agree to them. If you do not
          agree, please do not use the site.
        </p>
        <p>
          UGCFlow is an independent, pre-launch product built for Indian D2C
          brands. These terms are not a contract for the UGCFlow application
          itself. Brands that join the product will receive separate terms
          before onboarding.
        </p>
      </>
    ),
  },
  {
    id: "pre-launch",
    title: "A pre-launch website",
    content: (
      <>
        <p>
          UGCFlow is still being built. The website describes the product we
          intend to offer, not a finished service you can buy today. Features,
          pricing, availability and timelines may change, and nothing on this
          site is a promise that a particular feature will ship.
        </p>
        <p>
          Anything described as part of the core product refers to capabilities
          we are actively building with early brands. Anything marked “planned”
          is directional and may never be released.
        </p>
      </>
    ),
  },
  {
    id: "using-the-site",
    title: "Using this website",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use the site in a way that breaks applicable law</li>
          <li>Attempt to gain unauthorised access to any part of it</li>
          <li>Interfere with its security, availability or normal operation</li>
          <li>Submit false details, spam or another person&apos;s information</li>
          <li>Copy or scrape the site at scale without our written permission</li>
        </ul>
        <p>
          We may suspend or restrict access to protect the site, our team or
          other users.
        </p>
      </>
    ),
  },
  {
    id: "waitlist",
    title: "The early-access waitlist",
    content: (
      <>
        <p>
          Joining the waitlist is a request, not a booking. It does not create a
          customer relationship, guarantee an invitation or reserve a price. We
          review requests in the order that makes sense for the product and may
          not be able to invite every brand.
        </p>
        <p>
          You can ask us to remove your details at any time by emailing{" "}
          <a href="mailto:hello@ugcflow.in">hello@ugcflow.in</a>. Our{" "}
          <a href="/privacy">privacy policy</a> explains how we handle the
          information you submit.
        </p>
      </>
    ),
  },
  {
    id: "product-previews",
    title: "Product previews and sample content",
    content: (
      <>
        <p>
          Interfaces, conversations, reviews and metrics shown on this site are
          illustrative. They use sample data and fictional names to show how
          UGCFlow is designed to work. They are not screenshots of a live
          customer account, and they are not testimonials or performance
          claims.
        </p>
        <p>
          Photography on this site is licensed editorial imagery used to
          illustrate the category. It does not depict actual UGCFlow customers,
          brands or outcomes.
        </p>
      </>
    ),
  },
  {
    id: "third-party-names",
    title: "Shopify, WhatsApp and other names",
    content: (
      <>
        <p>
          Shopify and WhatsApp are trademarks of their respective owners. UGCFlow
          is an independent product and is not endorsed by, partnered with or
          sponsored by Shopify or WhatsApp unless we say so explicitly in
          writing. References to these platforms describe the integrations we
          build, not an official relationship.
        </p>
        <p>
          Other product names and logos that appear on this site remain the
          property of their owners and are used only for identification.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <>
        <p>
          The UGCFlow name, logo, written content, interface designs and code on
          this site belong to us or are used with permission. You may view and
          share links to the site for normal, non-commercial purposes. You may
          not reproduce, modify, distribute or use our branding without written
          permission.
        </p>
        <p>
          Editorial photographs remain the property of their photographers and
          are licensed for use on this site. They may not be extracted and reused
          separately.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <>
        <p>
          This website is provided “as is” and “as available”. To the extent
          permitted by law, we do not make warranties of any kind, express or
          implied, including that the site will be uninterrupted, error-free or
          fit for a particular purpose.
        </p>
        <p>
          Nothing on this site is legal, tax, financial or business advice. You
          are responsible for how you use the information here.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <>
        <p>
          To the fullest extent permitted by law, UGCFlow and its team will not
          be liable for indirect, incidental, special or consequential losses
          arising from your use of this website, including lost profits, data or
          business opportunities.
        </p>
        <p>
          Nothing in these terms limits liability that cannot legally be limited,
          including for fraud or wilful misconduct.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    content: (
      <>
        <p>
          These terms are governed by the laws of India. Any dispute relating to
          this website will be subject to the jurisdiction of the courts of
          India. Before starting a formal claim, please contact us so we can try
          to resolve the issue directly.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <>
        <p>
          We may update these terms as the website and product evolve. The date
          at the top of this page shows the latest version. If you continue to
          use the site after a change, you accept the updated terms. If a change
          is significant, we will try to make that clear on the site.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <>
        <p>
          Questions about these terms? Email{" "}
          <a href="mailto:hello@ugcflow.in">hello@ugcflow.in</a>. UGCFlow is an
          independent product by NEXORA, built in India.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Terms of Use | UGCFlow",
            description: termsDescription,
            path: "/terms",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Use", path: "/terms" },
          ]),
        ]}
      />
      <LegalLayout
      eyebrow="Legal · Terms"
      title={
        <>
          Clear terms for a{" "}
          <em className="serif italic text-accent-ink">product in progress.</em>
        </>
      }
      intro="The basics of using this pre-launch website, joining the waitlist, and understanding what our product previews do and do not represent."
      updated="23 December 2026"
      sections={sections}
    />
    </>
  );
}
