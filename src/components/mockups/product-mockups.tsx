import {
  Camera,
  Check,
  LayoutGrid,
  MessageCircle,
  Search,
  Settings,
  Star,
} from "lucide-react";
import { images } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { LogoMark } from "@/components/ui/logo";
import { Stars } from "@/components/mockups/shared";

export function DashboardMockup() {
  const navigation = [
    { label: "Overview", icon: LayoutGrid, active: true },
    { label: "Review requests", icon: MessageCircle, active: false },
    { label: "Reviews", icon: Star, active: false },
    { label: "Photos and videos", icon: Camera, active: false },
    { label: "Settings", icon: Settings, active: false },
  ];

  const stats = [
    {
      label: "Review requests sent",
      value: "248",
      note: "Last 30 days",
      icon: MessageCircle,
    },
    {
      label: "Reviews collected",
      value: "112",
      note: "38 new this month",
      icon: Star,
    },
    {
      label: "Photos and videos",
      value: "64",
      note: "46 photos, 18 videos",
      icon: Camera,
    },
    {
      label: "Response rate",
      value: "45%",
      note: "112 of 248 requests",
      icon: Check,
    },
  ];

  const submissions = [
    {
      name: "Ananya S.",
      initials: "AS",
      product: "Renewal Face Serum",
      type: "Review and photo",
      status: "New",
      image: images.ugcHands,
    },
    {
      name: "Riya M.",
      initials: "RM",
      product: "Daily Ritual Cleanser",
      type: "Video",
      status: "In review",
      image: images.clayMask,
    },
    {
      name: "Meher K.",
      initials: "MK",
      product: "Body Oil",
      type: "Photo",
      status: "Approved",
      image: images.beautyFlatlay,
    },
    {
      name: "Kabir N.",
      initials: "KN",
      product: "Barrier Cream",
      type: "Review",
      status: "Approved",
      image: images.serumLinen,
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[18px] border border-line/80 bg-paper shadow-[0_30px_70px_-40px_rgba(23,23,23,0.35)]"
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-line/80 bg-[#f6f3ec] px-3">
        <span className="size-1.5 rounded-full bg-[#d8d2c7]" />
        <span className="size-1.5 rounded-full bg-[#d8d2c7]" />
        <span className="size-1.5 rounded-full bg-[#d8d2c7]" />
        <span className="mx-auto hidden items-center gap-1 rounded-[3px] bg-paper px-4 py-0.5 font-mono text-[6px] tracking-[0.03em] text-faint sm:flex">
          app.ugcflow.in / overview
        </span>
        <span className="ml-auto font-mono text-[6px] uppercase tracking-[0.07em] text-faint sm:ml-0">
          Illustrative
        </span>
      </div>

      <div className="grid sm:grid-cols-[142px_1fr]">
        <aside className="hidden border-r border-line/70 bg-[#faf8f3] p-3 sm:block">
          <div className="flex items-center gap-1.5 px-1">
            <LogoMark className="size-5 rounded-[5px]" />
            <div className="min-w-0">
              <p className="truncate text-[8px] font-[590] leading-tight tracking-[-0.02em] text-ink">
                UGCFlow
              </p>
              <p className="mt-0.5 truncate text-[5.5px] text-faint">
                Glow Ritual
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-0.5">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={
                    item.active
                      ? "flex items-center gap-1.5 rounded-[4px] bg-ink/[0.055] px-1.5 py-1.5 text-ink"
                      : "flex items-center gap-1.5 rounded-[4px] px-1.5 py-1.5 text-muted"
                  }
                >
                  <Icon className="size-2.5" strokeWidth={1.7} />
                  <span className="text-[6.5px] font-[480]">{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 border-t border-line/70 pt-2.5">
            <p className="px-1 font-mono text-[5.5px] uppercase tracking-[0.08em] text-faint">
              Connected
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 px-1">
              <span className="size-1.5 rounded-full bg-[#7e9270]" />
              <span className="text-[6px] text-muted">Shopify store</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 px-1">
              <span className="size-1.5 rounded-full bg-[#7e9270]" />
              <span className="text-[6px] text-muted">WhatsApp Business</span>
            </div>
          </div>
        </aside>

        <div className="min-w-0 p-3.5 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[5.5px] uppercase tracking-[0.09em] text-faint">
                Overview
              </p>
              <p className="mt-0.5 text-[15px] font-[560] tracking-[-0.035em] text-ink sm:text-[17px]">
                Customer stories
              </p>
              <p className="mt-1 text-[7px] text-muted">
                Review requests and submissions from the last 30 days.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <span className="hidden items-center gap-1 rounded-[4px] border border-line bg-paper px-2 py-1 text-[6px] text-faint sm:flex">
                <Search className="size-2.5" strokeWidth={1.7} />
                Search
              </span>
              <span className="rounded-[4px] bg-ink px-2 py-1 text-[6px] font-medium text-cream">
                Export
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-[7px] border border-line/70 bg-[#fbf9f4] px-2.5 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[5px] uppercase leading-[1.3] tracking-[0.06em] text-faint">
                      {stat.label}
                    </p>
                    <Icon
                      className="size-2.5 shrink-0 text-accent-ink/70"
                      strokeWidth={1.7}
                    />
                  </div>
                  <p className="mt-1.5 text-[17px] font-[560] leading-none tracking-[-0.04em] text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[5.5px] leading-tight text-faint">
                    {stat.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-3 grid gap-2.5 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="min-w-0 overflow-hidden rounded-[8px] border border-line/75 bg-paper">
              <div className="flex items-center justify-between border-b border-line/70 px-3 py-2">
                <div>
                  <p className="text-[8px] font-[560] text-ink">
                    Recent submissions
                  </p>
                  <p className="mt-0.5 text-[5.5px] text-faint">
                    Customer, product and status
                  </p>
                </div>
                <span className="rounded-[3px] bg-[#f2eee5] px-1.5 py-0.5 font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
                  Sample data
                </span>
              </div>

              <div className="hidden grid-cols-[1fr_auto_auto] gap-3 border-b border-line/60 bg-[#fbf9f4] px-3 py-1.5 font-mono text-[5px] uppercase tracking-[0.06em] text-faint sm:grid">
                <span>Customer and product</span>
                <span>Type</span>
                <span>Status</span>
              </div>

              {submissions.map((row, index) => (
                <div
                  key={row.name}
                  className={
                    index === 0
                      ? "flex items-center gap-2 px-3 py-2"
                      : "flex items-center gap-2 border-t border-line/60 px-3 py-2"
                  }
                >
                  <div className="relative size-7 shrink-0 overflow-hidden rounded-[4px] bg-sand">
                    <ImageWithFallback
                      src={row.image.src}
                      fallbackSrc={row.image.fallback}
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[6.5px] font-[540] text-ink">
                      {row.name}
                    </p>
                    <p className="mt-0.5 truncate text-[5.5px] text-faint">
                      {row.product}
                    </p>
                  </div>
                  <span className="hidden w-[92px] shrink-0 truncate text-[5.5px] text-muted sm:block">
                    {row.type}
                  </span>
                  <span
                    className={
                      row.status === "New"
                        ? "shrink-0 rounded-[3px] bg-[#e9eee1] px-1.5 py-0.5 text-[5px] font-medium text-[#55664a]"
                        : row.status === "In review"
                          ? "shrink-0 rounded-[3px] bg-[#f3eee3] px-1.5 py-0.5 text-[5px] font-medium text-[#806b45]"
                          : "shrink-0 rounded-[3px] bg-[#e9eee1] px-1.5 py-0.5 text-[5px] font-medium text-[#55664a]"
                    }
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col rounded-[8px] border border-line/75 bg-[#fbf9f4] p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[5px] uppercase tracking-[0.07em] text-faint">
                  Latest response
                </p>
                <span className="flex items-center gap-1 text-[5px] font-medium text-accent-ink">
                  <span className="size-1 rounded-full bg-accent" />
                  New
                </span>
              </div>

              <div className="mt-2.5 flex gap-2">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-[5px] bg-sand">
                  <ImageWithFallback
                    src={images.ugcHands.src}
                    fallbackSrc={images.ugcHands.fallback}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <Stars size={6} />
                  <p className="mt-1 line-clamp-3 text-[6.5px] leading-[1.5] text-ink-soft">
                    “My skin feels calmer after two weeks, and the texture is
                    so lightweight.”
                  </p>
                </div>
              </div>

              <div className="mt-2.5 border-t border-line/70 pt-2">
                <p className="text-[6.5px] font-[540] text-ink">Ananya S.</p>
                <p className="mt-0.5 text-[5.5px] leading-tight text-faint">
                  Renewal Face Serum
                  <br />
                  Order #1042
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-line/70 pt-2">
                <span className="text-[5.5px] text-faint">
                  Review, photo and order
                </span>
                <span className="rounded-[3px] bg-ink px-1.5 py-0.5 text-[5px] font-medium text-cream">
                  Open
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-2">
            <div className="flex flex-wrap items-center gap-3 text-[5.5px] text-faint">
              <span className="flex items-center gap-1">
                <span className="size-1 rounded-full bg-[#7e9270]" />
                Shopify sync on
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1 rounded-full bg-[#7e9270]" />
                WhatsApp requests on
              </span>
            </div>
            <span className="font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
              Illustrative, not customer results
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
