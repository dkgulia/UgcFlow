import { Camera, Check, CheckCheck } from "lucide-react";
import { images } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { AvatarMark, MockTag, Stars } from "@/components/mockups/shared";

export function HeroComposition() {
  return (
    <figure
      className="relative mx-auto w-full min-w-0 max-w-[610px]"
      role="img"
      aria-label="An illustrative UGCFlow preview: a customer chat, a sample review, a customer product photo and a small campaign dashboard."
    >
      <div className="relative aspect-[4/5] min-h-[460px] w-full min-w-0 overflow-hidden rounded-[26px] border border-line/80 bg-[#e8e8df] sm:min-h-0 sm:aspect-[610/650] sm:rounded-[30px] lg:aspect-[610/780] xl:aspect-[610/650]">
        {/* Fine grid + quiet geometric stage */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(23,23,23,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.045) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-[440px] rounded-full border border-ink/[0.07]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-36 -left-24 size-[400px] rounded-full border border-ink/[0.06]"
        />

        <div className="absolute left-4 top-4 z-40 sm:left-5 sm:top-5">
          <MockTag>Illustrative preview</MockTag>
        </div>

        {/* Editorial product photograph */}
        <div className="absolute left-[16%] top-[14%] z-10 h-[66%] w-[70%] rotate-[1.5deg] overflow-visible sm:left-auto sm:right-[5.5%] sm:top-[10.5%] sm:h-[63%] sm:w-[54%]">
          <div className="relative size-full overflow-hidden rounded-[16px] border-[6px] border-[#fffdf8] bg-sand shadow-[0_28px_60px_-30px_rgba(23,23,23,0.4)] sm:rounded-[18px] sm:border-[7px]">
            <ImageWithFallback
              src={images.heroSerum.src}
              fallbackSrc={images.heroSerum.fallback}
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 340px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#211d15]/50 to-transparent" />
            <div className="absolute bottom-2.5 left-2.5 hidden items-center gap-1.5 rounded-[5px] bg-[#fffdf8]/90 px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-ink-soft backdrop-blur-sm sm:flex lg:hidden xl:flex">
              <Camera className="size-2.5" strokeWidth={1.8} aria-hidden="true" />
              Customer photo
            </div>
          </div>
          <div className="absolute -right-2.5 top-4 flex size-6 items-center justify-center rounded-full border border-[#fffdf8] bg-accent-ink text-canvas shadow-sm sm:size-7">
            <Check className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </div>
        </div>

        {/* Chat notification */}
        <div className="absolute left-[3%] top-[19%] z-30 w-[66%] -rotate-[1.4deg] sm:left-[3.5%] sm:top-[19%] sm:w-[52%]">
          <div className="drift-small rounded-[15px] border border-white bg-paper p-3 shadow-[0_22px_48px_-24px_rgba(23,23,23,0.4)] sm:rounded-[16px] sm:p-4">
            <div className="flex items-center justify-between border-b border-ink/[0.055] pb-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <AvatarMark className="size-6 sm:size-7" />
                <div className="min-w-0">
                  <p className="truncate text-[9.5px] font-[580] leading-tight text-ink sm:text-[10.5px]">
                    UGCFlow
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[7px] leading-none text-faint sm:text-[8px]">
                    <span className="size-1 rounded-full bg-[#7e9270]" />
                    Review request
                  </p>
                </div>
              </div>
              <span className="font-mono text-[7px] uppercase tracking-[0.06em] text-faint">
                now
              </span>
            </div>

            <div className="mt-3 space-y-2">
              <div className="max-w-[92%] rounded-[9px] rounded-tl-[3px] bg-[#f1eee6] px-2.5 py-2 text-[9px] leading-[1.45] text-ink-soft sm:text-[10px]">
                Hi Ananya, your order was delivered today. How&apos;s the serum
                feeling?
              </div>
              <div className="ml-auto max-w-[89%] rounded-[9px] rounded-br-[3px] bg-[#e4eadc] px-2.5 py-2 text-[9px] leading-[1.45] text-[#35402d] sm:text-[10px]">
                Only a week in, but my skin already feels calmer.
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1 text-[7px] text-faint">
                <CheckCheck className="size-2.5 text-accent-ink/70" strokeWidth={2} aria-hidden="true" />
                Delivered · 10:42
              </div>
              <span className="rounded-[4px] bg-ink px-1.5 py-1 font-mono text-[6.5px] uppercase tracking-[0.07em] text-cream">
                Sample chat
              </span>
            </div>
          </div>
        </div>

        {/* Small dashboard preview */}
        <div className="absolute bottom-[21%] right-[2.5%] z-20 hidden w-[34%] min-w-[164px] rotate-[1deg] sm:block">
          <div className="rounded-[13px] border border-white/10 bg-[#20261f] p-3 text-cream shadow-[0_20px_44px_-22px_rgba(23,23,23,0.5)]">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-medium text-cream/60">
                This week
              </span>
              <span className="size-1.5 rounded-full bg-[#aec0a0]" />
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div>
                <p className="text-[22px] font-[540] leading-none tracking-[-0.05em]">
                  24
                </p>
                <p className="mt-1 text-[7px] text-cream/60">requests sent</p>
              </div>
              <div className="flex h-8 items-end gap-[3px]">
                {[32, 48, 38, 72, 56, 88, 64].map((height, index) => (
                  <span
                    key={index}
                    className="w-[3px] rounded-full bg-cream/25"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-cream/10 pt-2 text-[7px] text-cream/60">
              <span>15 reviews</span>
              <span>Sample data</span>
            </div>
          </div>
        </div>

        {/* Sample review card */}
        <div className="absolute bottom-[4%] right-[2%] z-40 w-[64%] rotate-[-1deg] sm:bottom-[5.5%] sm:left-[10%] sm:right-auto sm:w-[51%] lg:left-[8%] lg:w-[50%]">
          <div className="drift rounded-[15px] border border-white bg-paper p-3.5 shadow-[0_24px_54px_-26px_rgba(23,23,23,0.4)] sm:rounded-[16px] sm:p-4">
            <div className="flex items-center justify-between">
              <Stars size={9} />
              <span className="font-mono text-[6.5px] uppercase tracking-[0.08em] text-faint">
                Sample review
              </span>
            </div>
            <p className="mt-2 text-[10px] leading-[1.5] tracking-[-0.01em] text-ink sm:text-[11px]">
              “It sinks in beautifully and my skin feels calmer after two
              weeks.”
            </p>
            <div className="mt-2.5 flex items-center justify-between border-t border-ink/[0.055] pt-2">
              <div className="flex items-center gap-1.5">
                <span className="flex size-5 items-center justify-center rounded-full bg-[#ece7dc] text-[7px] font-semibold text-ink-soft">
                  AS
                </span>
                <span className="text-[8px] font-medium text-ink-soft">Ananya S.</span>
              </div>
              <span className="flex items-center gap-1 text-[7px] text-accent-ink">
                <Check className="size-2.5" strokeWidth={2.2} aria-hidden="true" />
                Order linked
              </span>
            </div>
          </div>
        </div>

        {/* A quiet footnote on the stage */}
        <div className="absolute left-4 top-[8%] hidden -rotate-90 origin-left font-mono text-[7.5px] uppercase tracking-[0.18em] text-ink/25 sm:block">
          The post-purchase edit
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-4 px-1 text-[10px] text-muted">
        <span>Illustrative interface and sample data.</span>
        <span className="hidden font-mono uppercase tracking-[0.08em] sm:inline">
          Product preview
        </span>
      </figcaption>
    </figure>
  );
}
