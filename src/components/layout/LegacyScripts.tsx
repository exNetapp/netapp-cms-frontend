"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Same scripts, same order as the original site. */
const SCRIPTS = [
  "/assets/js/jquery.js",
  "/vendor/bootstrap/bootstrap.bundle.min.js",
  "/assets/js/owl.carousel.min.js",
  "/vendor/swiper/swiper-bundle.min.js",
  "/vendor/aos/aos.js",
  "/assets/js/gsap.min.js",
  "/assets/js/ScrollTrigger.min.js",
  "/assets/js/isotope.pkgd.min.js",
  "/assets/js/jquery.fancybox.min.js",
  "/assets/js/page-init.js",
  "/assets/js/setup.js",
];

function load(src: string) {
  return new Promise<void>((resolve) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => resolve(); // one missing file must not stop the others
    document.body.appendChild(el);
  });
}

export default function LegacyScripts() {
  const pathname = usePathname();
  // After each page change, let the animation library find the new elements.
  useEffect(() => {
    const aos = (window as unknown as { AOS?: { refreshHard: () => void } }).AOS;
    const id = window.setTimeout(() => aos?.refreshHard(), 150);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      for (const src of SCRIPTS) {
        if (cancelled) return;
        if (document.querySelector(`script[data-legacy="${src}"]`)) continue;
        await load(src);
      }
      // The original scripts start on the window "load" event, which has already happened.
      window.dispatchEvent(new Event("load"));
      (window as unknown as { __legacyReady?: boolean }).__legacyReady = true;
      window.dispatchEvent(new Event("legacy-ready"));
      (window as unknown as { AOS?: { init: (o?: object) => void } }).AOS?.init();
    };
    if (document.readyState === "complete") void start();
    else window.addEventListener("load", () => void start(), { once: true });
    return () => { cancelled = true; };
  }, []);
  return null;
}
