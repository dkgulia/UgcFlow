import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "quiet" | "inverse";
type Size = "md" | "lg";

const base =
  "focus-ring group/button inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-[520] tracking-[-0.012em] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-[#fbfaf7] shadow-[0_1px_1px_rgba(23,23,23,0.2)] hover:bg-[#2c2b27] hover:shadow-[0_8px_24px_-12px_rgba(23,23,23,0.55)] active:translate-y-px",
  secondary:
    "border border-line-strong bg-transparent text-ink hover:border-ink/35 hover:bg-ink/[0.035] active:translate-y-px",
  quiet:
    "bg-transparent text-ink-soft hover:bg-ink/[0.05] hover:text-ink",
  inverse:
    "bg-cream text-ink shadow-[0_1px_1px_rgba(0,0,0,0.16)] hover:bg-white active:translate-y-px",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-[13.5px]",
  lg: "h-12 px-5 text-[14px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  withArrow = false,
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const external = href.startsWith("http") || href.startsWith("mailto:");

  if (external) {
    return (
      <a
        href={href}
        className={cn(base, variants[variant], sizes[size], className)}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noreferrer noopener" }
          : {})}
      >
        {children}
        {withArrow ? (
          <ArrowRight
            className="size-[15px] transition-transform duration-200 group-hover/button:translate-x-0.5"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        ) : null}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
      {withArrow ? (
        <ArrowRight
          className="size-[15px] transition-transform duration-200 group-hover/button:translate-x-0.5"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      ) : null}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  withArrow = false,
  ...props
}: {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
} & ComponentProps<"button">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
      {withArrow ? (
        <ArrowRight
          className="size-[15px] transition-transform duration-200 group-hover/button:translate-x-0.5"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
}

export { base as buttonBase, variants as buttonVariants, sizes as buttonSizes };
