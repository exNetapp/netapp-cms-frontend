"use client";

import { useCallback, useEffect, useState } from "react";
import type { GalleryAlbum, Section } from "@/lib/types";
import SafeImage from "../ui/SafeImage";

export default function Gallery({ section }: { section: Section }) {
  const albums: GalleryAlbum[] = (section.content.albums ?? []).filter((a: GalleryAlbum) => a.images.length > 0);
  const intro = (section.data as { intro?: string }).intro;
  const [slug, setSlug] = useState(albums[0]?.slug ?? "");
  const [open, setOpen] = useState<number | null>(null);
  const album = albums.find((a) => a.slug === slug) ?? albums[0];
  const images = album?.images ?? [];

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, step]);

  if (!album) return null;
  const current = open !== null ? images[open] : null;

  return (
    <section className="section">
      <div className="container">
        <div className="section-intro">
          {section.heading && <h2>{section.heading}</h2>}
          {intro && <p>{intro}</p>}
        </div>
        {albums.length > 1 && (
          <div className="filters">
            <label htmlFor={`album-${section.id}`} className="sr-only">Choose a cohort</label>
            <select id={`album-${section.id}`} className="select" value={album.slug} onChange={(e) => { setSlug(e.target.value); setOpen(null); }}>
              {albums.map((a) => <option key={a.slug} value={a.slug}>{a.cohort?.label ?? a.title}</option>)}
            </select>
          </div>
        )}
        <div className="thumbs">
          {images.map((image, i) => (
            <button key={image.image} type="button" className="thumb" onClick={() => setOpen(i)} aria-label={`Open photo: ${image.alt_text}`}>
              <SafeImage src={image.variants["400"] ?? image.image} alt={image.alt_text} />
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={album.title} onClick={() => setOpen(null)}>
          <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
            <SafeImage src={current.variants["1600"] ?? current.image} alt={current.alt_text} loading="eager" />
            <div className="modal-caption">{current.title || current.alt_text}{current.credit && ` · ${current.credit}`}</div>
            <button type="button" className="modal-btn modal-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
            {images.length > 1 && (
              <>
                <button type="button" className="modal-btn modal-prev" onClick={() => step(-1)} aria-label="Previous photo">‹</button>
                <button type="button" className="modal-btn modal-next" onClick={() => step(1)} aria-label="Next photo">›</button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
