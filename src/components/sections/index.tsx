import type { Section } from "@/lib/types";
import ApplicationForm from "./ApplicationForm";
import CardGrid from "./CardGrid";
import Cta from "./Cta";
import Faq from "./Faq";
import Gallery from "./Gallery";
import Hero from "./Hero";
import NewsList from "./NewsList";
import Offerings from "./Offerings";
import PortfolioMap from "./PortfolioMap";
import RichText, { HalfCard, isHalfCard } from "./RichText";
import StartupGrid from "./StartupGrid";
import Stats from "./Stats";
import TeamGrid from "./TeamGrid";
import TestimonialSlider from "./TestimonialSlider";
import VideoList from "./VideoList";

/** One component per section type. Add a type in the CMS, add its component here. */
export default function SectionRenderer({ section, index, isHome, pageSlug }: { section: Section; index: number; isHome: boolean; pageSlug: string }) {
  switch (section.type) {
    case "hero": return <Hero section={section} isHome={isHome} pageSlug={pageSlug} />;
    case "rich_text": return <RichText section={section} index={index} pageSlug={pageSlug} />;
    case "card_grid": return <CardGrid section={section} />;
    case "stats": return <Stats section={section} />;
    case "cta": return <Cta section={section} />;
    case "faq": return <Faq section={section} />;
    case "team_grid": return <TeamGrid section={section} />;
    case "startup_grid": return <StartupGrid section={section} />;
    case "testimonials": return <TestimonialSlider section={section} />;
    case "news_list": return <NewsList section={section} />;
    case "gallery": return <Gallery section={section} />;
    case "portfolio_map": return <PortfolioMap section={section} />;
    case "video_list": return <VideoList section={section} />;
    case "offerings": return <Offerings section={section} />;
    case "application_form": return <ApplicationForm section={section} />;
    default: return null; // unknown types are skipped, never crash the page
  }
}

/** Draws a page's sections in order. Two neighbouring half-width cards share one row, as on the original site. */
export function SectionList({ sections, pageSlug }: { sections: Section[]; pageSlug: string }) {
  const isHome = pageSlug === "home";
  const out: React.ReactNode[] = [];
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (isHalfCard(section)) {
      const group = [section];
      while (i + 1 < sections.length && isHalfCard(sections[i + 1])) group.push(sections[++i]);
      out.push(
        <section className="top" key={`half-${section.id}`}>
          <div className="container">
            <div className="row">{group.map((g) => <HalfCard key={g.id} section={g} />)}</div>
          </div>
        </section>,
      );
      continue;
    }
    out.push(<SectionRenderer key={section.id} section={section} index={i} isHome={isHome} pageSlug={pageSlug} />);
  }
  return <>{out}</>;
}
