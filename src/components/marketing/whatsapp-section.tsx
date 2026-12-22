import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppUnderstudy } from "@/components/mockups/phone-chat";

const points = [
  {
    number: "01",
    title: "Arrives after delivery",
    copy: "Designed to be timed to the moment the product is in their hands, not at checkout.",
  },
  {
    number: "02",
    title: "One tap to respond",
    copy: "Designed to need no forms, no password and no app to download.",
  },
  {
    number: "03",
    title: "Room for the real story",
    copy: "Customers will be able to add a review, a photo or a short video in the same thread.",
  },
  {
    number: "04",
    title: "In your brand's voice",
    copy: "Your words, your tone and your timing. UGCFlow is being built to handle the mechanics.",
  },
];

export function WhatsAppSection() {
  return (
    <section
      id="whatsapp"
      aria-labelledby="whatsapp-heading"
      className="relative overflow-hidden bg-forest py-10 text-cream sm:py-12 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-10 select-none font-serif text-[clamp(18rem,36vw,34rem)] leading-none text-cream/[0.035]"
      >
        “
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream/15 to-transparent"
      />

      <div className="shell relative">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 xl:gap-24">
          <div className="lg:pt-6">
            <Reveal>
              <p className="eyebrow eyebrow-inverse">The customer moment</p>
              <h2
                id="whatsapp-heading"
                className="display mt-7 max-w-[540px] text-[clamp(2.6rem,4.8vw,4.5rem)] text-cream"
              >
                A conversation they&apos;ll{" "}
                <em className="serif italic text-[#c2cfb7]">actually</em>{" "}
                answer.
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-6 max-w-[430px] text-[15px] leading-[1.7] text-cream/55">
                No emails lost in promotions. No review forms asking for a
                password. Just a familiar, timely message with room for a real
                answer.
              </p>
            </Reveal>

            <Reveal delay={150}>
              <ol className="mt-10 max-w-[430px] border-t border-cream/12">
                {points.map((point) => (
                  <li key={point.number} className="border-b border-cream/12 py-4">
                    <div className="flex gap-4">
                      <span className="pt-0.5 font-mono text-[8px] tracking-[0.08em] text-cream/55">
                        {point.number}
                      </span>
                      <div>
                        <h3 className="flex items-center gap-2 text-[13px] font-[520] text-cream/90">
                          <Check
                            className="size-3 text-[#afc2a2]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          {point.title}
                        </h3>
                        <p className="mt-1 pl-5 text-[11.5px] leading-[1.6] text-cream/65">
                          {point.copy}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={210}>
              <Link
                href="/shopify-review-collection"
                className="focus-ring group mt-8 inline-flex items-center gap-2 rounded text-[12px] font-medium text-cream/65 transition-colors hover:text-cream"
              >
                See how Shopify setup works
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <WhatsAppUnderstudy />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
