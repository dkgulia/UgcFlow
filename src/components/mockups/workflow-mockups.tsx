import {
  BadgeCheck,
  Check,
  ChevronRight,
  Clock3,
  Image as ImageIcon,
  RefreshCw,
  Send,
  Sparkles,
  Video,
} from "lucide-react";
import { images } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { AvatarMark, MockTag, Stars } from "@/components/mockups/shared";

export function OrderSyncMockup() {
  return (
    <div
      className="relative flex h-full items-center justify-center overflow-hidden rounded-[18px] border border-line/80 bg-[#e6e9e0] px-4 py-6"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(23,23,23,0.09) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute -right-8 -top-8 size-32 rounded-full border border-ink/[0.06]" />

      <div className="relative w-full max-w-[286px] rounded-[13px] border border-white bg-paper p-4 shadow-[0_18px_38px_-24px_rgba(23,23,23,0.32)]">
        <div className="flex items-center justify-between border-b border-ink/[0.06] pb-3">
          <div>
            <p className="text-[10px] font-[560] text-ink">Order #1042</p>
            <p className="mt-0.5 text-[7.5px] text-faint">Placed 12 Nov · 1 item</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e7ecdf] px-2 py-1 text-[7px] font-medium text-[#4f6045]">
            <span className="size-1 rounded-full bg-[#6f8560]" />
            Delivered
          </span>
        </div>

        <div className="flex items-center gap-3 py-3">
          <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-[5px] bg-[#e9e4d9]">
            <ImageWithFallback
              src={images.heroSerum.src}
              fallbackSrc={images.heroSerum.fallback}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[9px] font-[530] text-ink">Renewal Face Serum</p>
            <p className="mt-0.5 text-[7.5px] text-faint">30 ml · Qty 1</p>
          </div>
          <ChevronRight className="size-3 text-faint" strokeWidth={1.5} />
        </div>

        <div className="space-y-2.5 border-t border-ink/[0.06] pt-3">
          {[
            ["Order paid", "12 Nov, 9:14 am"],
            ["Packed & fulfilled", "12 Nov, 4:30 pm"],
            ["Delivered", "15 Nov, 10:42 am"],
          ].map(([label, time], index) => (
            <div key={label} className="flex items-center gap-2.5">
              <span
                className={
                  index === 2
                    ? "flex size-4 items-center justify-center rounded-full bg-accent-ink text-canvas"
                    : "flex size-4 items-center justify-center rounded-full border border-line-strong bg-canvas text-faint"
                }
              >
                {index === 2 ? (
                  <Check className="size-2.5" strokeWidth={2.4} />
                ) : (
                  <span className="size-1 rounded-full bg-current" />
                )}
              </span>
              <div className="flex flex-1 items-center justify-between gap-2">
                <span
                  className={
                    index === 2
                      ? "text-[8px] font-[550] text-ink"
                      : "text-[8px] text-muted"
                  }
                >
                  {label}
                </span>
                <span className="text-[7px] text-faint">{time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-[6px] bg-[#f6f3eb] px-2.5 py-2">
          <span className="flex items-center gap-1.5 text-[7px] text-muted">
            <RefreshCw className="size-2.5" strokeWidth={1.7} />
            Synced from Shopify
          </span>
          <MockTag className="bg-transparent p-0 text-[6.5px]">Illustrative</MockTag>
        </div>
      </div>
    </div>
  );
}

export function FollowUpMockup() {
  return (
    <div
      className="relative flex h-full items-center justify-center overflow-hidden rounded-[18px] border border-line/80 bg-[#ece5da] px-4 py-6"
      aria-hidden="true"
    >
      <div className="absolute -left-10 bottom-0 size-40 rounded-full border border-ink/[0.055]" />
      <div className="absolute right-6 top-5 inline-flex items-center gap-1.5 rounded-[5px] border border-white/70 bg-[#f8f4ec]/80 px-2 py-1 font-mono text-[6.5px] uppercase tracking-[0.08em] text-muted backdrop-blur-sm">
        <Clock3 className="size-2.5" strokeWidth={1.8} />
        3 days after delivery
      </div>

      <div className="relative mt-5 w-full max-w-[286px] rounded-[13px] border border-white bg-paper p-3.5 shadow-[0_18px_38px_-24px_rgba(23,23,23,0.3)]">
        <div className="flex items-center justify-between border-b border-ink/[0.055] pb-2.5">
          <div className="flex items-center gap-2">
            <AvatarMark className="size-6" />
            <div>
              <p className="text-[9px] font-[580] leading-tight text-ink">Your brand</p>
              <p className="mt-0.5 text-[6.5px] text-faint">Review request · now</p>
            </div>
          </div>
          <span className="flex items-center gap-1 text-[6.5px] text-accent-ink">
            <span className="size-1 rounded-full bg-[#7e9270]" />
            sent
          </span>
        </div>

        <div className="mt-3 rounded-[8px] rounded-tl-[2px] bg-[#f2eee6] px-3 py-2.5">
          <p className="text-[9px] leading-[1.5] text-ink-soft">
            Hi Ananya! Your order has been delivered. We&apos;d love to know how
            you liked it.
          </p>
          <p className="mt-1.5 flex items-center gap-1 text-[6px] text-faint">
            <span>10:42 am</span>
            <BadgeCheck className="size-2 text-accent-ink/70" strokeWidth={2} />
          </p>
        </div>

        <div className="mt-2 flex gap-1.5">
          <span className="rounded-[4px] border border-line bg-canvas px-2 py-1 text-[7px] text-ink-soft">
            Loved it
          </span>
          <span className="rounded-[4px] border border-line bg-canvas px-2 py-1 text-[7px] text-ink-soft">
            Need help
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-ink/[0.055] pt-2.5">
          <div className="flex-1 rounded-full border border-line bg-canvas px-2.5 py-1.5 text-[7px] text-faint">
            Reply to your customer…
          </div>
          <span className="flex size-5 items-center justify-center rounded-full bg-accent-ink text-canvas">
            <Send className="size-2.5" strokeWidth={2} />
          </span>
        </div>
        <p className="mt-2 text-right font-mono text-[6px] uppercase tracking-[0.07em] text-faint">
          Illustrative conversation
        </p>
      </div>
    </div>
  );
}

export function ReviewMockup() {
  return (
    <div
      className="relative flex h-full items-center justify-center overflow-hidden rounded-[18px] border border-line/80 bg-[#e5e6dd] px-4 py-6"
      aria-hidden="true"
    >
      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-white/80 bg-[#f8f6ef]/75 px-2 py-1 font-mono text-[6.5px] uppercase tracking-[0.08em] text-muted backdrop-blur-sm">
          <Sparkles className="size-2.5" strokeWidth={1.8} />
          New UGC
        </span>
        <span className="flex items-center gap-1 font-mono text-[6.5px] uppercase tracking-[0.07em] text-faint">
          <span className="size-1 rounded-full bg-accent-ink/60" />
          Approved
        </span>
      </div>

      <div className="relative mt-6 w-full max-w-[286px] rounded-[13px] border border-white bg-paper p-3.5 shadow-[0_18px_38px_-24px_rgba(23,23,23,0.3)]">
        <div className="flex items-center justify-between">
          <Stars size={9} />
          <span className="flex items-center gap-1 rounded-full bg-[#e8eddf] px-1.5 py-0.5 text-[6px] font-medium text-[#4f6045]">
            <Check className="size-2" strokeWidth={2.4} />
            Order linked
          </span>
        </div>

        <p className="mt-2.5 text-[10px] leading-[1.5] tracking-[-0.01em] text-ink">
          “Two weeks in and my skin feels calmer. The texture is so
          lightweight.”
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="flex size-4 items-center justify-center rounded-full bg-[#ebe5d9] text-[6px] font-semibold text-ink-soft">
            AS
          </span>
          <span className="text-[7px] text-muted">Ananya S.</span>
          <span className="ml-auto font-mono text-[6px] uppercase tracking-[0.07em] text-faint">
            Sample review
          </span>
        </div>

        <div className="mt-3 grid grid-cols-[1.2fr_1fr_1fr] gap-1.5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <ImageWithFallback
              src={images.ugcHands.src}
              fallbackSrc={images.ugcHands.fallback}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <ImageWithFallback
              src={images.serumLinen.src}
              fallbackSrc={images.serumLinen.fallback}
              alt=""
              fill
              sizes="100px"
              className="object-cover"
            />
          </div>
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[4px] bg-[#e9e3d7]">
            <ImageWithFallback
              src={images.clayMask.src}
              fallbackSrc={images.clayMask.fallback}
              alt=""
              fill
              sizes="100px"
              className="object-cover opacity-90"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-ink/35 text-[8px] font-medium text-cream">
              <Video className="mr-1 size-2.5" strokeWidth={2} />
              1
            </span>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-ink/[0.055] pt-2">
          <span className="flex items-center gap-1 text-[6.5px] text-faint">
            <ImageIcon className="size-2.5" strokeWidth={1.7} />
            3 photos · 1 video
          </span>
          <span className="font-mono text-[6px] uppercase tracking-[0.06em] text-faint">
            Illustrative
          </span>
        </div>
      </div>
    </div>
  );
}
