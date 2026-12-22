import { Mail, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export const faqs = [
  {
    question: "What is UGCFlow?",
    answer:
      "UGCFlow is being built as a post-purchase review and UGC collection tool for Shopify brands. It is designed to send personalized WhatsApp review requests after delivery and collect customer reviews, photos and videos in one dashboard. UGCFlow is pre-launch and in active build with early Indian D2C brands.",
  },
  {
    question: "Does UGCFlow work with Shopify?",
    answer:
      "UGCFlow is being built around Shopify. Once a store is connected, it is designed to sync eligible orders and delivery status so review requests can be timed to each delivery. Early access brands will connect their store during onboarding and confirm what is available.",
  },
  {
    question: "How does WhatsApp review collection work?",
    answer:
      "The planned workflow is simple: after a delivery, UGCFlow sends a review request through WhatsApp. Customers reply in the same conversation with a rating, a review, a photo or a short video. Submissions are being designed to stay linked to the customer, order and product.",
  },
  {
    question: "When do customers receive review requests?",
    answer:
      "Requests are designed to be sent after an order is marked as delivered, with a delay you choose so the customer has time to try the product. Timing and message content will be confirmed during onboarding.",
  },
  {
    question: "Can customers submit photos and videos?",
    answer:
      "The planned workflow lets customers share photos and short videos directly in the WhatsApp conversation. The media is being designed to sit alongside the review in your UGCFlow dashboard.",
  },
  {
    question: "Do I need WhatsApp Business?",
    answer:
      "Yes. UGCFlow is being built for WhatsApp Business messaging. Your brand will need a WhatsApp Business account before review requests can be sent. The exact sender setup will be confirmed during onboarding.",
  },
  {
    question: "Do I need approved WhatsApp message templates?",
    answer:
      "Yes. Review requests will use message templates that need to be approved before messages can be sent. We will confirm the template details and approval steps with early access brands.",
  },
  {
    question: "Do customers need to opt in?",
    answer:
      "Yes. WhatsApp messaging requires customer consent. UGCFlow is being designed around opt-in and opt-out, and only customers who have agreed to receive messages should be contacted.",
  },
  {
    question: "Can I manage customer submissions from one dashboard?",
    answer:
      "The planned dashboard is being designed to organize reviews, photos and videos, with the customer, order and product attached to each submission so you can review and manage feedback from one workspace.",
  },
  {
    question: "Which types of brands is UGCFlow designed for?",
    answer:
      "UGCFlow is initially designed for Indian skincare, beauty and personal-care brands on Shopify, especially stores processing around 100 to 3,000 orders per month.",
  },
  {
    question: "Is UGCFlow available now?",
    answer:
      "UGCFlow is in active build. We are inviting a small group of early brands through the waitlist and will onboard them carefully.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 xl:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow">FAQ</p>
              <h2
                id="faq-heading"
                className="display mt-7 max-w-[440px] text-[clamp(2.6rem,4.6vw,4.4rem)]"
              >
                A few things worth{" "}
                <em className="serif italic text-accent-ink">knowing.</em>
              </h2>
              <p className="body-copy mt-6 max-w-[390px]">
                Clear answers about the product, the setup and what early
                access brands can expect.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 max-w-[390px] border-t border-line pt-5">
                <p className="text-[12px] font-[540] text-ink">
                  Still have a question?
                </p>
                <a
                  href="mailto:hello@ugcflow.in"
                  className="focus-ring group mt-2 inline-flex items-center gap-2 rounded text-[12px] text-muted transition-colors hover:text-ink"
                >
                  <Mail className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
                  hello@ugcflow.in
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={90}>
            <div className="border-t border-line">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-line py-5"
                >
                  <summary className="focus-ring flex cursor-pointer list-none items-start justify-between gap-6 rounded [&::-webkit-details-marker]:hidden">
                    <span className="text-[15px] font-[530] leading-[1.45] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-ink sm:text-[16px]">
                      {faq.question}
                    </span>
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-muted transition-transform duration-200 group-open:rotate-45">
                      <Plus className="size-3" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[620px] pr-8 text-[13.5px] leading-[1.7] text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
