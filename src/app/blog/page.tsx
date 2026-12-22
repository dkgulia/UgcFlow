import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/lib/blog";
import { waitlistForm } from "@/lib/content";
import {
  absoluteUrl,
  breadcrumbSchema,
  createMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { BlogCard } from "@/components/marketing/blog-card";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = createMetadata({
  title: "Shopify Review & UGC Collection Blog | UGCFlow",
  description:
    "Practical guides for Shopify D2C brands on collecting product reviews, photo and video reviews, WhatsApp review requests and customer UGC after delivery.",
  path: "/blog",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${absoluteUrl("/blog")}#blog`,
  name: "UGCFlow Review & UGC Collection Blog",
  url: absoluteUrl("/blog"),
  description:
    "Practical guides for Shopify D2C brands on collecting reviews, photos, videos and customer UGC after delivery.",
  inLanguage: "en-IN",
  publisher: { "@id": `${absoluteUrl("/")}#organization` },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    url: absoluteUrl(`/blog/${post.slug}`),
    datePublished: post.datePublished,
  })),
};

const solutionLinks = [
  {
    label: "Shopify review collection",
    href: "/shopify-review-collection",
    copy: "Post-delivery review workflow for Shopify orders.",
  },
  {
    label: "WhatsApp review collection",
    href: "/whatsapp-review-collection",
    copy: "Conversational requests, templates and opt-in basics.",
  },
  {
    label: "UGC collection platform",
    href: "/ugc-collection-platform",
    copy: "Customer photos and videos alongside written reviews.",
  },
  {
    label: "Beauty and skincare",
    href: "/solutions/beauty-skincare",
    copy: "Product-specific feedback for skincare and beauty brands.",
  },
];

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="bg-canvas">
      <JsonLd data={[blogSchema, breadcrumbSchema(crumbs)]} />

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-[11.5px] text-muted">
              <li>
                <Link href="/" className="focus-ring rounded transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                Blog
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:items-end">
            <div>
              <p className="eyebrow">The UGCFlow journal</p>
              <h1 className="display mt-4 max-w-[780px] text-[clamp(2.5rem,5.5vw,4.8rem)]">
                Practical guides for collecting reviews and customer stories.
              </h1>
              <p className="body-copy mt-6 max-w-[620px]">
                No growth hacks or inflated benchmarks. Clear, useful guidance
                for Shopify D2C teams that want more specific product feedback,
                better-timed requests and customer content they can use
                responsibly.
              </p>
            </div>
            <div className="rounded-[14px] border border-line bg-paper p-5">
              <div className="flex items-center gap-2 text-accent-ink">
                <BookOpen className="size-4" strokeWidth={1.7} aria-hidden="true" />
                <p className="font-mono text-[9px] uppercase tracking-[0.12em]">
                  Start here
                </p>
              </div>
              <p className="mt-3 text-[13px] leading-[1.7] text-muted">
                New to post-delivery reviews? Begin with the Shopify workflow
                guide, then explore WhatsApp and photo/video collection.
              </p>
              <Link
                href="/blog/how-to-collect-product-reviews-on-shopify"
                className="focus-ring mt-4 inline-flex items-center gap-1.5 rounded text-[12.5px] font-[540] text-ink transition-colors hover:text-accent-ink"
              >
                Read the foundational guide
                <ArrowUpRight className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-14 lg:py-20">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Featured guide</p>
              <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.5rem)]">
                Start with the workflow.
              </h2>
            </div>
          </div>
          <BlogCard post={featured} featured />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-16 lg:py-24">
          <div className="max-w-[680px]">
            <p className="eyebrow">All guides</p>
            <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.3rem)]">
              Reviews, media and follow-ups — explained simply.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-[#f4f1e9]">
        <div className="shell py-14 lg:py-20">
          <div className="max-w-[640px]">
            <p className="eyebrow">Solutions</p>
            <h2 className="display mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)]">
              See how UGCFlow is being built for each workflow.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {solutionLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring group flex items-center justify-between gap-5 rounded-[14px] border border-line bg-paper p-5 transition-colors hover:border-line-strong"
              >
                <span>
                  <span className="block text-[14.5px] font-[550] tracking-[-0.015em] text-ink">
                    {link.label}
                  </span>
                  <span className="mt-1 block text-[12.5px] leading-[1.65] text-muted">
                    {link.copy}
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-accent-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="shell py-16 lg:py-24">
          <div className="rounded-[22px] bg-forest px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-14">
            <div className="max-w-[640px]">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream/55">
                Early access
              </p>
              <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.3rem)]">
                Want a simpler way to ask for reviews?
              </h2>
              <p className="mt-5 max-w-[540px] text-[14px] leading-[1.75] text-cream/65">
                UGCFlow is in active build for Shopify D2C brands. Join the
                waitlist for progress updates and early onboarding news.
              </p>
              <div className="mt-7">
                <ButtonLink href={waitlistForm.hash} variant="inverse" size="lg" withArrow>
                  Join the early-access list
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
