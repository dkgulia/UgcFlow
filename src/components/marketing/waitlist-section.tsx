import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { waitlistForm } from "@/lib/content";

const assurances = [
  "Early access when your brand is invited",
  "A say in what we build next",
  "Hands-on onboarding from our team",
];

export function WaitlistSection() {
  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#e8ece2] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 size-[380px] rounded-full border border-ink/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-[-8%] select-none font-serif text-[24rem] leading-none text-ink/[0.035]"
      >
        ”
      </div>

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-20 xl:gap-24">
          <div className="lg:pt-4">
            <Reveal>
              <p className="eyebrow">Early access</p>
              <h2
                id="waitlist-heading"
                className="display mt-7 max-w-[570px] text-[clamp(2.65rem,4.7vw,4.45rem)]"
              >
                Turn your next delivery into a{" "}
                <em className="serif italic text-accent-ink">customer story.</em>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <p className="body-copy mt-6 max-w-[450px]">
                Give every happy customer an easier way to share their
                experience. UGCFlow is onboarding a small group of Indian D2C
                brands.
              </p>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-7">
                <ButtonLink href={waitlistForm.hash} size="lg" withArrow>
                  Join the early access list
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={170}>
              <ul className="mt-9 max-w-[440px] border-t border-ink/10">
                {assurances.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-ink/10 py-3.5"
                  >
                    <span className="flex size-5 items-center justify-center rounded-full border border-accent/25 bg-[#f3f6ee] text-accent-ink">
                      <Check className="size-2.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] text-ink-soft">{item}</span>
                    <span className="ml-auto font-mono text-[7.5px] tracking-[0.08em] text-muted">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-8 flex flex-col gap-3">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.11em] text-muted">
                  Prefer to talk first?
                </p>
                <a
                  href="mailto:hello@ugcflow.in"
                  className="focus-ring group inline-flex w-fit items-center gap-2 rounded text-[12.5px] font-medium text-ink transition-colors hover:text-accent-ink"
                >
                  <Mail className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
                  hello@ugcflow.in
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div
              id={waitlistForm.id}
              className="scroll-mt-24 overflow-hidden rounded-[20px] border border-[#d4dcc9] shadow-[0_30px_70px_-42px_rgba(23,23,23,0.35)]"
            >
              <WaitlistForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
