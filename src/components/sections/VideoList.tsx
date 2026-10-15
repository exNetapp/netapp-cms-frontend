"use client";

import { useEffect, useState } from "react";
import type { Section, VideoItem } from "@/lib/types";
import SafeImage from "../ui/SafeImage";

export default function VideoList({ section }: { section: Section }) {
  const items: VideoItem[] = section.content.items ?? [];
  const [active, setActive] = useState<VideoItem | null>(null);
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active]);
  if (!items.length) return null;

  return (
    <section className="section section--grey">
      <div className="container">
        {section.heading && <h2 className="section-intro">{section.heading}</h2>}
        <div className="grid grid--3">
          {items.map((video) => (
            <button key={video.title} type="button" className="card video-card" onClick={() => setActive(video)} aria-label={`Play video: ${video.title}`}>
              <div className="card-media">
                <SafeImage src={video.thumbnail} alt="" />
                <span className="play"><span>▶</span></span>
              </div>
              <div className="card-body"><h4>{video.title}</h4></div>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
            {active.youtube_id ? (
              <iframe title={active.title} src={`https://www.youtube-nocookie.com/embed/${active.youtube_id}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : (
              active.video_file && <video controls autoPlay src={active.video_file} />
            )}
            <div className="modal-caption">{active.title}</div>
            <button type="button" className="modal-btn modal-close" onClick={() => setActive(null)} aria-label="Close video">×</button>
          </div>
        </div>
      )}
    </section>
  );
}
