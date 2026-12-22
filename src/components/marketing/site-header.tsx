"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks, waitlistForm } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sectionHref = (href: string) =>
    href.startsWith("#") ? (isHome ? href : `/${href}`) : href;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-canvas/90 shadow-[0_1px_0_rgba(23,23,23,0.02)] backdrop-blur-xl"
          : "border-b border-transparent bg-canvas/0",
      )}
    >
      <div className="shell">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <div className="flex items-center gap-10">
            <Logo />
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={sectionHref(link.href)}
                      className="group/link relative inline-flex h-8 items-center text-[13px] font-[480] tracking-[-0.01em] text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink/40 transition-transform duration-300 group-hover/link:scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="https://www.producthunt.com/products/ugcflow?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ugcflow"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-block rounded"
              aria-label="UGCFlow on Product Hunt"
            >
              <Image
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1377395&theme=light&t=1797968129932"
                alt="UGCFlow - Turn delivered orders into customer stories | Product Hunt"
                width={250}
                height={54}
                unoptimized
                className="h-9 w-auto"
              />
            </a>
            <ButtonLink
              href={sectionHref(waitlistForm.hash)}
              withArrow
              className="h-[38px] rounded-[9px] px-4 text-[13px]"
            >
              Join waitlist
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="https://www.producthunt.com/products/ugcflow?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ugcflow"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-block rounded"
              aria-label="UGCFlow on Product Hunt"
            >
              <Image
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1377395&theme=light&t=1797968129932"
                alt="UGCFlow - Turn delivered orders into customer stories | Product Hunt"
                width={250}
                height={54}
                unoptimized
                className="h-8 w-auto"
              />
            </a>
            <div className="hidden min-[480px]:block">
              <ButtonLink
                href={sectionHref(waitlistForm.hash)}
                className="h-9 rounded-[8px] px-3 text-[12.5px]"
              >
                Join waitlist
              </ButtonLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen((value) => !value)}
              className="focus-ring flex size-10 items-center justify-center rounded-[9px] border border-line bg-paper/60 text-ink transition-colors hover:bg-paper"
            >
              {open ? (
                <X className="size-[18px]" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Menu className="size-[18px]" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "overflow-hidden border-line bg-canvas transition-[max-height,opacity] duration-300 ease-out lg:hidden",
          open ? "max-h-[520px] border-t opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="shell py-7">
          <nav aria-label="Mobile primary">
            <ul className="grid gap-1">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={sectionHref(link.href)}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-lg px-1 py-3 text-[22px] font-[470] tracking-[-0.035em] text-ink"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] tracking-[0.12em] text-muted">
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-5 border-t border-line pt-5">
            <ButtonLink
              href={sectionHref(waitlistForm.hash)}
              onClick={() => setOpen(false)}
              className="h-11 w-full"
              withArrow
            >
              Join waitlist
            </ButtonLink>
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-muted">
            Built for growing Indian Shopify beauty brands.
          </p>
        </div>
      </div>
    </header>
  );
}
