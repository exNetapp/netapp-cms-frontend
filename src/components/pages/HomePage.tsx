import type { Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import HomeHer from "@/components/home/HomeHer";
import HomeNews from "@/components/home/HomeNews";
import HomeImpact from "@/components/home/HomeImpact";
import HomeInsights from "@/components/home/HomeInsights";
import HomeIntro from "@/components/home/HomeIntro";

/**
 * Home page, laid out exactly like the original. Sections come from the CMS in this order:
 * hero, intro text, ecosystem text, stats, HER text, HER logos, map, testimonials, news, insights, call to action.
 */
export default function HomePage({ sections }: { sections: Section[] }) {
  const stats = sections.find((s) => s.type === "stats");
  const texts = sections.filter((s) => s.type === "rich_text");
  const grid = sections.find((s) => s.type === "startup_grid");
  const intro = texts[0];
  const ecosystem = texts.find((s) => /ecosystem/i.test(s.heading));
  const her = texts.find((s) => /women|HER/i.test(s.heading) && s !== ecosystem);
  const used = new Set<Section>([intro, ecosystem, her, stats, grid].filter(Boolean) as Section[]);

  const out: React.ReactNode[] = [];
  sections.forEach((section, index) => {
    if (section === intro) out.push(<HomeIntro key={section.id} section={section} />);
    else if (section === stats && stats) out.push(<HomeImpact key={section.id} stats={stats} ecosystem={ecosystem} />);
    else if (section === her && her) out.push(<HomeHer key={section.id} text={her} grid={grid} />);
    else if (section.type === "news_list") out.push(<HomeNews key={section.id} section={section} />);
    else if (section.type === "video_list") out.push(<HomeInsights key={section.id} section={section} />);
    else if (section.type === "portfolio_map")
      out.push(<SectionRenderer key={section.id} index={index} isHome pageSlug="home"
        section={{ ...section, data: { button_label: "Explore Portfolio", button_url: "/ecosystem", ...section.data } }} />);
    else if (!used.has(section)) out.push(<SectionRenderer key={section.id} section={section} index={index} isHome pageSlug="home" />);
  });
  return <>{out}</>;
}
