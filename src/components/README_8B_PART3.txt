╔══════════════════════════════════════════════════════════════════╗
║      NetApp Excellerator CMS — Step 8B Part 3 Checkpoint        ║
║   News & Events · Insights · Gallery · Article · Registration   ║
╚══════════════════════════════════════════════════════════════════╝

WHAT'S IN THIS ZIP
──────────────────
All paths relative to your project root: D:\Netapp\netapp-cms\frontend\

  src/components/pages/NewsEventsPage.tsx         ← REWRITTEN
  src/components/pages/InsightsPage.tsx            ← REWRITTEN
  src/components/pages/GalleryPage.tsx             ← REWRITTEN
  src/components/pages/LightboxInit.tsx            ← NEW (Fancybox init)
  src/components/pages/IsotopeFilterInit.tsx       ← NEW (Isotope filter init)

  src/app/news-events/[slug]/page.tsx              ← REWRITTEN (article detail)
  src/app/events/[slug]/register/page.tsx          ← REWRITTEN (registration page)

No other files changed. index.ts already maps all slugs correctly.
BANNER_CLASS already has news-events, insights, gallery entries in legacy.ts.

HOW TO APPLY
────────────
1. Copy the 5 files in src/components/pages/ into:
       D:\Netapp\netapp-cms\frontend\src\components\pages\

2. Copy the 2 app route files:
       src/app/news-events/[slug]/page.tsx  →  same path in your project
       src/app/events/[slug]/register/page.tsx  →  same path in your project

3. From the frontend directory run:
       npm run build
   Must show "Compiled successfully" + "Finished TypeScript" — no errors.

4. Test locally (npm run dev):
     http://localhost:3000/news-events
         → Year dropdown filter, grouped cards by year (2026, 2025, ...)
     http://localhost:3000/insights
         → 3-column video cards, click card → Fancybox video lightbox
     http://localhost:3000/gallery
         → Cohort dropdown filter, grouped photo grids, click photo → lightbox
     http://localhost:3000/news-events/[any-slug]
         → Article with heading2, cover image, body HTML, related articles
     http://localhost:3000/events/[slug]/register
         → Banner + grey-bg4 wrapper + applyNow form (same as Apply Now page)

WHAT EACH FILE DOES
───────────────────
LightboxInit.tsx  (NEW)
  - Client component using useLegacyReady
  - Calls $(".insights-lightbox a").fancybox() or $(".gallery-lightbox a").fancybox()
    after legacy scripts load, matching original setup.js lines 421-422
  - Takes a `selector` prop so both Insights and Gallery reuse it

IsotopeFilterInit.tsx  (NEW)
  - Client component using useLegacyReady
  - Wires .filters-newsevents <select> to Isotope on #news-events
    matching original setup.js lines 101-122
  - Used by both NewsEventsPage and GalleryPage

NewsEventsPage.tsx
  - Year filter dropdown → .y2026, .y2025 etc. CSS classes on group rows
  - Groups items by year, descending, each as heading2 + row of 3-col cards
  - Cards: newsevents-images + news-overlay-text (hover overlay with title)
  - Isotope filter wired by IsotopeFilterInit

InsightsPage.tsx
  - "insights section-space" section class (exact legacy match)
  - Cards: "card bd-0 insights-lightbox" — one card per video item
  - Links to video_file (mp4) or YouTube, with type="video/mp4" for Fancybox
  - Fancybox activated by LightboxInit

GalleryPage.tsx
  - Cohort dropdown filter → Cohort-14, Cohort-13 etc. CSS classes
  - Groups albums by cohort number descending; uses Cohort.number field
  - Photos: newsevents-images gallery-lightbox — click opens full image in Fancybox
  - Both LightboxInit (.gallery-lightbox a) + IsotopeFilterInit rendered

news-events/[slug]/page.tsx  (REWRITTEN)
  - Legacy layout: section-space container > col-lg-12 > heading2 + single-hero-img
  - Body rendered from news.body (CMS-sanitised HTML) inside .dateail-wrap
  - External URL shown as a button below body
  - Related articles section: grey-bg4 + same newsevents-images card pattern

events/[slug]/register/page.tsx  (REWRITTEN)
  - banner-wraper-apply-now banner (matches demo-day-2025-registration.html)
  - grey-bg4 section-space pt-0 wrapper (same as Apply Now page)
  - Event title as heading3, date/location, back link to the news article
  - applyNow section class around FormRunner — identical wrapper to ApplyPage

CHECKPOINT 8B-3
───────────────
□ Files copied
□ npm run build → Compiled successfully + TypeScript clean
□ News & Events: year dropdown works, cards grouped by year
□ Insights: video cards render, Fancybox opens on click
□ Gallery: cohort dropdown works, photos grouped by cohort
□ Article detail: heading, cover image, body renders, related cards show
□ Registration: banner + grey form wrapper, form fields render

NEXT: Step 8B Part 4
────────────────────
  - ExcellerateHER page (HerPage.tsx)
  - Ecosystem page (EcosystemPage.tsx — startup grid with filters,
    mentors grid, team grid)
  - Final build check + packaging of complete 8B set
