import {
  ArrowRight,
  BadgeCheck,
  Check,
  Link2,
  Lock,
  MessageCircle,
  RefreshCw,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/ui/logo";
import { MockTag } from "@/components/mockups/shared";
import { waitlistForm } from "@/lib/content";

const points = [
  {
    title: "Connect your Shopify store.",
    copy: "Authorize UGCFlow from your Shopify admin so eligible orders and delivery status can sync.",
  },
  {
    title: "Configure your WhatsApp messaging.",
    copy: "Set up your WhatsApp Business account and the review request template your brand will use.",
  },
  {
    title: "Configure delivery-based requests.",
    copy: "Choose when a request goes out after delivery and what the message says.",
  },
  {
    title: "Start collecting feedback and UGC.",
    copy: "Customers reply with reviews, photos and videos. Submissions arrive in your UGCFlow dashboard.",
  },
];

const requirements = [
  {
    icon: ShoppingBag,
    title: "A Shopify store you can authorize.",
    copy: "You authorize UGCFlow from your Shopify admin during onboarding.",
  },
  {
    icon: MessageCircle,
    title: "A WhatsApp Business account.",
    copy: "Messaging is handled through WhatsApp Business.",
  },
  {
    icon: BadgeCheck,
    title: "Approved message templates.",
    copy: "Review requests use templates approved for your account.",
  },
  {
    icon: Check,
    title: "Customer opt-in.",
    copy: "Only customers who have agreed to receive WhatsApp updates should be messaged.",
  },
];

function ShopifyFlowMockup() {
  const orders = [
    {
      id: "#1044",
      product: "Renewal Face Serum",
      status: "Delivered",
      detail: "Synced 2m ago",
      done: true,
    },
    {
      id: "#1043",
      product: "Daily Ritual Cleanser",
      status: "In transit",
      detail: "Waiting for delivery",
      done: false,
    },
    {
      id: "#1042",
      product: "Body Oil",
      status: "Delivered",
      detail: "WhatsApp request sent",
      done: true,
    },
  ];

  return (
    <div aria-hidden="true" className="relative">
      <div className="relative overflow-hidden rounded-[24px] border border-line bg-[#f3efe6] p-3.5 shadow-[0_28px_60px_-38px_rgba(23,23,23,0.3)] sm:p-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(23,23,23,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.035) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
              Store connection
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-[#d8dfd0] bg-[#f8faf5] px-2 py-1 text-[7px] font-medium text-[#55674a]">
              <span className="soft-pulse size-1 rounded-full bg-[#74866a]" />
              Live sync
            </span>
          </div>

          <div className="rounded-[15px] border border-line/80 bg-paper p-3.5 sm:p-4">
            <div className="grid grid-cols-[1fr_38px_1fr] items-center gap-1 sm:grid-cols-[1fr_48px_1fr] sm:gap-2">
              <div className="flex min-w-0 items-center gap-2 rounded-[7px] border border-line/70 bg-[#fbf9f4] p-2.5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-[5px] border border-line bg-paper text-ink-soft">
                  <ShoppingBag className="size-3" strokeWidth={1.7} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[8px] font-[560] leading-tight text-ink">
                    Your Shopify store
                  </p>
                  <p className="mt-0.5 truncate text-[6.5px] text-muted">
                    yourbrand.myshopify.com
                  </p>
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="absolute inset-x-0 border-t border-dashed border-line-strong" />
                <span className="relative z-10 flex size-6 items-center justify-center rounded-full border border-line bg-paper text-accent-ink shadow-sm">
                  <Link2 className="size-3" strokeWidth={1.7} />
                </span>
              </div>

              <div className="flex min-w-0 items-center gap-2 rounded-[7px] border border-[#d9e0d1] bg-[#f5f8f1] p-2.5">
                <LogoMark className="size-6 rounded-[5px]" />
                <div className="min-w-0">
                  <p className="truncate text-[8px] font-[560] leading-tight text-ink">
                    UGCFlow
                  </p>
                  <p className="mt-0.5 truncate text-[6.5px] text-muted">
                    Post-purchase
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-ink/[0.055] pt-2.5">
              <span className="flex items-center gap-1 rounded-[3px] bg-[#f2eee5] px-1.5 py-1 text-[6px] text-muted">
                <Lock className="size-2" strokeWidth={2} />
                Read-only access
              </span>
              <span className="rounded-[3px] bg-[#f2eee5] px-1.5 py-1 text-[6px] text-muted">
                Orders &amp; delivery status
              </span>
              <span className="ml-auto font-mono text-[5.5px] uppercase tracking-[0.06em] text-muted">
                No storefront changes
              </span>
            </div>
          </div>

          <div className="mt-2.5 overflow-hidden rounded-[15px] border border-line/80 bg-paper">
            <div className="flex items-center justify-between border-b border-line/70 px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <RefreshCw className="size-2.5 text-muted" strokeWidth={1.8} />
                <span className="text-[8px] font-[550] text-ink">Recent order sync</span>
              </div>
              <MockTag>Sample data</MockTag>
            </div>
            <div>
              {orders.map((order, index) => (
                <div
                  key={order.id}
                  className={
                    index === 0
                      ? "flex items-center gap-2.5 px-3 py-2.5"
                      : "flex items-center gap-2.5 border-t border-line/60 px-3 py-2.5"
                  }
                >
                  <span
                    className={
                      order.done
                        ? "flex size-4 items-center justify-center rounded-full bg-[#e9eee1] text-accent-ink"
                        : "flex size-4 items-center justify-center rounded-full bg-[#f1ece2] text-[#8a7b62]"
                    }
                  >
                    {order.done ? (
                      <Check className="size-2.5" strokeWidth={2.4} />
                    ) : (
                      <Truck className="size-2.5" strokeWidth={1.8} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-[7.5px] font-[520] text-ink">
                      {order.id}
                      <span className="font-normal text-muted">·</span>
                      <span className="truncate font-normal text-muted">
                        {order.product}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[6px] text-muted">{order.detail}</p>
                  </div>
                  <span
                    className={
                      order.status === "Delivered"
                        ? "rounded-[3px] bg-[#e9eee1] px-1.5 py-0.5 text-[5.5px] font-medium text-[#55664a]"
                        : "rounded-[3px] bg-[#f1ece2] px-1.5 py-0.5 text-[5.5px] font-medium text-[#73603c]"
                    }
                  >
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-line/70 bg-[#fbf9f4] px-3 py-2">
              <span className="font-mono text-[5.5px] uppercase tracking-[0.06em] text-muted">
                order.delivered → review.requested
              </span>
              <span className="text-[5.5px] text-muted">Automation on</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-3 ml-4 flex w-fit items-center gap-2 rounded-[7px] border border-line bg-paper px-2.5 py-2 sm:ml-6">
        <span className="flex size-5 items-center justify-center rounded-[5px] bg-accent-soft text-accent-ink">
          <RefreshCw className="size-2.5" strokeWidth={1.8} />
        </span>
        <div>
          <p className="text-[7px] font-[540] leading-tight text-ink">
            Synced automatically
          </p>
          <p className="mt-0.5 text-[5.5px] text-muted">No CSV uploads. No manual list.</p>
        </div>
      </div>
    </div>
  );
}

export function ShopifySection() {
  return (
    <section
      id="shopify"
      aria-labelledby="shopify-heading"
      className="section scroll-mt-24 bg-canvas"
    >
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20 xl:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">Shopify and WhatsApp setup</p>
              <h2
                id="shopify-heading"
                className="display mt-7 max-w-[540px] text-[clamp(2.6rem,4.6vw,4.4rem)]"
              >
                Your Shopify store. Connected to better{" "}
                <em className="serif italic text-accent-ink">
                  customer experiences.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={90}>
              <p className="body-copy mt-6 max-w-[460px]">
                UGCFlow fits into the tools your team already uses. Connect your
                store, set up WhatsApp messaging and let delivery-based requests
                do the follow-up.
              </p>
            </Reveal>

            <Reveal delay={150}>
              <ol className="mt-9 max-w-[500px] border-t border-line">
                {points.map((point, index) => (
                  <li
                    key={point.title}
                    className="grid grid-cols-[24px_1fr] gap-3 border-b border-line py-4"
                  >
                    <span className="pt-0.5 font-mono text-[8px] tracking-[0.08em] text-muted">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[13px] font-[550] leading-tight text-ink">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-[12px] leading-[1.6] text-muted">
                        {point.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={waitlistForm.hash}
                  className="focus-ring group inline-flex items-center gap-2 rounded text-[12px] font-medium text-ink transition-colors hover:text-accent-ink"
                >
                  Join the waitlist
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>
                <span className="h-3 w-px bg-line-strong" />
                <p className="max-w-[240px] text-[10px] leading-[1.5] text-muted">
                  Independent product. Not endorsed by Shopify or WhatsApp.
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={120}>
              <ShopifyFlowMockup />
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10 rounded-[14px] border border-line bg-paper p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.11em] text-muted">
                    Before you start
                  </p>
                  <span className="rounded-[3px] bg-[#f2eee5] px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.06em] text-faint">
                    Setup requirements
                  </span>
                </div>
                <ul className="mt-3 grid sm:grid-cols-2">
                  {requirements.map((requirement) => {
                    const Icon = requirement.icon;
                    return (
                      <li
                        key={requirement.title}
                        className="flex items-start gap-3 border-t border-line py-3 sm:odd:pr-5 sm:even:border-l sm:even:pl-4"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent-soft text-accent-ink">
                          <Icon className="size-2.5" strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[11px] font-[540] leading-tight text-ink">
                            {requirement.title}
                          </p>
                          <p className="mt-1 text-[10px] leading-[1.5] text-muted">
                            {requirement.copy}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 border-t border-line pt-3 text-[10px] leading-[1.6] text-muted">
                  WhatsApp policies apply. The exact account and sender setup
                  will be confirmed with your brand during onboarding.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
