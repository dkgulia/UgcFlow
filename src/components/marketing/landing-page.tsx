import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import type { LandingPage } from "@/lib/landing-pages";
import { waitlistForm } from "@/lib/content";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppAutomationMockup, ReviewCollectionMockup, MediaCollectionMockup, ManagementDashboardMockup } from "@/components/mockups/feature-mockups";
import { Reveal } from "@/components/ui/reveal";

function HighlightedTitle({ title, accent }: { title: string; accent: string }) {
  const index = title.indexOf(accent);
  if (index === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, index)}
      <em className="italic text-accent-ink">{accent}</em>
      {title.slice(index + accent.length)}
    </>
  );
}

function Preview({ visual }: { visual: LandingPage["visual"] }) {
  if (visual === "shopify") {
    return (
      <div className="mx-auto w-full max-w-[360px]">
        <WhatsAppAutomationMockup />
      </div>
    );
  }
  if (visual === "whatsapp") {
    return (
      <div className="mx-auto w-full max-w-[360px]">
        <ReviewCollectionMockup />
      </div>
    );
  }
  if (visual === "ugc") {
    return (
      <div className="mx-auto w-full max-w-[360px]">
        <MediaCollectionMockup />
      </div>
    );
  }
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <ManagementDashboardMockup />
    </div>
  );
}

