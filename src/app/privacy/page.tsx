import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "@/components/marketing/legal-layout";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbSchema,
  createMetadata,
  webPageSchema,
} from "@/lib/seo";

const privacyDescription =
  "How UGCFlow handles the information you share on our pre-launch website, including the early-access waitlist, and how to ask us to change or remove it.";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy | UGCFlow",
  description: privacyDescription,
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p>
          UGCFlow is a pre-launch product for Indian D2C brands. This policy
          explains what we collect on <strong>ugcflow.nexoraagent.online</strong>, why we collect
          it, and the choices you have.
        </p>
        <p>
          The UGCFlow app is not open for self-serve accounts yet. The only
          personal information this website asks for is what you choose to
          submit through the early-access form or send us by email.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information you give us",
    content: (
      <>
        <p>When you request early access, we ask for:</p>
        <ul>
          <li>Your name</li>
          <li>Your work email address</li>
          <li>Your brand name</li>
          <li>Your Shopify store URL</li>
        </ul>
        <p>
          If you email us, we receive whatever you include in that message. We
          do not ask for passwords, card details or other sensitive information
          on this website, and you should not send them to us.
        </p>
      </>
    ),
  },
  {
    id: "automatic-information",
    title: "Information collected automatically",
    content: (
      <>
        <p>
          Like most websites, our hosting and security providers may process
          standard technical information to deliver the site and protect it from
          abuse. This can include your IP address, browser and device type, the
          pages requested, and the time of your visit.
        </p>
        <p>
          We do not currently run advertising trackers or third-party analytics
          on this site. If that changes, we will update this policy and, where
          required, ask for your consent first.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use it",
    content: (
      <>
        <p>We use the information you share to:</p>
        <ul>
          <li>Respond to your request and consider your brand for early access</li>
          <li>Invite you to try UGCFlow and support you during onboarding</li>
          <li>Understand which brands the product is being built for</li>
          <li>Keep the website secure and fix problems</li>
          <li>Meet our legal and accounting obligations</li>
        </ul>
        <p>
          We process this information because you asked us to consider you for
          early access, because we have a legitimate need to operate the site
          securely, and where the law requires it. We aim to handle personal
          data in line with applicable Indian law, including the Digital
          Personal Data Protection Act, 2023.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "When we share information",
    content: (
      <>
        <p>
          We do not sell your personal information. We may share it with a small
          number of service providers who help us run the website and manage the
          waitlist, for example our hosting provider and the secure endpoint
          that receives form submissions. They may only use it to provide those
          services to us.
        </p>
        <p>
          We may also disclose information if required by law, to protect our
          rights or the safety of others, or as part of a genuine reorganisation
          of the business. We will tell you if a change of ownership affects how
          your information is handled.
        </p>
      </>
    ),
  },
  {
    id: "storage-and-retention",
    title: "Storage and retention",
    content: (
      <>
        <p>
          Our service providers may store data in India or in other countries.
          Where data is transferred, we take reasonable steps to ensure it
          receives an appropriate level of protection.
        </p>
        <p>
          We keep waitlist information for as long as it is useful for early
          access and product planning, then delete or anonymise it. If you ask
          us to remove your details, we will do so unless we are required to
          keep them for a legal reason.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <>
        <p>
          This site uses only the cookies and similar technologies needed to
          serve pages securely and remember basic preferences. We do not use
          advertising or cross-site tracking cookies. You can block or delete
          cookies in your browser, though some parts of the site may then behave
          differently.
        </p>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    content: (
      <>
        <p>
          You can ask us to access, correct, update or delete the personal
          information you have shared with us, or withdraw your consent to be
          contacted. Email{" "}
          <a href="mailto:hello@ugcflow.in">hello@ugcflow.in</a> and we will
          respond within a reasonable time. We may ask you to verify your
          identity before acting on a request.
        </p>
        <p>
          If you believe we have handled your information improperly, please
          contact us first so we can try to put it right. You may also have the
          right to complain to the Data Protection Board of India once it is
          operational.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <>
        <p>
          UGCFlow is a business tool and this website is not directed at
          children. We do not knowingly collect personal information from anyone
          under 18. If you believe a child has shared information with us,
          contact us and we will remove it.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <>
        <p>
          We use reasonable technical and organisational measures to protect the
          information we hold, including encrypted connections and restricted
          access. No system is completely secure, so we cannot promise absolute
          security. If a breach affects you, we will notify you and the relevant
          authorities where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <>
        <p>
          We may update this policy as the product develops. When we do, we will
          change the date at the top of this page. If a change materially
          affects how we use information you have already shared, we will make
          that clear and, where required, ask for your consent again.
        </p>
        <p>
          When the UGCFlow app opens to brands, it will have its own product
          privacy terms covering connected Shopify stores and customer
          conversations. We will publish those before onboarding anyone.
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
          For any question about this policy or your information, email{" "}
          <a href="mailto:hello@ugcflow.in">hello@ugcflow.in</a>. UGCFlow is an
          independent product by NEXORA, built in India.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Privacy Policy | UGCFlow",
            description: privacyDescription,
            path: "/privacy",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ]}
      />
      <LegalLayout
      eyebrow="Legal · Privacy"
      title={
        <>
          Your information,{" "}
          <em className="serif italic text-accent-ink">handled with care.</em>
        </>
      }
      intro="A plain-language account of what this pre-launch website collects, why it collects it, and how you can ask us to change or remove it."
      updated="23 December 2026"
      sections={sections}
    />
    </>
  );
}
