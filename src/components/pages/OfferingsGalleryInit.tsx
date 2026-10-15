"use client";

import { useLegacyReady } from "../layout/useLegacyReady";

type Owl = { owlCarousel: (o: object | string) => void; hasClass: (c: string) => boolean };
type JQ = (el: Element | string) => Owl;

/** Starts the "Cohort demo day" slider with the same settings as the original setup.js. */
export default function OfferingsGalleryInit() {
  useLegacyReady(() => {
    const $ = (window as unknown as { jQuery?: JQ }).jQuery;
    const el = document.querySelector(".programmeOfferingGallery");
    if (!$ || !el) return;
    const $el = $(el);
    if ($el.hasClass("owl-loaded")) return;
    $el.owlCarousel({
      items: 3, margin: 10, loop: true, nav: true, dots: false, autoplay: true, autoplayTimeout: 2000, autoplayHoverPause: true,
      responsiveClass: true,
      responsive: {
        0: { items: 1, nav: false, navText: false, dots: true, autoplay: true, autoplayHoverPause: true },
        600: { items: 2 },
        1024: { items: 2 },
        1400: { items: 3, nav: true },
        1600: { items: 3, nav: true },
      },
    });
    return () => { try { $el.owlCarousel("destroy"); } catch { /* already gone */ } };
  });
  return null;
}
