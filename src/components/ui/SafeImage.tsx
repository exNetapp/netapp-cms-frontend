"use client";

import { useState } from "react";

interface Props {
  src: string | null | undefined;
  alt: string;
  className?: string;
  /** Text shown when the image is missing or fails to load. Empty = show nothing. */
  fallback?: string;
  srcSet?: string;
  sizes?: string;
  loading?: "lazy" | "eager";
}

/** An image that never shows a broken-image icon: missing files show the fallback text instead. */
export default function SafeImage({ src, alt, className, fallback = "", srcSet, sizes, loading = "lazy" }: Props) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return fallback ? (
      <span className="logo-fallback" role="img" aria-label={alt}>{fallback}</span>
    ) : null;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} srcSet={srcSet} sizes={sizes} loading={loading} onError={() => setFailed(true)} />;
}
