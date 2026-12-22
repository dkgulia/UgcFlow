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
    copy: "Connect your store once. UGCFlow syncs eligible orders and tracks delivery status.",
    visual: <OrderSyncMockup />,
  },
  {
    number: "02",
    tag: "Send",
    title: "Send WhatsApp follow-ups.",
    copy: "A personalized, on-brand WhatsApp message reaches customers after delivery, asking about their product experience.",
    visual: <FollowUpMockup />,
  },
  {
    number: "03",
    tag: "Collect",
    title: "Collect reviews and UGC.",
    copy: "Customers share feedback, photos and videos. Everything arrives in one dashboard, ready for your team to review and manage.",
    visual: <ReviewMockup />,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section scroll-mt-24 bg-[#f6f3ec]"
    >
      <div className="shell">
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
                A simple three-step process that turns fulfilled orders into
                authentic customer experiences.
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
          <div className="mt-12 rounded-[18px] border border-line bg-paper/70 px-5 py-6 sm:mt-14 sm:px-7 sm:py-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                The customer journey
              </p>
              <p className="font-mono text-[7.5px] uppercase tracking-[0.08em] text-faint">
                From order to dashboard
              </p>
            </div>

            <div className="relative mt-6">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 top-4 w-px border-l border-dashed border-line-strong md:hidden"
              />
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-4 hidden border-t border-dashed border-line-strong md:block"
              />
              <ol className="grid gap-5 md:grid-cols-6 md:gap-2">
                {journey.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className="relative flex items-start gap-3 md:flex-col md:items-center md:gap-0 md:text-center"
                    >
                      <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-paper text-accent-ink">
                        <Icon
                          className="size-3.5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0 md:mt-3">
                        <p className="text-[11px] font-[540] leading-tight text-ink">
                          {item.label}
                        </p>
                        <p className="mt-1 text-[9.5px] leading-tight text-muted">
                          {item.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Reveal>

        <div className="relative mt-16 lg:mt-20">
          <div
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-[17px] hidden border-t border-dashed border-line-strong md:block"
          />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-7 lg:gap-10">
            {steps.map((step, index) => (
              <li key={step.number} className="relative">
                <Reveal delay={index * 90}>
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex size-[35px] items-center justify-center rounded-full border border-line-strong bg-[#f6f3ec] font-mono text-[9px] tracking-[0.05em] text-ink-soft">
                      {step.number}
                    </span>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[clamp(1.35rem,2vw,1.65rem)] font-[520] tracking-[-0.03em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 min-h-[76px] max-w-[310px] text-[13.5px] leading-[1.65] text-muted">
                    {step.copy}
                  </p>
                  <div className="mt-6 overflow-hidden rounded-[18px]">
                    <div className="aspect-[5/4]">{step.visual}</div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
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
