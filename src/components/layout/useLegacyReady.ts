"use client";

import { useEffect } from "react";

/**
 * Runs `init` once the original site's scripts (jQuery, Swiper, Owl, ...) have loaded, and runs the
 * returned cleanup when the component goes away. Used to start the page-specific scripts that were
 * written inline in the original HTML pages.
 */
export function useLegacyReady(init: () => void | (() => void), deps: unknown[] = []) {
  useEffect(() => {
    let cleanup: void | (() => void);
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      try { cleanup = init(); } catch (error) { console.error("Page script failed", error); }
    };
    if ((window as unknown as { __legacyReady?: boolean }).__legacyReady) run();
    else window.addEventListener("legacy-ready", run, { once: true });
    return () => {
      window.removeEventListener("legacy-ready", run);
      if (typeof cleanup === "function") cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