export function LandingPageTemplate({ page }: { page: LandingPage }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.eyebrow, path: page.path },
  ];

  return (
    <div className="bg-canvas">
      <JsonLd
        data={[
          webPageSchema({
            name: page.metaTitle,
            description: page.metaDescription,
            path: page.path,
          }),
          breadcrumbSchema(crumbs),
          faqSchema(page.faqs),
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-muted">
              <li>
                <Link href="/" className="focus-ring rounded transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" strokeWidth={1.7} />
              </li>
              <li aria-current="page" className="text-ink">
                {page.eyebrow}
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 soft-pulse" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-muted">
                  Early access · In active build
                </span>
              </div>
              <p className="eyebrow mt-6">{page.eyebrow}</p>
              <h1 className="display mt-4 max-w-[760px] text-[clamp(2.5rem,5vw,4.7rem)]">
                <HighlightedTitle title={page.title} accent={page.accent} />
              </h1>
              <p className="body-copy mt-6 max-w-[620px]">{page.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={waitlistForm.hash} size="lg" withArrow>
                  Join the early-access list
                </ButtonLink>
                <ButtonLink href="#workflow" variant="secondary" size="lg">
                  See how it works
                </ButtonLink>
              </div>
              <p className="mt-4 max-w-[520px] text-[12px] leading-[1.65] text-muted">
                Pre-launch · Invite-only onboarding · No self-serve signup or
                announced pricing yet.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-[20px] border border-line bg-paper p-3 shadow-lift sm:p-4">
                <div className="flex items-center justify-between border-b border-line px-1 pb-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2 rounded-full bg-line-strong" />
                    <span className="size-2 rounded-full bg-line-strong" />
                    <span className="size-2 rounded-full bg-line-strong" />
                  </div>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                    Illustrative product preview
                  </span>
                </div>
                <div className="flex min-h-[360px] items-center justify-center rounded-[14px] bg-[#f4f1e9] p-4 sm:min-h-[400px] sm:p-6">
                  <Preview visual={page.visual} />
                </div>
                <p className="px-1 pt-3 text-[10.5px] leading-[1.55] text-muted">
                  Product mockup with sample data. Actual screens and features
                  are evolving during active build.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-16 lg:py-24">
          <div className="max-w-[760px]">
            <p className="eyebrow">Why this workflow</p>
            <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.4rem)]">
              {page.problemTitle}
            </h2>
            <p className="body-copy mt-5 max-w-[620px]">{page.problemIntro}</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-3">
            {page.problems.map((problem, index) => (
              <article key={problem.title} className="bg-canvas p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-accent-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-[1.45rem] leading-[1.2] tracking-[-0.02em] text-ink">
                  {problem.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.7] text-muted">
                  {problem.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-24 border-b border-line">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.3rem)]">
                From delivered order to useful review.
              </h2>
              <p className="mt-5 max-w-[420px] text-[14.5px] leading-[1.75] text-muted">
                UGCFlow is being built as a focused loop, not another
                all-in-one marketing suite. Every step exists to make the
                review request more timely, relevant and easy to answer.
              </p>
              <p className="mt-6 max-w-[420px] text-[12px] leading-[1.65] text-muted">
                Pre-launch note: the workflow below describes the planned
                product. Some steps are still in development.
              </p>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {page.steps.map((step, index) => (
                <li key={step.title} className="grid gap-3 py-6 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent-ink">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-[560] tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[600px] text-[13.5px] leading-[1.7] text-muted">
                      {step.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-[#f4f1e9]">
        <div className="shell py-16 lg:py-24">
          <div className="max-w-[720px]">
            <p className="eyebrow">What is being built</p>
            <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.4rem)]">
              A simpler way to ask for customer feedback.
            </h2>
            <p className="body-copy mt-5 max-w-[600px]">
              Four product decisions shape UGCFlow. Each one is designed to
              reduce friction for the customer and manual work for your team.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {page.features.map((feature) => (
              <article key={feature.title} className="rounded-[16px] border border-line bg-paper p-6 sm:p-7">
                <div className="flex size-8 items-center justify-center rounded-full border border-line bg-canvas">
                  <Check className="size-3.5 text-accent-ink" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-[18px] font-[560] tracking-[-0.02em] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.7] text-muted">
                  {feature.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <p className="eyebrow">Before you start</p>
              <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.2rem)]">
                {page.requirementsTitle}
              </h2>
              <p className="mt-5 max-w-[440px] text-[14px] leading-[1.75] text-muted">
                {page.requirementsIntro}
              </p>
            </div>
            <div className="rounded-[18px] border border-line bg-forest p-6 text-cream sm:p-8">
              <ul className="divide-y divide-cream/12">
                {page.requirements.map((requirement) => (
                  <li key={requirement.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-cream/20 text-[#b5c7a7]">
                      <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-[560] tracking-[-0.01em] text-cream">
                        {requirement.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.7] text-cream/60">
                        {requirement.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-16 lg:py-24">
          <div className="max-w-[740px]">
            <p className="eyebrow">Who it is for</p>
            <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.3rem)]">
              {page.audienceTitle}
            </h2>
            <p className="body-copy mt-5 max-w-[600px]">{page.audienceIntro}</p>
          </div>
          <div className="mt-11 grid gap-6 md:grid-cols-3">
            {page.audiences.map((audience) => (
              <article key={audience.title} className="border-t border-line-strong pt-5">
                <h3 className="text-[16px] font-[560] tracking-[-0.015em] text-ink">
                  {audience.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">
                  {audience.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
            <div>
              <p className="eyebrow">Common questions</p>
              <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.2rem)]">
                Clear answers, before you join.
              </h2>
              <p className="mt-5 max-w-[380px] text-[13.5px] leading-[1.7] text-muted">
                UGCFlow is early. These answers distinguish what exists today
                from what is being built.
              </p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {page.faqs.map((faq, index) => (
                <details key={faq.question} className="group py-5" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[15px] font-[550] leading-[1.45] tracking-[-0.015em] text-ink [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="mt-0.5 font-mono text-[15px] font-normal text-accent-ink transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[640px] text-[13.5px] leading-[1.75] text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-14 lg:py-20">
          <p className="eyebrow">Explore further</p>
          <h2 className="display mt-4 max-w-[680px] text-[clamp(1.9rem,3.2vw,2.7rem)]">
            Related workflows and practical guides.
          </h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {page.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring group flex items-start justify-between gap-5 rounded-[14px] border border-line bg-canvas p-5 transition-colors hover:border-line-strong hover:bg-shell"
              >
                <span>
                  <span className="block text-[14.5px] font-[550] tracking-[-0.015em] text-ink">
                    {link.label}
                  </span>
                  <span className="mt-1 block text-[12.5px] leading-[1.65] text-muted">
                    {link.copy}
                  </span>
                </span>
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-accent-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="shell py-16 lg:py-24">
          <div className="relative overflow-hidden rounded-[22px] bg-forest px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-16">
            <div className="relative max-w-[680px]">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream/55">
                Early access
              </p>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.5rem)]">
                {page.ctaTitle}
              </h2>
              <p className="mt-5 max-w-[560px] text-[14.5px] leading-[1.75] text-cream/65">
                {page.ctaCopy}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={waitlistForm.hash} variant="inverse" size="lg" withArrow>
                  Join the waitlist
                </ButtonLink>
                <Link
                  href="/blog"
                  className="focus-ring group inline-flex h-12 items-center gap-2 rounded-[10px] border border-cream/20 px-5 text-[14px] font-[520] text-cream transition-colors hover:bg-cream/10"
                >
                  Read the blog
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.7} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
