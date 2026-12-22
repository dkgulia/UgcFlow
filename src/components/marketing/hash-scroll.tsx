"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Next.js can change the URL hash during a client-side route transition
 * before the destination section exists, so the browser's native anchor
 * scroll is skipped. Re-run it once the new route has painted.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const targetForHash = (hash: string) => {
      let id = hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {}

      return document.getElementById(id);
    };

    const scrollToHash = (behavior: ScrollBehavior = "instant") => {
      const hash = window.location.hash;
      if (!hash) return;

      const target = targetForHash(hash);
      if (target) {
        target.scrollIntoView({ block: "start", behavior });
      }
    };

    /**
     * A second click on a link whose hash is already in the URL does not
     * trigger a native scroll, so re-run it for same-page anchors such as
     * "Join waitlist" after the visitor has scrolled back up.
     */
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

      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash ||
        url.hash !== window.location.hash
      ) {
        return;
      }

      const target = targetForHash(url.hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ block: "start", behavior: "smooth" });
    };

    const frame = window.requestAnimationFrame(() => scrollToHash());
    const retry = window.setTimeout(() => scrollToHash(), 100);
    const onChange = () => scrollToHash();
    const stopListening = window.setTimeout(
      () => window.removeEventListener("hashchange", onChange),
      1200,
    );

    window.addEventListener("hashchange", onChange);
    document.addEventListener("click", onClick, true);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      window.clearTimeout(stopListening);
      window.removeEventListener("hashchange", onChange);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
