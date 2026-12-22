import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({
  className,
  size = 11,
  label = "5 out of 5 stars",
}: {
  className?: string;
  size?: number;
  label?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-[2px]", className)}
      role="img"
      aria-label={label}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          style={{ width: size, height: size }}
          className="fill-[#8a9a7c] text-[#8a9a7c]"
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function MockTag({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[5px] px-1.5 py-1 font-mono text-[8px] leading-none tracking-[0.08em] uppercase",
        tone === "light"
          ? "bg-ink/[0.055] text-muted"
          : "bg-cream/10 text-cream/55",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function AvatarMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-ink text-canvas",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none">
        <path
          d="M6.1 15.1c0-4 3.3-7.3 7.3-7.3 2.3 0 4.4 1.1 5.8 2.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M17.9 8.9c0 4-3.3 7.3-7.3 7.3-2.3 0-4.4-1.1-5.8-2.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.35" fill="currentColor" />
      </svg>
    </span>
  );
}
