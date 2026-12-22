import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { images } from "@/lib/content";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { Reveal } from "@/components/ui/reveal";

const problems = [
  {
    number: "01",
    title: "Reviews never arrive.",
    copy: "Customers intend to leave feedback, but life gets in the way. Your best products end up with the thinnest proof.",
  },
  {
    number: "02",
    title: "UGC is difficult to collect.",
    copy: "Authentic photos and videos sit buried in camera rolls. Chasing customers one DM at a time doesn't scale.",
  },
  {
    number: "03",
    title: "Follow-ups are manual.",
    copy: "Someone has to remember who to message, when and whether they replied. It's slow, inconsistent and easy to drop.",
  },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="section pt-10 sm:pt-12 lg:pt-16"
    >
      <div className="shell">
        <div className="grid gap-16 lg:grid-cols-[0.93fr_1.07fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">The gap after checkout</p>
              <h2
                id="problem-heading"
                className="display mt-7 max-w-[540px] text-[clamp(2.5rem,4.4vw,4rem)]"
              >
                Getting the order is only{" "}
                <em className="serif italic text-accent-ink">half</em> the
                journey.
              </h2>
              <p className="body-copy mt-6 max-w-[470px]">
                For most D2C brands, the relationship peaks at dispatch. The
                unboxing, the first impressions and the honest photos quietly
                pass by.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <figure className="group mt-10 max-w-[470px]">
                <div className="relative overflow-hidden rounded-[20px] border border-line/80 bg-sand">
                  <div className="relative aspect-[5/4]">
                    <ImageWithFallback
                      src={images.ugcHands.src}
                      fallbackSrc={images.ugcHands.fallback}
                      alt="A customer holding a glass serum bottle above an open book in warm afternoon light."
                      fill
                      sizes="(max-width: 1024px) 90vw, 470px"
                      className="object-cover object-[50%_56%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241f17]/35 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-[5px] bg-paper/90 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.09em] text-ink-soft backdrop-blur-sm">
                      <span className="size-1 rounded-full bg-accent-ink/70" />
                      Sample UGC moment
                    </div>
                  </div>
                </div>
                <figcaption className="mt-5 flex items-start gap-4 border-l border-line-strong pl-4">
                  <p className="serif max-w-[390px] text-[22px] leading-[1.35] tracking-[-0.015em] text-ink-soft">
                    The most valuable content your brand owns is sitting in a
                    customer&apos;s camera roll.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:pt-14">
            <ol>
              {problems.map((problem, index) => (
                <Reveal key={problem.number} delay={index * 70}>
                  <li className="group border-t border-line py-7 last:border-b sm:py-9">
                    <div className="flex gap-5 sm:gap-8">
                      <span className="pt-1 font-mono text-[10px] tracking-[0.08em] text-muted">
                        {problem.number}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-[clamp(1.35rem,2vw,1.65rem)] font-[520] leading-[1.2] tracking-[-0.03em] text-ink">
                          {problem.title}
                        </h3>
                        <p className="mt-3 max-w-[440px] text-[14.5px] leading-[1.65] text-muted">
                          {problem.copy}
                        </p>
                        <div
                          aria-hidden="true"
                          className="mt-6 h-px w-8 bg-accent/50 transition-[width] duration-500 group-hover:w-16"
                        />
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={120}>
              <div className="mt-9 flex flex-col gap-5 border border-line bg-paper px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[13px] font-[540] text-ink">
                    There is a better moment to ask.
                  </p>
                  <p className="mt-1 text-[12.5px] text-muted">
                    Right after the product lands in their hands.
                  </p>
                </div>
                <Link
                  href="#how-it-works"
                  className="focus-ring group inline-flex items-center gap-2 rounded text-[12px] font-medium text-accent-ink transition-colors hover:text-ink"
                >
                  See how it works
                  <ArrowDown
                    className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={1.8}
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
