import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { DashboardMockup } from "@/components/mockups/product-mockups";
import { waitlistForm } from "@/lib/content";

const highlights = [
  "Review requests and response rate",
  "Customer and product context",
  "Submission status",
];

export function DashboardSection() {
  return (
    <section
      id="dashboard"
      aria-labelledby="dashboard-heading"
      className="section scroll-mt-24 border-b border-line bg-[#f6f3ec]"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20 xl:gap-24">
          <Reveal>
            <p className="eyebrow">The dashboard</p>
            <h2
              id="dashboard-heading"
              className="display mt-7 max-w-[620px] text-[clamp(2.7rem,5vw,4.8rem)]"
            >
              Your customer stories, all in{" "}
              <em className="serif italic text-accent-ink">one place.</em>
            </h2>
          </Reveal>

          <Reveal delay={90}>
            <div className="max-w-[440px] lg:pb-2">
              <p className="body-copy">
                Review requests, customer replies, photos and videos are being
                designed to come together in one workspace your team can
                actually use.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-1.5 text-[11px] text-ink-soft/80"
                  >
                    <span className="flex size-3.5 items-center justify-center rounded-full border border-accent/30 bg-accent-soft text-accent-ink">
                      <Check className="size-2" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <figure className="mt-12 lg:mt-14">
            <div
              role="img"
              aria-label="Illustrative UGCFlow dashboard showing review requests sent, reviews collected, photos and videos collected, response rate and recent submissions with customer, product and submission status."
            >
              <DashboardMockup />
            </div>
            <figcaption className="mt-4 flex flex-col gap-3 text-[10.5px] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
              <span className="max-w-[640px]">
                Illustrative dashboard. All metrics and submissions are sample
                data, not customer results.
              </span>
              <Link
                href={waitlistForm.hash}
                className="focus-ring group inline-flex w-fit items-center gap-2 rounded text-[12px] font-medium text-ink transition-colors hover:text-accent-ink"
              >
                Join the waitlist
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
