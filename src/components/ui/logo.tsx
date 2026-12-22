import Link from "next/link";
import type { ReactNode } from "react";

type LogoProps = {
  className?: string;
  tone?: "ink" | "cream";
  withWordmark?: boolean;
  href?: string;
};

export function LogoMark({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "cream";
}) {
  const isInk = tone === "ink";

  return (
    <span
      className={[
        "inline-flex size-8 shrink-0 items-center justify-center rounded-[9px]",
        isInk ? "bg-accent-ink text-canvas" : "bg-cream text-forest",
        className ?? "",
      ].join(" ")}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-[19px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.1 15.1c0-4 3.3-7.3 7.3-7.3 2.3 0 4.4 1.1 5.8 2.8"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
        />
        <path
          d="M17.9 8.9c0 4-3.3 7.3-7.3 7.3-2.3 0-4.4-1.1-5.8-2.8"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.35" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  tone = "ink",
  withWordmark = true,
  href = "/",
}: LogoProps): ReactNode {
  const isInk = tone === "ink";
  const wordmark = (
    <>
      <span
        className={[
          "text-[19px] font-[590] leading-none tracking-[-0.055em]",
          isInk ? "text-ink" : "text-cream",
        ].join(" ")}
      >
        UGCFlow
      </span>
      <span className="sr-only"> (home)</span>
    </>
  );

  const content = (
    <>
      <LogoMark tone={tone} />
      {withWordmark ? wordmark : null}
    </>
  );

  if (!href) {
    return (
      <span className={["inline-flex items-center gap-2.5", className ?? ""].join(" ")}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label="UGCFlow home"
      className={[
        "focus-ring inline-flex items-center gap-2.5 rounded-md",
        className ?? "",
      ].join(" ")}
    >
      {content}
    </Link>
  );
}
