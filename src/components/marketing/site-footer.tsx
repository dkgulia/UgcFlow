import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "@/lib/content";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="shell">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-16 lg:py-20">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <Logo tone="cream" />
            <p className="mt-5 text-[14px] leading-[1.7] text-cream/60">
              UGCFlow is being built to turn delivered orders into genuine
              reviews, customer photos and videos, collected quietly through
              WhatsApp.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-3 py-1.5 text-[11px] text-cream/55">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full rounded-full bg-[#b5c7a7] opacity-60 soft-pulse" />
                <span className="relative inline-flex size-1.5 rounded-full bg-[#b5c7a7]" />
              </span>
              Built in India, for Indian D2C
            </div>
            <a
              href="https://www.producthunt.com/products/ugcflow?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ugcflow"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-6 inline-block rounded"
              aria-label="UGCFlow on Product Hunt"
            >
              <Image
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1377395&theme=light&t=1797968129932"
                alt="UGCFlow - Turn delivered orders into customer stories | Product Hunt"
                width={250}
                height={54}
                unoptimized
              />
            </a>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-cream/60">
              Product
            </h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="focus-ring inline-flex items-center gap-1 rounded text-[13.5px] text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-cream/60">
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("mailto:") ? (
                    <a
                      href={link.href}
                      className="focus-ring inline-flex items-center gap-1 rounded text-[13.5px] text-cream/70 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="focus-ring inline-flex items-center gap-1 rounded text-[13.5px] text-cream/70 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/12 py-6 text-[11px] leading-relaxed text-cream/55 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <p>© 2026 NEXORA. UGCFlow is a NEXORA product.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="focus-ring rounded transition-colors hover:text-cream/70"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="max-w-[560px] xl:text-right">
            Shopify is a trademark of Shopify Inc. WhatsApp is a trademark of
            Meta Platforms, Inc. UGCFlow is an independent product by NEXORA.
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden"
      >
        <div className="whitespace-nowrap px-4 pb-2 text-center font-[560] leading-[0.72] tracking-[-0.085em] text-cream/[0.045] [font-size:clamp(6rem,19vw,17rem)] before:block before:content-['UGCFlow']" />
      </div>
    </footer>
  );
}
