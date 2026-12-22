import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock, Mail } from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { site, waitlistForm } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "UGCFlow workspace access is invite-only while we onboard our first brands.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <div className="bg-[#f4f1e9]">
      <section className="shell py-8 sm:py-10 lg:py-14">
        <div className="overflow-hidden rounded-[24px] border border-line bg-paper shadow-[0_30px_80px_-50px_rgba(23,23,23,0.35)] lg:grid lg:min-h-[calc(100dvh-184px)] lg:grid-cols-[1.04fr_0.96fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-forest p-12 text-cream lg:flex xl:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full border border-cream/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 size-[380px] rounded-full border border-cream/[0.06]"
            />

            <Logo tone="cream" />

            <div className="relative py-14">
              <p className="eyebrow eyebrow-inverse">The UGCFlow workspace</p>
              <p className="display mt-6 max-w-[480px] text-[clamp(2.7rem,4vw,4.2rem)] text-cream">
                Every story, in{" "}
                <em className="serif italic text-[#c2cfb7]">one calm place.</em>
              </p>
              <p className="mt-5 max-w-[390px] text-[14px] leading-[1.7] text-cream/50">
                Reviews, photos and customer conversations, collected,
                organised and ready for your team.
              </p>
            </div>

            <div className="relative max-w-[370px] rounded-[14px] border border-cream/10 bg-cream/[0.045] p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <LogoMark tone="cream" className="size-6 rounded-[6px]" />
                  <span className="text-[10px] font-[550] text-cream/80">
                    Your brand
                  </span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.09em] text-cream/55">
                  <span className="size-1 rounded-full bg-[#a9be9a]" />
                  Sample
                </span>
              </div>
              <div className="mt-3 rounded-[7px] rounded-tl-[2px] bg-cream/[0.08] px-3 py-2.5">
                <p className="text-[10px] leading-[1.55] text-cream/70">
                  Hi Ananya! Your order has been delivered. We&apos;d love to
                  know how you liked it.
                </p>
              </div>
              <div className="mt-2 flex items-center gap-2 border-t border-cream/10 pt-2.5">
                <span className="flex size-5 items-center justify-center rounded-full border border-[#a9be9a]/25 bg-[#a9be9a]/10 text-[#b8caab]">
                  <svg viewBox="0 0 10 10" className="size-2.5" fill="none">
                    <path
                      d="M2 5.2 4 7l4-4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[9px] text-cream/60">
                  One conversation. A review and a photo.
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14 xl:p-16">
            <div className="lg:hidden">
              <Logo />
            </div>

            <span className="mt-10 flex size-11 items-center justify-center rounded-full border border-line bg-[#f7f4ed] text-accent-ink lg:mt-0">
              <Lock className="size-4.5" strokeWidth={1.7} aria-hidden="true" />
            </span>

            <p className="eyebrow mt-6">Invite-only access</p>
            <h1 className="display mt-4 max-w-[420px] text-[clamp(2.3rem,4vw,3.5rem)]">
              The workspace is{" "}
              <em className="serif italic text-accent-ink">opening soon.</em>
            </h1>
            <p className="body-copy mt-5 max-w-[400px]">
              UGCFlow is preparing to onboard its first brands. Self-serve
              sign-in is not open yet. Early-access brands will receive
              workspace details directly from our team.
            </p>

            <div className="mt-8 flex max-w-[400px] flex-col gap-2.5">
              <ButtonLink
                href={waitlistForm.path}
                size="lg"
                withArrow
                className="w-full"
              >
                Join the early-access list
              </ButtonLink>
              <a
                href={`mailto:${site.email}?subject=UGCFlow%20workspace%20access`}
                className="focus-ring inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-line-strong text-[13.5px] font-medium text-ink transition-colors hover:border-ink/35 hover:bg-ink/[0.025]"
              >
                <Mail className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
                Email the team
              </a>
            </div>

            <div className="mt-10 max-w-[400px] border-t border-line pt-5">
              <p className="text-[12px] font-[540] text-ink-soft">
                Already working with us?
              </p>
              <p className="mt-1.5 text-[11.5px] leading-[1.65] text-muted">
                Write to{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="focus-ring rounded font-medium text-accent-ink underline decoration-line-strong underline-offset-2 transition-colors hover:text-ink"
                >
                  {site.email}
                </a>{" "}
                and we&apos;ll help you get into your workspace.
              </p>
            </div>

            <Link
              href="/"
              className="focus-ring group mt-10 inline-flex w-fit items-center gap-2 rounded text-[11.5px] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              Back to the website
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 px-1 text-[10px] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>UGCFlow is an independent product, built in India.</p>
          <Link
            href="/privacy"
            className="focus-ring inline-flex items-center gap-1 rounded transition-colors hover:text-ink"
          >
            How we handle your details
            <ArrowRight className="size-3" strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
