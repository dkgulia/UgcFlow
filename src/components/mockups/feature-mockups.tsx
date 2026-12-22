import {
  Camera,
  Check,
  Clock3,
  Image as ImageIcon,
  MessageCircle,
  Play,
  ShoppingBag,
  Video,
} from "lucide-react";
import { images } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { Stars } from "@/components/mockups/shared";

export function WhatsAppAutomationMockup() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[14px] border border-line/80 bg-[#f3efe7] p-3.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-[5px] bg-ink text-cream">
            <MessageCircle className="size-2.5" strokeWidth={1.8} />
          </span>
          <span className="text-[9px] font-[560] text-ink">Review request</span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-[#e3e9da] px-2 py-1 text-[7px] font-medium text-[#4f6045]">
          <span className="size-1 rounded-full bg-[#708261]" />
          Automation on
        </span>
      </div>

      <div className="mt-3 rounded-[8px] border border-line/70 bg-paper p-3">
        {[
          {
            icon: ShoppingBag,
            title: "Order delivered",
            meta: "Shopify",
          },
          {
            icon: Clock3,
            title: "Wait 3 days",
            meta: "Timing",
          },
          {
            icon: MessageCircle,
            title: "Send a WhatsApp request",
            meta: "On",
          },
        ].map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.title} className="relative flex gap-2.5 pb-3 last:pb-0">
              {index < 2 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-[22px] h-[calc(100%-16px)] border-l border-dashed border-line-strong"
                />
              ) : null}
              <span className="relative z-10 flex size-[19px] shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-accent-ink">
                <Icon className="size-2.5" strokeWidth={1.8} />
              </span>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2 pt-0.5">
                <span className="truncate text-[8px] font-[540] text-ink">
                  {node.title}
                </span>
                <span className="font-mono text-[5.5px] uppercase tracking-[0.06em] text-faint">
                  {node.meta}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-2">
        <div className="min-w-0 flex-1 rounded-[7px] rounded-tl-[2px] bg-[#eef1e7] px-2.5 py-2">
          <p className="text-[7px] leading-[1.5] text-[#3d4a34]">
            Hi Ananya, how is the serum feeling? We&apos;d love to hear your
            thoughts.
          </p>
        </div>
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-ink text-canvas">
          <Check className="size-2.5" strokeWidth={2.2} />
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span className="font-mono text-[5.5px] uppercase tracking-[0.07em] text-faint">
          Illustrative flow
        </span>
        <span className="font-mono text-[5.5px] uppercase tracking-[0.07em] text-faint">
          WhatsApp
        </span>
      </div>
    </div>
  );
}

export function ReviewCollectionMockup() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[14px] border border-line/80 bg-[#f4f0e7] p-3.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-[5px] bg-ink text-cream">
            <Stars size={7} />
          </span>
          <span className="text-[9px] font-[560] text-ink">
            Review collection
          </span>
        </div>
        <span className="rounded-[3px] bg-[#e9eee1] px-1.5 py-0.5 text-[5.5px] font-medium text-[#55664a]">
          New
        </span>
      </div>

      <div className="mt-3 rounded-[8px] border border-line/70 bg-paper p-3">
        <div className="flex items-center justify-between">
          <Stars size={7} />
          <span className="font-mono text-[5.5px] uppercase tracking-[0.06em] text-faint">
            Review received
          </span>
        </div>
        <p className="mt-2 text-[8px] leading-[1.5] text-ink">
          “The texture is lightweight and my skin feels calmer after two
          weeks.”
        </p>
        <div className="mt-2 flex items-center gap-1.5 border-t border-line/70 pt-2">
          <span className="flex size-4 items-center justify-center rounded-full bg-[#ece7dc] text-[5.5px] font-semibold text-ink-soft">
            AS
          </span>
          <div className="min-w-0">
            <p className="truncate text-[6.5px] font-[540] text-ink">Ananya S.</p>
            <p className="mt-0.5 truncate text-[5.5px] text-faint">
              Renewal Face Serum
            </p>
          </div>
          <span className="ml-auto rounded-[3px] border border-line px-1.5 py-0.5 text-[5px] text-muted">
            Order #1042
          </span>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1.5">
        <div className="rounded-[6px] border border-line/70 bg-paper px-2.5 py-1.5">
          <p className="text-[8px] font-[560] leading-none text-ink">5.0</p>
          <p className="mt-1 font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
            Rating
          </p>
        </div>
        <div className="rounded-[6px] border border-line/70 bg-paper px-2.5 py-1.5">
          <p className="text-[8px] font-[560] leading-none text-ink">
            Product linked
          </p>
          <p className="mt-1 font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
            Order context
          </p>
        </div>
      </div>

      <p className="mt-2 text-right font-mono text-[5.5px] uppercase tracking-[0.07em] text-faint">
        Sample review
      </p>
    </div>
  );
}

