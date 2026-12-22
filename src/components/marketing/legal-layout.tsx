import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { site, waitlistForm } from "@/lib/content";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalLayoutProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalLayout({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: LegalLayoutProps) {
  return (
    <div className="bg-canvas">
      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <Reveal>
            <Link
              href="/"
              className="focus-ring group inline-flex items-center gap-2 rounded text-[11.5px] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              Back to UGCFlow
            </Link>
            <div className="mt-10">
              <p className="eyebrow">{eyebrow}</p>
            </div>
            <h1 className="display mt-6 max-w-[900px] text-[clamp(2.8rem,6vw,5.2rem)]">
              {title}
            </h1>
            <p className="body-copy mt-6 max-w-[620px]">{intro}</p>
            <p className="mt-7 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
              Last updated · {updated}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,720px)] lg:gap-20 xl:gap-28">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-muted">
                On this page
              </p>
              <nav aria-label="On this page" className="mt-4">
                <ol className="space-y-0 border-t border-line">
                  {sections.map((section, index) => (
                    <li key={section.id} className="border-b border-line">
                      <a
                        href={`#${section.id}`}
                        className="focus-ring group flex items-baseline gap-2.5 rounded py-2.5 text-[11.5px] leading-[1.5] text-muted transition-colors hover:text-ink"
                      >
                        <span className="font-mono text-[7.5px] tracking-[0.06em] text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-8 rounded-[12px] border border-line bg-[#f6f3ec] p-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.11em] text-muted">
                  Questions
                </p>
                <p className="mt-2 text-[12px] leading-[1.6] text-muted">
                  Something unclear? Write to us and we&apos;ll answer plainly.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="focus-ring group mt-3 inline-flex items-center gap-1.5 rounded text-[11.5px] font-medium text-accent-ink transition-colors hover:text-ink"
                >
                  <Mail className="size-3" strokeWidth={1.7} aria-hidden="true" />
                  {site.email}
                  <ArrowUpRight
                    className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </aside>

          <article className="legal-copy max-w-[720px]">
            {sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id}>{section.title}</h2>
                {section.content}
              </section>
            ))}

            <div className="mt-12 rounded-[14px] border border-line bg-paper p-6">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent-ink">
                Talk to a person
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.7] text-muted">
                This policy is maintained by the UGCFlow team. For any privacy
                or terms question, email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll
                respond as soon as we can.
              </p>
              <Link
                href={waitlistForm.path}
                className="focus-ring group mt-4 inline-flex items-center gap-2 rounded text-[12px] font-medium text-ink transition-colors hover:text-accent-ink"
              >
                Join the early-access list
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
