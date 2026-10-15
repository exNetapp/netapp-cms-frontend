import type { Section, VideoItem } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import LightboxInit from "./LightboxInit";

/** Insights page — legacy-identical card grid with Fancybox lightbox (video + image). */
export default function InsightsPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const videoSection = sections.find((s) => s.type === "video_list");

  const items: VideoItem[] = videoSection?.content.items ?? [];

  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="insights" />}

      <section className="insights section-space">
        <div className="container">
          <div className="row">
            {items.map((video) => {
              // Legacy uses direct file URL for fancybox; YouTube embed as fallback
              const href = video.video_file
                ? video.video_file
                : video.youtube_id
                  ? `https://www.youtube.com/watch?v=${video.youtube_id}`
                  : video.youtube_url ?? "#";
              const thumb = video.thumbnail ?? "/assets/images/insights-placeholder.jpg";
              return (
                <div key={video.title} className="col-lg-4 col-md-4 col-sm-6 col-12 mb-4">
                  <div className="card bd-0 insights-lightbox">
                    <a href={href} type={video.video_file ? "video/mp4" : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={thumb} className="card-img-top" alt={video.title} />
                    </a>
                    <div className="card-body d-flex justify-content-between align-content-end flex-column">
                      <p className="card-text">{video.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activates jQuery Fancybox on .insights-lightbox a after legacy scripts load */}
      <LightboxInit selector=".insights-lightbox a" />
    </>
  );
}
