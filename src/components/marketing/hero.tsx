import { ArrowDown, Check, MessageCircle, ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { HeroComposition } from "@/components/mockups/hero-composition";
import { waitlistForm } from "@/lib/content";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-10 pt-10 sm:pt-14 lg:pb-12 lg:pt-16"
    >
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-16">
          <div className="relative z-10 max-w-[650px]">
            <Reveal>
              <p className="eyebrow text-[9px] tracking-[0.12em] sm:text-[10.5px] sm:tracking-[0.16em]">
                Post-purchase WhatsApp automation for Shopify
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h1
                id="hero-heading"
                aria-label="Your customers have stories worth sharing."
                className="display mt-7 text-[clamp(2.9rem,6.1vw,5.4rem)] text-ink"
              >
                <span className="block">Your customers</span>
                <span className="block">
                  have{" "}
                  <em className="serif italic text-accent-ink">stories</em>{" "}
                </span>
                <span className="block">worth sharing.</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="body-copy-lg mt-7 max-w-[540px]">
                UGCFlow is being built to collect product reviews, customer
                photos and videos through WhatsApp after delivery. It is
                designed to connect with your Shopify store and handle the
                follow-ups, so your team doesn&apos;t have to chase customers.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={waitlistForm.hash} size="lg" withArrow>
                  Join the waitlist
                </ButtonLink>
                <ButtonLink href="#how-it-works" size="lg" variant="secondary">
                  See how it works
                  <ArrowDown
                    className="size-4 text-muted transition-transform duration-200 group-hover/button:translate-y-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[11.5px] text-muted">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5">
                  <ShoppingBag
                    className="size-3.5 text-accent-ink"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  Shopify store sync
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5">
                  <MessageCircle
                    className="size-3.5 text-accent-ink"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  WhatsApp follow-ups
                </span>
                <span className="inline-flex items-center gap-1.5 px-1">
                  <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                  Built for Indian D2C
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Early access · in active build
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={170} className="relative min-w-0">
            <div
              aria-hidden="true"
              className="absolute -left-20 top-16 hidden h-px w-20 bg-gradient-to-r from-transparent to-line-strong xl:block"
            />
            <HeroComposition />
          </Reveal>
        </div>
      </div>

      <div className="shell mt-14 sm:mt-16 lg:mt-20">
        <div className="grid border-y border-line py-5 sm:grid-cols-3 sm:divide-x sm:divide-line">
          {[
            {
              index: "01",
              title: "Delivered order",
              copy: "Synced quietly from your Shopify store.",
            },
            {
              index: "02",
              title: "WhatsApp request",
              copy: "A personal ask in your brand's voice.",
            },
            {
              index: "03",
              title: "Reviews and UGC",
              copy: "Collected in one organized dashboard.",
            },
          ].map((item, index) => (
            <div
              key={item.index}
              className={
                index === 0
                  ? "py-3 sm:pr-7 sm:py-0"
                  : "border-t border-line py-3 sm:border-t-0 sm:px-7 sm:py-0 last:sm:pr-0"
              }
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-[9px] tracking-[0.1em] text-muted">
                  {item.index}
                </span>
                <div>
                  <p className="text-[12.5px] font-[540] tracking-[-0.01em] text-ink">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-muted">{item.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
