"use client";

import { useLegacyReady } from "../layout/useLegacyReady";

type IsotopeFn = (opts?: object) => void;
type IsotopeGrid = { isotope: (opts?: object | string) => void };
type JQ = (selector: string | Element) => IsotopeGrid & {
  on: (event: string, handler: (this: HTMLSelectElement) => void) => void;
};

/**
 * Wires the `.filters-newsevents` <select> to Isotope on `#news-events`.
 * Matches the original setup.js:
 *   var $grid1 = $('#news-events').isotope({});
 *   $('.filters-newsevents').on('change', function() {
 *     $grid1.isotope({ filter: this.value });
 *   });
 */
export default function IsotopeFilterInit() {
  useLegacyReady(() => {
    const $ = (window as unknown as { jQuery?: JQ }).jQuery;
    if (!$) return;
    try {
      const $grid = ($("#news-events") as unknown as IsotopeGrid);
      $grid.isotope?.({});
      (($(".filters-newsevents") as unknown as { on: (ev: string, fn: (this: HTMLSelectElement) => void) => void }))
        .on("change", function (this: HTMLSelectElement) {
          $grid.isotope?.({ filter: this.value });
        });
    } catch { /* isotope not loaded */ }
  });
  return null;
}
