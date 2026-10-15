import type { Section, VideoItem } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

/** "Insights" block of the home page: a slider of video cards (opens in the lightbox) and a View More button. */
export default function HomeInsights({ section }: { section: Section }) {
  const items: VideoItem[] = section.content.items ?? [];
  if (!items.length) return null;
  return (
    <section className="section-space insights">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center mb-5">
            <h2 className="heading2">{section.heading}</h2>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="col-md-12">
          <div className="insights-carousel owl-carousel owl-theme">
            {items.map((video, i) => {
              const href = video.video_file || video.youtube_url;
              return (
                <div className="card bd-0 insights-lightbox" key={`${video.title}-${i}`}>
                  <a href={href} {...(video.video_file ? { type: "video/mp4" } : {})}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {video.thumbnail && <img src={video.thumbnail} className="card-img-top" alt="..." />}
                  </a>
                  <div className="card-body d-flex justify-content-between align-content-end flex-column">
                    <p className="card-text">{video.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="col-md-12">
          <div className="text-center mt-5">
            <SmartLink className="button3" href="/insights" id="button-1">
              <span>View More <i className="fa-solid fa-arrow-right"></i></span>
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
