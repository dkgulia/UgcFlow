import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatBlogDate, type BlogPost } from "@/lib/blog";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <article
      className={
        featured
          ? "group grid overflow-hidden rounded-[18px] border border-line bg-paper lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
          : "group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-paper transition-colors hover:border-line-strong"
      }
    >
      <Link
        href={`/blog/${post.slug}`}
        className={`focus-ring relative block overflow-hidden bg-sand ${
          featured ? "min-h-[240px] lg:min-h-[360px]" : "aspect-[16/10]"
        }`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <ImageWithFallback
          src={post.image.src}
          fallbackSrc={post.image.fallback}
          alt=""
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 640px, 100vw"
              : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </Link>

      <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-8 lg:p-10" : "p-5 sm:p-6"}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-accent-ink">
            {post.category}
          </span>
          <span className="text-[10px] text-faint" aria-hidden="true">
            ·
          </span>
          <span className="text-[10.5px] text-muted">{post.readingTime}</span>
        </div>

        <h2
          className={`mt-3 font-serif leading-[1.15] tracking-[-0.025em] text-ink ${
            featured
              ? "text-[clamp(1.8rem,3vw,2.55rem)]"
              : "text-[1.45rem]"
          }`}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="focus-ring rounded decoration-accent/50 underline-offset-4 transition-colors hover:text-accent-ink"
          >
            {post.title}
          </Link>
        </h2>

        <p
          className={`mt-3 leading-[1.7] text-muted ${
            featured ? "text-[14.5px] line-clamp-4" : "text-[13px] line-clamp-3"
          }`}
        >
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <time
            dateTime={post.datePublished}
            className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-faint"
          >
            {formatBlogDate(post.datePublished)}
          </time>
          <Link
            href={`/blog/${post.slug}`}
            className="focus-ring inline-flex items-center gap-1.5 rounded text-[12px] font-[530] text-ink transition-colors group-hover:text-accent-ink"
          >
            Read guide
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