export function MediaCollectionMockup() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[14px] border border-line/80 bg-[#ece6dc] p-3.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-[5px] bg-ink text-cream">
            <Camera className="size-2.5" strokeWidth={1.8} />
          </span>
          <span className="text-[9px] font-[560] text-ink">Media library</span>
        </div>
        <span className="font-mono text-[5.5px] uppercase tracking-[0.06em] text-faint">
          3 assets
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[5px] bg-sand">
          <ImageWithFallback
            src={images.ugcHands.src}
            fallbackSrc={images.ugcHands.fallback}
            alt=""
            fill
            sizes="140px"
            className="object-cover"
          />
          <span className="absolute bottom-1 left-1 rounded-[2px] bg-paper/90 px-1 py-0.5 text-[5px] font-medium text-ink-soft">
            Photo
          </span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[5px] bg-sand">
          <ImageWithFallback
            src={images.clayMask.src}
            fallbackSrc={images.clayMask.fallback}
            alt=""
            fill
            sizes="140px"
            className="object-cover object-[50%_35%]"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-ink/20">
            <span className="flex size-5 items-center justify-center rounded-full bg-ink/55 text-cream">
              <Play className="ml-px size-2 fill-current" strokeWidth={0} />
            </span>
          </span>
          <span className="absolute bottom-1 left-1 flex items-center gap-0.5 rounded-[2px] bg-paper/90 px-1 py-0.5 text-[5px] font-medium text-ink-soft">
            <Video className="size-1.5" strokeWidth={2.2} />
            Video
          </span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[5px] bg-sand">
          <ImageWithFallback
            src={images.beautyFlatlay.src}
            fallbackSrc={images.beautyFlatlay.fallback}
            alt=""
            fill
            sizes="140px"
            className="object-cover"
          />
          <span className="absolute bottom-1 left-1 rounded-[2px] bg-paper/90 px-1 py-0.5 text-[5px] font-medium text-ink-soft">
            Photo
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-[6px] border border-line/70 bg-paper px-2.5 py-2">
        <span className="flex items-center gap-1.5 text-[6.5px] text-ink-soft">
          <ImageIcon className="size-2.5 text-accent-ink" strokeWidth={1.8} />
          Customer photos and videos
        </span>
        <span className="font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
          Sample
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between px-0.5">
        <div className="flex items-center gap-1.5">
          <Stars size={6} />
          <span className="text-[6px] text-muted">
            “My little evening ritual.”
          </span>
        </div>
        <span className="text-[5.5px] text-accent-ink">2 photos, 1 video</span>
      </div>
    </div>
  );
}

export function ManagementDashboardMockup() {
  const rows = [
    {
      name: "Ananya S.",
      product: "Renewal Face Serum",
      status: "New",
    },
    {
      name: "Riya M.",
      product: "Daily Ritual Cleanser",
      status: "In review",
    },
    {
      name: "Meher K.",
      product: "Body Oil",
      status: "Approved",
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[14px] border border-line/80 bg-[#eef0e8] p-3.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-[5px] bg-ink text-cream">
            <LayoutGridIcon />
          </span>
          <span className="text-[9px] font-[560] text-ink">Submissions</span>
        </div>
        <span className="font-mono text-[5.5px] uppercase tracking-[0.06em] text-faint">
          Sample data
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-[7px] border border-line/70 bg-paper">
        <div className="flex items-center justify-between border-b border-line/70 bg-[#f7f4ed] px-2.5 py-1.5 font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
          <span>Customer and product</span>
          <span>Status</span>
        </div>
        {rows.map((row, index) => (
          <div
            key={row.name}
            className={
              index === 0
                ? "flex items-center gap-2 px-2.5 py-2"
                : "flex items-center gap-2 border-t border-line/60 px-2.5 py-2"
            }
          >
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#ece7dc] text-[5px] font-semibold text-ink-soft">
              {row.name.slice(0, 2).replace(" ", "")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[6.5px] font-[540] text-ink">
                {row.name}
              </p>
              <p className="mt-0.5 truncate text-[5.5px] text-faint">
                {row.product}
              </p>
            </div>
            <span
              className={
                row.status === "New"
                  ? "rounded-[3px] bg-[#e9eee1] px-1 py-0.5 text-[5px] font-medium text-[#55664a]"
                  : row.status === "In review"
                    ? "rounded-[3px] bg-[#f3eee3] px-1 py-0.5 text-[5px] font-medium text-[#806b45]"
                    : "rounded-[3px] bg-[#e9eee1] px-1 py-0.5 text-[5px] font-medium text-[#55664a]"
              }
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          { value: "112", label: "Reviews" },
          { value: "64", label: "Media" },
          { value: "45%", label: "Response" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-[5px] border border-line/70 bg-paper px-2 py-1.5"
          >
            <p className="text-[9px] font-[560] leading-none text-ink">
              {stat.value}
            </p>
            <p className="mt-1 font-mono text-[5px] uppercase tracking-[0.06em] text-faint">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-2 text-right font-mono text-[5.5px] uppercase tracking-[0.07em] text-faint">
        One organized workspace
      </p>
    </div>
  );
}

function LayoutGridIcon() {
  return (
    <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
      <rect x="1.5" y="1.5" width="3.5" height="3.5" rx="0.7" stroke="currentColor" strokeWidth="1" />
      <rect x="7" y="1.5" width="3.5" height="3.5" rx="0.7" stroke="currentColor" strokeWidth="1" />
      <rect x="1.5" y="7" width="3.5" height="3.5" rx="0.7" stroke="currentColor" strokeWidth="1" />
      <rect x="7" y="7" width="3.5" height="3.5" rx="0.7" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
