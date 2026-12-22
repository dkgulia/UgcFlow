"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { LogoMark } from "@/components/ui/logo";
import { waitlistForm } from "@/lib/content";

export function WaitlistDialog() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener?.isConnected) {
      opener.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    const isWaitlistHref = (href: string) => {
      try {
        const url = new URL(href, window.location.href);
        return (
          url.origin === window.location.origin &&
          url.hash === waitlistForm.hash
        );
      } catch {
        return false;
      }
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const node = event.target;
      const anchor = node instanceof Element ? node.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (!isWaitlistHref(anchor.href)) return;

      event.preventDefault();
      openerRef.current = anchor;
      setOpen(true);
    };

    document.addEventListener("click", onClick, true);

    const openFromHash = () => {
      if (window.location.hash === waitlistForm.hash) {
        setOpen(true);
      }
    };

    const frame = window.requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close waitlist dialog"
        onClick={close}
        className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-dialog-title"
        className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-[560px] flex-col overflow-hidden rounded-[22px] border border-line-strong bg-paper shadow-[0_40px_100px_-30px_rgba(23,23,23,0.45)] sm:max-h-[calc(100dvh-3rem)]"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-[#fbfaf6] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-6 rounded-[6px]" />
            <h2
              id="waitlist-dialog-title"
              className="text-[13px] font-[570] tracking-[-0.015em] text-ink"
            >
              Join the waitlist
            </h2>
            <span className="hidden font-mono text-[8px] uppercase tracking-[0.11em] text-muted sm:inline">
              Early access
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Close waitlist dialog"
            className="focus-ring flex size-8 items-center justify-center rounded-full border border-line bg-paper text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
          >
            <X className="size-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <WaitlistForm />
        </div>
      </div>
    </div>,
    document.body,
  );
}
