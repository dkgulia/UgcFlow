import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { images, waitlistForm } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { Reveal } from "@/components/ui/reveal";

const benefits = [
  "Every delivery becomes an opportunity to collect customer feedback.",
  "Reviews, photos and videos are organized in one place.",
  "Automated WhatsApp follow-ups save your team hours of manual work.",
];

const audiences = [
  "Indian skincare brands",
  "Beauty and cosmetics brands",
  "Personal-care brands",
  "Shopify stores processing around 100 to 3,000 orders per month",
];

export function ForBrandsSection() {
  return (
    <section
      id="for-brands"
      aria-labelledby="for-brands-heading"
      className="scroll-mt-24 border-y border-line bg-[#f0ece3]"
    >
      <div className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 xl:gap-24">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-[500px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -left-4 top-10 hidden h-[70%] w-px bg-accent/30 sm:block"
              />
              <figure className="relative">
                <div className="relative w-[82%] overflow-hidden rounded-[24px] border border-white/70 bg-sand shadow-[0_28px_70px_-38px_rgba(23,23,23,0.4)]">
                  <div className="relative aspect-[4/5]">
                    <ImageWithFallback
                      src={images.ritualHands.src}
                      fallbackSrc={images.ritualHands.fallback}
                      alt="A customer in a white robe applying a serum from a blue glass bottle."
                      fill
                      sizes="(max-width: 1024px) 80vw, 420px"
                      className="object-cover object-[50%_45%]"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-8 right-0 w-[45%] overflow-hidden rounded-[18px] border-[5px] border-[#f0ece3] bg-sand shadow-[0_20px_45px_-28px_rgba(23,23,23,0.45)] sm:right-3">
                  <div className="relative aspect-square">
                    <ImageWithFallback
                      src={images.beautyFlatlay.src}
                      fallbackSrc={images.beautyFlatlay.fallback}
                      alt="A warm-toned flatlay of beauty tools and makeup."
                      fill
                      sizes="(max-width: 1024px) 40vw, 220px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[5px] bg-[#f6f2ea]/90 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.09em] text-ink-soft backdrop-blur-sm sm:left-5 sm:top-5">
                  <span className="size-1 rounded-full bg-accent" />
                  The customer ritual
                </div>
              </figure>
              <p className="mt-10 max-w-[360px] font-mono text-[8.5px] uppercase leading-[1.7] tracking-[0.09em] text-muted">
                Photography is illustrative. Sample imagery via Unsplash.
              </p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">For brands</p>
              <h2
                id="for-brands-heading"
                className="display mt-7 max-w-[610px] text-[clamp(2.5rem,4.5vw,4.2rem)]"
              >
                Built for the brands behind the{" "}
                <em className="serif italic text-accent-ink">unboxing.</em>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <p className="body-copy mt-6 max-w-[540px]">
                UGCFlow helps growing Indian skincare, beauty and personal-care
                brands on Shopify turn delivered orders into verified customer
                reviews, photos and videos without manual follow-ups.
              </p>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-7 max-w-[540px]">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.11em] text-muted">
                  Made for
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {audiences.map((audience, index) => (
                    <li
                      key={audience}
                      className={[
                        "flex items-center gap-2 rounded-[6px] border border-ink/10 bg-[#f7f3eb]/60 px-3 py-2 text-[11.5px] leading-[1.4] text-ink-soft",
                        index === audiences.length - 1 ? "w-full sm:w-auto" : "",
                      ].join(" ")}
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                      {audience}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <ul className="mt-8 max-w-[540px]">
                {benefits.map((benefit, index) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 border-t border-ink/[0.08] py-3.5 last:border-b"
                  >
                    <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent-soft text-accent-ink">
                      <Check className="size-2.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-[13.5px] leading-[1.55] text-ink-soft">
                      {benefit}
                    </span>
                    <span className="ml-auto pt-0.5 font-mono text-[8px] tracking-[0.08em] text-muted">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={230}>
              <div className="mt-8">
                <Link
                  href={waitlistForm.hash}
                  className="focus-ring group inline-flex items-center gap-1.5 rounded text-[12.5px] font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  Join the waitlist
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
