import {
  ArrowLeft,
  BatteryMedium,
  Camera,
  Check,
  CheckCheck,
  Mic,
  MoreVertical,
  Phone,
  Plus,
  Signal,
  Video,
  Wifi,
} from "lucide-react";
import { images } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { AvatarMark, Stars } from "@/components/mockups/shared";

function PhoneFrame() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="relative overflow-hidden rounded-[38px] border-[7px] border-[#171a16] bg-[#171a16] shadow-[0_35px_80px_-30px_rgba(0,0,0,0.55)] sm:rounded-[44px] sm:border-[8px]">
        <div className="relative flex aspect-[9/18.4] flex-col overflow-hidden rounded-[31px] bg-[#f2ede4] sm:rounded-[36px]">
          {/* Status */}
          <div className="flex h-9 shrink-0 items-end justify-between bg-[#fbf8f2] px-4 pb-1.5">
            <span className="text-[8px] font-[600] tracking-[-0.01em] text-ink">
              9:41
            </span>
            <div className="absolute left-1/2 top-1.5 h-4 w-[72px] -translate-x-1/2 rounded-full bg-[#171a16]" />
            <div className="flex items-center gap-1 text-ink/75">
              <Signal className="size-2.5" strokeWidth={2} />
              <Wifi className="size-2.5" strokeWidth={2} />
              <BatteryMedium className="size-3.5" strokeWidth={1.8} />
            </div>
          </div>

          {/* Chat header */}
          <div className="flex h-11 shrink-0 items-center gap-2 border-b border-ink/[0.06] bg-[#fbf8f2] px-2.5">
            <ArrowLeft className="size-3.5 text-ink/65" strokeWidth={1.8} />
            <span className="flex size-6.5 items-center justify-center rounded-full bg-[#e6ebde]">
              <AvatarMark className="size-6.5 bg-[#63765a]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-[590] leading-tight text-ink">
                Your brand
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[6.5px] text-muted">
                <span className="size-1 rounded-full bg-[#7d916e]" />
                Business account
              </p>
            </div>
            <Video className="size-3.5 text-ink/60" strokeWidth={1.7} />
            <Phone className="size-3 text-ink/60" strokeWidth={1.7} />
            <MoreVertical className="size-3.5 text-ink/60" strokeWidth={1.8} />
          </div>

          {/* Conversation */}
          <div
            className="relative flex-1 overflow-hidden px-2.5 py-3"
            style={{
              backgroundColor: "#f1ece3",
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(23,23,23,0.035) 1px, transparent 0)",
              backgroundSize: "19px 19px",
            }}
          >
            <div className="mx-auto mb-3 w-fit rounded-[4px] bg-[#e8e1d4]/90 px-2 py-1 text-center font-mono text-[5.5px] uppercase tracking-[0.08em] text-[#847e72]">
              Order delivered · Today
            </div>

            <div className="space-y-1.5">
              <div className="max-w-[86%]">
                <div className="rounded-[10px] rounded-tl-[3px] bg-[#fffdf8] px-2.5 py-2 shadow-[0_1px_1px_rgba(23,23,23,0.035)]">
                  <p className="text-[8.5px] leading-[1.5] text-ink-soft">
                    Hey! Your order has been delivered. We&apos;d love to know
                    how you liked it.
                  </p>
                  <p className="mt-1 text-right text-[5.5px] text-faint">10:02</p>
                </div>
              </div>

              <div className="ml-auto max-w-[80%]">
                <div className="rounded-[10px] rounded-tr-[3px] bg-[#e1e8d7] px-2.5 py-2 shadow-[0_1px_1px_rgba(23,23,23,0.03)]">
                  <p className="text-[8.5px] leading-[1.5] text-[#38472f]">
                    Loved the product!
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[5.5px] text-[#6d7c61]">
                    10:03
                    <CheckCheck className="size-2 text-[#607653]" strokeWidth={2.2} />
                  </p>
                </div>
              </div>

              <div className="max-w-[90%]">
                <div className="rounded-[10px] rounded-tl-[3px] bg-[#fffdf8] px-2.5 py-2 shadow-[0_1px_1px_rgba(23,23,23,0.035)]">
                  <p className="text-[8.5px] leading-[1.5] text-ink-soft">
                    That&apos;s amazing! Would you mind sharing your experience?
                  </p>
                  <p className="mt-1 text-right text-[5.5px] text-faint">10:03</p>
                </div>
              </div>

              <div className="ml-auto max-w-[70%]">
                <div className="rounded-[10px] rounded-tr-[3px] bg-[#e1e8d7] px-2.5 py-2 shadow-[0_1px_1px_rgba(23,23,23,0.03)]">
                  <p className="text-[8.5px] leading-[1.5] text-[#38472f]">
                    Sure! Here is my review.
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[5.5px] text-[#6d7c61]">
                    10:05
                    <CheckCheck className="size-2 text-[#607653]" strokeWidth={2.2} />
                  </p>
                </div>
              </div>

              <div className="ml-auto w-[67%] rounded-[10px] rounded-tr-[3px] bg-[#e1e8d7] p-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[7px] bg-sand">
                  <ImageWithFallback
                    src={images.serumLinen.src}
                    fallbackSrc={images.serumLinen.fallback}
                    alt=""
                    fill
                    sizes="230px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-1 left-1 rounded-[3px] bg-[#171a16]/45 px-1 py-0.5 text-[5px] text-cream/90 backdrop-blur-sm">
                    Customer photo
                  </span>
                </div>
                <p className="px-1.5 pb-0.5 pt-1 text-[7.5px] leading-[1.45] text-[#38472f]">
                  My little evening ritual ✨
                </p>
                <p className="flex items-center justify-end gap-1 px-1.5 pb-0.5 text-[5.5px] text-[#6d7c61]">
                  10:06
                  <CheckCheck className="size-2 text-[#607653]" strokeWidth={2.2} />
                </p>
              </div>

              <div className="flex w-fit items-center gap-1 rounded-[10px] rounded-tl-[3px] bg-[#fffdf8] px-2.5 py-2">
                <span className="typing-dot size-1 rounded-full bg-[#8d897e]" />
                <span className="typing-dot size-1 rounded-full bg-[#8d897e]" />
                <span className="typing-dot size-1 rounded-full bg-[#8d897e]" />
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="flex shrink-0 items-center gap-1.5 border-t border-ink/[0.055] bg-[#fbf8f2] px-2.5 py-2">
            <div className="flex flex-1 items-center gap-1.5 rounded-full border border-ink/[0.08] bg-canvas px-2.5 py-1.5">
              <Plus className="size-3 text-muted" strokeWidth={1.8} />
              <span className="flex-1 text-[7.5px] text-faint">Message</span>
              <Camera className="size-3 text-muted" strokeWidth={1.6} />
            </div>
            <span className="flex size-6 items-center justify-center rounded-full bg-[#63765a] text-cream">
              <Mic className="size-3" strokeWidth={1.8} />
            </span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-[#0d0e0c]" />
    </div>
  );
}

function ProductPhoto() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-[14px] border-[5px] border-[#f4f0e7] bg-sand shadow-[0_20px_45px_-25px_rgba(0,0,0,0.55)]"
    >
      <div className="relative aspect-[4/5]">
        <ImageWithFallback
          src={images.heroSerum.src}
          fallbackSrc={images.heroSerum.fallback}
          alt=""
          fill
          sizes="(max-width: 768px) 40vw, 220px"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141611]/85 to-transparent p-2.5 pt-8">
        <p className="font-mono text-[6px] uppercase tracking-[0.09em] text-cream/50">
          Customer photo
        </p>
        <p className="mt-0.5 text-[9px] font-[520] leading-tight text-cream">
          Your product, in their hands.
        </p>
      </div>
    </div>
  );
}

