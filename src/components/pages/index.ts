import type { ComponentType } from "react";
import type { Section } from "@/lib/types";
import HomePage from "./HomePage";
import HerPage from "./HerPage";
import EcosystemPage from "./EcosystemPage";
import ProgramOfferingsPage from "./ProgramOfferingsPage";
import NewsEventsPage from "./NewsEventsPage";
import InsightsPage from "./InsightsPage";
import GalleryPage from "./GalleryPage";
import FaqsPage from "./FaqsPage";
import ContactPage from "./ContactPage";
import ApplyPage from "./ApplyPage";

/** Pages that have their own legacy-faithful layout. Any other page uses the generic section list. */
export const PAGE_LAYOUTS: Record<string, ComponentType<{ sections: Section[] }>> = {
  "home": HomePage,
  "excellerateher": HerPage,
  "ecosystem": EcosystemPage,
  "program-offerings": ProgramOfferingsPage,
  "news-events": NewsEventsPage,
  "insights": InsightsPage,
  "gallery": GalleryPage,
  "faqs": FaqsPage,
  "contact-us": ContactPage,
  "apply-now": ApplyPage,
};
