import Link from "next/link";
import {
  ArrowRight,
  Camera,
  LayoutDashboard,
  MessageCircle,
  MessagesSquare,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/ui/logo";
import { waitlistForm } from "@/lib/content";
import {
  FollowUpMockup,
  OrderSyncMockup,
  ReviewMockup,
} from "@/components/mockups/workflow-mockups";

const journey = [
  {
    label: "Shopify order",
    note: "New order placed",
    icon: ShoppingBag,
  },
  {
    label: "Delivered",
    note: "Delivery confirmed",
    icon: Truck,
  },
  {
    label: "WhatsApp message",
    note: "Review request sent",
    icon: MessageCircle,
  },
  {
    label: "Customer response",
    note: "A reply in the thread",
    icon: MessagesSquare,
  },
  {
    label: "Review, photo or video",
    note: "Feedback and UGC",
    icon: Camera,
  },
  {
    label: "UGCFlow dashboard",
    note: "Ready to manage",
    icon: LayoutDashboard,
  },
];

const steps = [
  {
    number: "01",
    tag: "Connect",
    title: "Connect your Shopify store.",
    copy: "Connect your store once. UGCFlow is designed to sync eligible Shopify orders and delivery status.",
    visual: <OrderSyncMockup />,
  },
  {
    number: "02",
    tag: "Send",
    title: "Send WhatsApp follow-ups.",
    copy: "An approved, personalized WhatsApp message is designed to reach customers after delivery, asking about their product experience.",
    visual: <FollowUpMockup />,
  },
  {
    number: "03",
    tag: "Collect",
    title: "Collect reviews and UGC.",
    copy: "Customers will be able to share feedback, photos and videos in the thread. Submissions are being designed to land in one dashboard for your team to review and manage.",
    visual: <ReviewMockup />,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section relative scroll-mt-24 overflow-hidden bg-canvas"
    >
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2
              id="how-it-works-heading"
              className="display mt-7 max-w-[620px] text-[clamp(2.7rem,5vw,4.8rem)]"
            >
              From delivered to{" "}
              <em className="serif italic text-accent-ink">discovered.</em>
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="max-w-[410px] lg:pb-2">
              <p className="body-copy">
                A simple three-step workflow we are building to turn fulfilled
                orders into authentic customer experiences.
              </p>
              <Link
                href={waitlistForm.hash}
                className="focus-ring group mt-5 inline-flex items-center gap-2 rounded text-[12.5px] font-medium text-ink transition-colors hover:text-accent-ink"
              >
                Join the waitlist
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative mt-10 sm:mt-12">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 -bottom-3 h-px bg-line-strong/60 sm:inset-x-10"
            />
            <div className="relative overflow-hidden rounded-[26px] border border-line-strong/80 bg-paper shadow-[0_38px_90px_-58px_rgba(23,23,23,0.5)]">
              <div className="flex flex-col gap-3 border-b border-line bg-[#fbfaf6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div className="flex items-center gap-3">
                  <LogoMark className="size-7 rounded-[7px]" />
                  <div>
                    <p className="text-[12px] font-[570] tracking-[-0.01em] text-ink">
                      UGCFlow workflow
                    </p>
                    <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.11em] text-muted">
                      Shopify order → WhatsApp → UGC
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cfd9c4] bg-[#e9efe2] px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.09em] text-accent-ink">
                    <span className="size-1 rounded-full bg-[#74866a]" />
                    Automated
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
                    3 steps
                  </span>
                </div>
              </div>

              <div className="border-b border-line bg-[linear-gradient(180deg,rgba(246,243,236,0.7),rgba(255,254,251,0))] px-5 py-6 sm:px-7 sm:py-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                    The customer journey
                  </p>
                  <p className="font-mono text-[7.5px] uppercase tracking-[0.08em] text-faint">
                    6 touchpoints · from order to dashboard
                  </p>
                </div>

                <div className="relative mt-6">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-5 left-5 top-5 w-px border-l border-dashed border-line-strong md:hidden"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-5 right-5 top-5 hidden border-t border-dashed border-line-strong md:block"
                  />
                  <ol className="relative grid gap-5 md:grid-cols-6 md:gap-2">
                    {journey.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.label}
                          className="flex items-start gap-3 md:flex-col md:items-center md:gap-0 md:text-center"
                        >
                          <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-paper text-accent-ink shadow-[0_1px_2px_rgba(23,23,23,0.04)]">
                            <Icon
                              className="size-4"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </span>
                          <div className="min-w-0 md:mt-3">
                            <p className="text-[11.5px] font-[540] leading-tight text-ink">
                              {item.label}
                            </p>
                            <p className="mt-1 text-[10px] leading-tight text-muted">
                              {item.note}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              <div className="grid md:grid-cols-3">
                {steps.map((step, index) => (
                  <article
                    key={step.number}
                    className="border-b border-line last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
                  >
                    <Reveal
                      delay={index * 90}
                      className="flex h-full flex-col px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex size-8 items-center justify-center rounded-full border border-line-strong bg-[#f4f1e9] font-mono text-[9px] tracking-[0.05em] text-ink-soft">
                            {step.number}
                          </span>
                          <span className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-accent-ink">
                            {step.tag}
                          </span>
                        </div>
                        <span className="font-mono text-[8px] uppercase tracking-[0.09em] text-faint">
                          {step.number} / 03
                        </span>
                      </div>

                      <h3 className="mt-5 text-[clamp(1.4rem,2vw,1.7rem)] font-[520] leading-[1.15] tracking-[-0.03em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 min-h-[76px] max-w-[330px] text-[13.5px] leading-[1.65] text-muted">
                        {step.copy}
                      </p>

                      <div className="mt-6 aspect-[5/4]">
                        {step.visual}
                      </div>
                    </Reveal>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="serif max-w-[520px] text-[20px] italic leading-[1.4] text-ink-soft">
              Designed to feel like a thoughtful follow-up, not another
              marketing blast.
            </p>
            <p className="max-w-[300px] text-[11.5px] leading-[1.6] text-muted">
              You shape the timing and message. UGCFlow handles the rest.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
