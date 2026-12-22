import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  LayoutDashboard,
  MessageCircle,
  Star,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import {
  ManagementDashboardMockup,
  MediaCollectionMockup,
  ReviewCollectionMockup,
  WhatsAppAutomationMockup,
} from "@/components/mockups/feature-mockups";

const features = [
  {
    index: "01",
    label: "WhatsApp automation",
    icon: MessageCircle,
    title: "WhatsApp Automation",
    copy: "Designed to send personalized review requests after delivery and manage follow-ups without manually tracking every order.",
    href: "/whatsapp-review-collection",
    linkLabel: "Explore WhatsApp review collection",
    visual: <WhatsAppAutomationMockup />,
  },
  {
    index: "02",
    label: "Reviews",
    icon: Star,
    title: "Review Collection",
    copy: "Designed to collect customer feedback and associate submissions with the relevant products and orders.",
    href: "/shopify-review-collection",
    linkLabel: "Explore Shopify review collection",
    visual: <ReviewCollectionMockup />,
  },
  {
    index: "03",
    label: "Photos and video",
    icon: Camera,
    title: "Photo and Video UGC",
    copy: "Designed to make it easy for customers to share real product experiences through photos and videos.",
    href: "/ugc-collection-platform",
    linkLabel: "Explore UGC collection",
    visual: <MediaCollectionMockup />,
  },
  {
    index: "04",
    label: "Dashboard",
    icon: LayoutDashboard,
    title: "UGC Management Dashboard",
    copy: "Designed to organize customer submissions, reviews and media in one workspace.",
    href: "/shopify-review-collection",
    linkLabel: "See the review workflow",
    visual: <ManagementDashboardMockup />,
  },
];

export function ProductShowcaseSection() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="section scroll-mt-24 border-b border-line bg-canvas"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20 xl:gap-24">
          <Reveal>
            <p className="eyebrow">The product</p>
            <h2
              id="product-heading"
              className="display mt-7 max-w-[640px] text-[clamp(2.7rem,5vw,4.8rem)]"
            >
              Everything we&apos;re building to collect customer{" "}
              <em className="serif italic text-accent-ink">stories.</em>
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="max-w-[430px] lg:pb-2">
              <p className="body-copy">
                Four focused tools for the post-purchase moment, from the first
                WhatsApp message to a managed library of customer proof.
              </p>
              <p className="mt-4 text-[10.5px] leading-[1.6] text-muted">
                Previews are illustrative. The product is in active build with
                early brands.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid border-t border-line md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isRightColumn = index % 2 === 1;

            return (
              <Reveal
                key={feature.index}
                delay={(index % 2) * 80}
                className="h-full"
              >
                <article
                  className={[
                    "flex h-full flex-col border-b border-line py-8 transition-colors duration-300 hover:bg-paper/55 md:py-10",
                    isRightColumn
                      ? "md:border-l md:border-line md:pl-10 lg:pl-14"
                      : "md:pr-10 lg:pr-14",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.11em] text-muted">
                      <span className="flex size-6 items-center justify-center rounded-[6px] border border-ink/[0.07] bg-ink/[0.025] text-ink-soft">
                        <Icon className="size-3" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      {feature.index} / {feature.label}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                      Illustrative
                    </span>
                  </div>

                  <h3 className="mt-6 max-w-[440px] text-[clamp(1.4rem,2.2vw,1.85rem)] font-[530] leading-[1.15] tracking-[-0.03em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 max-w-[440px] text-[13.5px] leading-[1.65] text-muted">
                    {feature.copy}
                  </p>
                  <Link
                    href={feature.href}
                    className="focus-ring group mt-4 inline-flex w-fit items-center gap-1.5 rounded text-[12px] font-[540] text-accent-ink transition-colors hover:text-ink"
                  >
                    {feature.linkLabel}
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="mt-7 md:mt-auto md:pt-8">{feature.visual}</div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[560px] text-[10.5px] leading-relaxed text-muted">
            Interfaces use sample data to show how UGCFlow is designed to work.
            They may evolve as we build with early brands.
          </p>
          <Link
            href="#dashboard"
            className="focus-ring group inline-flex w-fit items-center gap-2 rounded text-[12px] font-medium text-ink transition-colors hover:text-accent-ink"
          >
            See the dashboard preview
            <ArrowRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
