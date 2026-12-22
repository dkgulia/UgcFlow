import { ArrowRight, Check, Mail } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/ui/logo";
import { waitlistForm } from "@/lib/content";

const current = [
  "Shopify order syncing",
  "WhatsApp review requests",
  "Photo and video UGC collection",
  "A central review and media library",
];

const principles = [
  "Customer consent comes first.",
  "Messages should sound like your brand.",
  "Every feature earns its place.",
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section relative scroll-mt-24 overflow-hidden border-b border-line bg-[#f3efe6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 size-[440px] rounded-full border border-ink/[0.05]"
      />
      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-24">
          <Reveal>
            <p className="eyebrow">About UGCFlow</p>
            <h2
              id="about-heading"
              className="display mt-7 max-w-[650px] text-[clamp(2.8rem,5.2vw,5rem)]"
            >
              Built for the brands we{" "}
              <em className="serif italic text-accent-ink">buy from.</em>
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="max-w-[430px] lg:pb-1">
              <p className="body-copy">
                UGCFlow is an independent, India-first team building for the
                D2C brands we shop from and admire. We started with the
                post-purchase moment because it is where trust is won, quietly,
                one conversation at a time.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid border-y border-line lg:grid-cols-2">
          <Reveal>
            <div className="py-9 lg:py-11 lg:pr-12">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent-ink" />
                <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent-ink">
                  Core product · in build
                </p>
              </div>
              <h3 className="mt-4 text-[clamp(1.3rem,1.9vw,1.6rem)] font-[520] tracking-[-0.03em] text-ink">
                The first release.
              </h3>
              <p className="mt-2 max-w-[410px] text-[13px] leading-[1.65] text-muted">
                The focused set of tools we are building for the moment a
                customer opens their parcel.
              </p>
              <ul className="mt-6 space-y-0">
                {current.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-t border-ink/[0.08] py-3 last:border-b"
                  >
                    <span className="flex size-4.5 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                      <Check className="size-2.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] text-ink-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border-t border-line py-9 lg:border-l lg:border-t-0 lg:py-11 lg:pl-12">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full border border-accent-ink/40 bg-accent-soft" />
                <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                  How we build
                </p>
              </div>
              <h3 className="mt-4 text-[clamp(1.3rem,1.9vw,1.6rem)] font-[520] tracking-[-0.03em] text-ink">
                Care over noise.
              </h3>
              <p className="mt-2 max-w-[410px] text-[13px] leading-[1.65] text-muted">
                Post-purchase messages should feel personal, not automated.
                These principles shape every release.
              </p>
              <ul className="mt-6 space-y-0">
                {principles.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-t border-ink/[0.06] py-3 last:border-b"
                  >
                    <span className="flex size-4.5 items-center justify-center">
                      <span className="size-1 rounded-full bg-accent-ink/70" />
                    </span>
                    <span className="text-[12.5px] text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="mt-5 max-w-[720px] text-[10.5px] leading-[1.65] text-muted">
            UGCFlow is in active build with early Indian D2C brands. We share
            release details only when they are ready for those brands.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-14 grid gap-8 border-t border-line pt-8 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10">
            <div className="flex items-center gap-3">
              <LogoMark />
              <div>
                <p className="text-[12px] font-[560] text-ink">About UGCFlow</p>
                <p className="mt-0.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-muted">
                  Made in India
                </p>
              </div>
            </div>
            <p className="max-w-[560px] text-[12.5px] leading-[1.7] text-muted">
              Questions, ideas or a brand we should know about? We read every
              note that reaches us.
            </p>
            <div className="flex flex-col gap-2 text-[12px]">
              <a
                href="mailto:hello@ugcflow.in"
                className="focus-ring group inline-flex items-center gap-2 rounded font-medium text-ink transition-colors hover:text-accent-ink"
              >
                <Mail className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
                hello@ugcflow.in
              </a>
              <Link
                href={waitlistForm.hash}
                className="focus-ring inline-flex items-center gap-1.5 rounded text-[11px] text-muted transition-colors hover:text-ink"
              >
                Join the waitlist
                <ArrowRight className="size-3" strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
