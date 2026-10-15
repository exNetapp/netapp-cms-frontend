"use client";

import { useLegacyReady } from "../layout/useLegacyReady";

type IsotopeGrid = { isotope: (opts?: object) => void };
type JQ = (selector: string) => IsotopeGrid & {
  on: (event: string, selector: string, handler: (this: HTMLButtonElement) => void) => void;
  val: () => string;
};

/**
 * Wires the Ecosystem startup filter — category buttons + category dropdown + cohort dropdown —
 * to Isotope on `#porfolio-list`.  Matches setup.js lines 44-89 verbatim.
 */
export default function EcosystemIsotopeInit() {
  useLegacyReady(() => {
    const $ = (window as unknown as { jQuery?: JQ }).jQuery;
    if (!$) return;
    try {
      let buttonSelected = "*";
      const $grid = ($("#porfolio-list") as unknown as IsotopeGrid);
      $grid.isotope?.({});

      // Category button group — sets active class + runs filter
      (($(".filter-button-group") as unknown as {
        on: (ev: string, sel: string, fn: (this: HTMLButtonElement) => void) => void;
      })).on("click", "button", function (this: HTMLButtonElement) {
        const filterValue = this.getAttribute("data-filter") ?? "*";
        buttonSelected = filterValue;
        const filterDropdown = String(($(".cohort-filters option:selected") as unknown as { val: () => string }).val() ?? "*");
        $grid.isotope?.({ filter: filterValue + (filterDropdown === "*" ? "" : filterDropdown) });

        // Active class management
        document.querySelectorAll<HTMLButtonElement>(".filter-btn-wrap button").forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
      });

      // Category select (mobile)
      (($(".filters-select") as unknown as {
        on: (ev: string, fn: (this: HTMLSelectElement) => void) => void;
      })).on("change", function (this: HTMLSelectElement) {
        buttonSelected = this.value;
        const filterDropdown = String(($(".cohort-filters option:selected") as unknown as { val: () => string }).val() ?? "*");
        $grid.isotope?.({ filter: buttonSelected + (filterDropdown === "*" ? "" : filterDropdown) });
      });

      // Cohort select
      (($(".cohort-filters") as unknown as {
        on: (ev: string, fn: (this: HTMLSelectElement) => void) => void;
      })).on("change", function (this: HTMLSelectElement) {
        const filterValue = this.value;
        $grid.isotope?.({ filter: buttonSelected + (filterValue === "*" ? "" : filterValue) });
      });
    } catch { /* isotope not loaded */ }
  });
  return null;
}
