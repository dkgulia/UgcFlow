import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock3 } from "lucide-react";
import {
  blogPosts,
  formatBlogDate,
  getBlogPost,
} from "@/lib/blog";
import { waitlistForm } from "@/lib/content";
import {
  blogPostingSchema,
  breadcrumbSchema,
  createMetadata,
  faqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { ButtonLink } from "@/components/ui/button";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return createMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];

  const articleSchema = blogPostingSchema({
    headline: post.title,
    description: post.metaDescription,
    path,
    image: post.image.fallback,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
  });

  return (
    <div className="bg-canvas">
      <JsonLd
        data={[
          articleSchema,
          breadcrumbSchema(crumbs),
          faqSchema(post.faqs),
        ]}
      />

      <article>
        <header className="border-b border-line">
          <div className="shell py-10 sm:py-14 lg:py-16">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-muted">
                <li>
                  <Link href="/" className="focus-ring rounded transition-colors hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="focus-ring rounded transition-colors hover:text-ink">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="line-clamp-1 max-w-[260px] text-ink sm:max-w-none">
                  {post.title}
                </li>
              </ol>
            </nav>

            <div className="max-w-[880px]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-accent-ink">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                  <Clock3 className="size-3" strokeWidth={1.7} aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>

              <h1 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.7rem)]">
                {post.title}
              </h1>
              <p className="body-copy mt-6 max-w-[700px]">{post.excerpt}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-[11.5px] text-muted">
                <span className="font-[540] text-ink">UGCFlow Editorial</span>
                <span aria-hidden="true">·</span>
                <span>
                  Published{" "}
                  <time dateTime={post.datePublished}>
                    {formatBlogDate(post.datePublished)}
                  </time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Updated{" "}
                  <time dateTime={post.dateModified}>
                    {formatBlogDate(post.dateModified)}
                  </time>
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="shell pt-8 sm:pt-10">
          <figure>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] bg-sand sm:aspect-[2.2/1]">
              <ImageWithFallback
                src={post.image.src}
                fallbackSrc={post.image.fallback}
                alt={post.imageAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[10.5px] text-muted">
              {post.imageCaption}
            </figcaption>
          </figure>
        </div>

        <div className="shell py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,760px)] lg:gap-16 xl:gap-24">
            <aside>
              <div className="rounded-[14px] border border-line bg-paper p-5 lg:sticky lg:top-28">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-muted">
                  Key takeaways
                </p>
                <ul className="mt-4 space-y-3">
                  {post.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-2.5">
                      <Check
                        className="mt-1 size-3 shrink-0 text-accent-ink"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="text-[12px] leading-[1.65] text-muted">
                        {takeaway}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-line pt-5">
                  <p className="text-[12px] leading-[1.65] text-muted">
                    UGCFlow is in active build. Follow progress or join the
                    early-access list.
                  </p>
                  <Link
                    href={waitlistForm.hash}
                    className="focus-ring mt-3 inline-flex items-center gap-1.5 rounded text-[12px] font-[540] text-accent-ink transition-colors hover:text-ink"
                  >
                    Join the waitlist
                    <ArrowUpRight className="size-3" strokeWidth={1.7} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="article-copy min-w-0">
              {post.sections.map((section) => (
                <section key={section.heading} className="mb-10 last:mb-0">
                  <h2 className="font-serif text-[clamp(1.65rem,3vw,2.1rem)] leading-[1.2] tracking-[-0.025em] text-ink">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-4 text-[15px] leading-[1.8] text-ink-soft"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets ? (
                    <ul className="mt-5 space-y-2.5 border-l border-line-strong pl-5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-[14.5px] leading-[1.75] text-ink-soft"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.script ? (
                    <div className="mt-6 rounded-[16px] border border-line bg-[#f4f1e9] p-5 sm:p-6">
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-accent-ink">
                        {section.script.label}
                      </p>
                      <p className="mt-3 rounded-[12px] rounded-tl-[4px] border border-line bg-paper p-4 text-[14px] leading-[1.75] text-ink-soft">
                        {section.script.body}
                      </p>
                      <p className="mt-3 text-[10.5px] leading-[1.55] text-muted">
                        Example copy only. Adapt it to your brand voice, approved
                        templates and the rules that apply to your business.
                      </p>
                    </div>
                  ) : null}
                </section>
              ))}

              <section className="mt-14 border-t border-line pt-10">
                <p className="eyebrow">Common questions</p>
                <h2 className="display mt-4 text-[clamp(1.9rem,3.2vw,2.6rem)]">
                  Quick answers.
                </h2>
                <div className="mt-6 divide-y divide-line border-y border-line">
                  {post.faqs.map((faq, index) => (
                    <details key={faq.question} className="group py-5" open={index === 0}>
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-[15px] font-[550] leading-[1.45] tracking-[-0.015em] text-ink [&::-webkit-details-marker]:hidden">
                        {faq.question}
                        <span className="mt-0.5 font-mono text-[15px] font-normal text-accent-ink transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 max-w-[660px] text-[14px] leading-[1.75] text-muted">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line bg-paper">
        <div className="shell py-14 lg:py-20">
          <p className="eyebrow">Keep reading</p>
          <h2 className="display mt-4 text-[clamp(1.9rem,3.2vw,2.7rem)]">
            Related reading and next steps.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {post.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring group flex items-center justify-between gap-4 rounded-[14px] border border-line bg-canvas p-5 transition-colors hover:border-line-strong"
              >
                <span className="text-[14px] font-[550] leading-[1.45] tracking-[-0.01em] text-ink">
                  {link.label}
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-accent-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <Link
              href="/blog"
              className="focus-ring inline-flex items-center gap-2 rounded text-[12.5px] font-[530] text-ink transition-colors hover:text-accent-ink"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
              Back to all guides
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="shell py-16 lg:py-24">
          <div className="rounded-[22px] bg-forest px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-14">
            <div className="max-w-[640px]">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream/55">
                UGCFlow early access
              </p>
              <h2 className="display mt-4 text-[clamp(2rem,3.8vw,3.3rem)]">
                Put this guide into a simpler workflow.
              </h2>
              <p className="mt-5 max-w-[540px] text-[14px] leading-[1.75] text-cream/65">
                UGCFlow is being built to send post-delivery review requests
                through WhatsApp for Shopify D2C brands and organize reviews,
                photos and videos in one dashboard. Join the waitlist for
                progress updates and early onboarding news.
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
