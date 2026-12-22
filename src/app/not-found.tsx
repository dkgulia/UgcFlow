import type { Metadata } from "next";
import Link from "next/link";
import { waitlistForm } from "@/lib/content";

export const metadata: Metadata = {
  title: "Not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="display mt-6 max-w-2xl text-[clamp(2.6rem,5vw,4.5rem)]">
        This page went <span className="serif italic text-accent-ink">missing.</span>
      </h1>
      <p className="body-copy mt-5 max-w-md">
        The link may be old, or the page may have moved. Head back to the
        homepage or join the waitlist while you&apos;re here.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="focus-ring inline-flex h-11 items-center justify-center rounded-[10px] bg-ink px-5 text-[13.5px] font-medium text-cream transition-colors hover:bg-[#2c2b27]"
        >
          Back to home
        </Link>
        <Link
          href={waitlistForm.path}
          className="focus-ring inline-flex h-11 items-center justify-center rounded-[10px] border border-line-strong px-5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink/35"
        >
          Join the waitlist
        </Link>
      </div>
    </section>
  );
}
