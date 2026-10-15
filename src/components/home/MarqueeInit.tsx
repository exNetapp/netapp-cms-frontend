"use client";

import { useLegacyReady } from "../layout/useLegacyReady";

type SwiperCtor = new (selector: string | Element, options: object) => { destroy: (a?: boolean, b?: boolean) => void };

const BREAKPOINTS = {
  320: { slidesPerView: 2, spaceBetween: 20 },
  640: { slidesPerView: 3, spaceBetween: 20 },
  768: { slidesPerView: 4 },
  1024: { slidesPerView: 5 },
};

/** Starts the two sliding logo rows (the original inline "STRAIGHT MARQUEE" and "REVERSE MARQUEE" script). */
export default function MarqueeInit({ scope }: { scope?: string }) {
  useLegacyReady(() => {
    const Swiper = (window as unknown as { Swiper?: SwiperCtor }).Swiper;
    if (!Swiper) return;
    const made: { destroy: (a?: boolean, b?: boolean) => void }[] = [];
    for (const [selector, reverse] of [[".marquee-carousel", false], [".reverse-marquee-carousel", true]] as const) {
      const el = document.querySelector<HTMLElement>(`${scope ? scope + " " : ""}${selector}`);
      if (!el) continue;
      made.push(new Swiper(el, {
        autoplay: { delay: 0.5, disableOnInteraction: false, pauseOnMouseEnter: true, ...(reverse ? { reverseDirection: true } : {}) },
        slidesPerView: 5,
        speed: Number(el.dataset.speed) || 10000,
        spaceBetween: 30,
        resistance: true,
        resistanceRatio: 0,
        loop: true,
        allowTouchMove: true,
        mousewheel: { forceToAxis: true },
        breakpoints: BREAKPOINTS,
      }));
    }
    return () => made.forEach((s) => { try { s.destroy(true, true); } catch { /* already gone */ } });
  });
  return null;
}
