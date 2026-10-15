"use client";

import { useLegacyReady } from "../layout/useLegacyReady";

type JQ = (selector: string) => { fancybox: (opts?: object) => void };

/**
 * Activates jQuery Fancybox on `.gallery-lightbox a` and `.insights-lightbox a`
 * once legacy scripts are ready — matches the original setup.js init:
 *   $(".gallery-lightbox a").fancybox();
 *   $(".insights-lightbox a").fancybox();
 */
export default function LightboxInit({ selector = ".insights-lightbox a" }: { selector?: string }) {
  useLegacyReady(() => {
    const $ = (window as unknown as { jQuery?: JQ }).jQuery;
    if (!$) return;
    try {
      $(selector).fancybox();
    } catch { /* fancybox not loaded yet */ }
  });
  return null;
}