function FloatingReview() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[14px] border border-white/80 bg-[#fbf9f3] p-3.5 text-ink shadow-[0_22px_48px_-24px_rgba(0,0,0,0.5)] sm:p-4"
    >
      <div className="flex items-center justify-between">
        <Stars size={9} />
        <span className="flex items-center gap-1 rounded-[3px] bg-[#e7ecdf] px-1.5 py-0.5 text-[6px] font-medium text-[#526348]">
          <Check className="size-2" strokeWidth={2.4} />
          Review received
        </span>
      </div>
      <p className="mt-2.5 text-[10px] leading-[1.55] text-ink-soft sm:text-[11px]">
        “It has become the best part of my evening. My skin feels softer,
        calmer. I&apos;m already on my second bottle.”
      </p>
      <div className="mt-3 flex items-center gap-2 border-t border-ink/[0.06] pt-2.5">
        <span className="flex size-5 items-center justify-center rounded-full bg-[#ece6da] text-[7px] font-semibold text-ink-soft">
          AS
        </span>
        <div>
          <p className="text-[8px] font-[550] leading-tight text-ink">Ananya S.</p>
          <p className="mt-0.5 text-[6.5px] text-faint">Order #1042</p>
        </div>
        <span className="ml-auto font-mono text-[5.5px] uppercase tracking-[0.08em] text-faint">
          Sample
        </span>
      </div>
    </div>
  );
}

export function WhatsAppUnderstudy() {
  return (
    <figure
      className="relative mx-auto w-full max-w-[540px]"
      role="img"
      aria-label="Illustrative WhatsApp-style conversation: a brand asks a customer about their delivery, the customer shares a review and a product photo, and a review card linked to an order sits alongside."
    >
      <div className="relative hidden md:block">
        <div className="absolute left-0 top-12 z-10 w-[34%] -rotate-[2.5deg]">
          <div className="drift-small" style={{ "--drift-delay": "900ms" } as React.CSSProperties}>
            <ProductPhoto />
          </div>
        </div>
        <div className="relative z-20 ml-auto w-[67%] -rotate-[0.8deg]">
          <PhoneFrame />
        </div>
        <div className="absolute -bottom-3 left-0 z-30 w-[56%] rotate-[1.2deg]">
          <div className="drift" style={{ "--drift-delay": "300ms" } as React.CSSProperties}>
            <FloatingReview />
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <div className="relative mx-auto max-w-[350px]">
          <PhoneFrame />
          <div className="absolute -bottom-6 -left-1 z-30 w-[72%] rotate-[-1deg]">
            <FloatingReview />
          </div>
        </div>
        <div className="mt-16 grid grid-cols-[0.8fr_1.2fr] gap-3">
          <ProductPhoto />
          <div className="flex flex-col justify-center border-t border-cream/15 pt-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-cream/55">
              The result
            </p>
            <p className="mt-2 text-[12px] leading-[1.6] text-cream/60">
              A review, a photo and a customer who feels heard, collected in
              one conversation.
            </p>
          </div>
        </div>
      </div>

      <figcaption className="mt-8 flex items-center justify-between gap-4 text-[9px] uppercase tracking-[0.08em] text-cream/55 md:mt-10">
        <span>Illustrative conversation</span>
        <span>All details are fictional</span>
      </figcaption>
    </figure>
  );
}
