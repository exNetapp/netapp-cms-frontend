"use client";

import { useState } from "react";
import type { NewsItem, Section } from "@/lib/types";
import SafeImage from "../ui/SafeImage";
import SmartLink from "../ui/SmartLink";

export default function NewsList({ section }: { section: Section }) {
  const items: NewsItem[] = section.content.items ?? [];
  const years: number[] = section.content.years ?? [];
  const [year, setYear] = useState<number | null>(null);
  if (!items.length) return null;

  const shown = year === null ? items : items.filter((n) => n.year === year);
  const groups = new Map<string, NewsItem[]>();
  for (const item of shown) {
    const key = item.year ? String(item.year) : "Other";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  const showYears = years.length > 1;

  return (
    <section className="section">
      <div className="container">
        {section.heading && <h2 className="section-intro">{section.heading}</h2>}
        {showYears && (
          <div className="filters" role="group" aria-label="Filter by year">
            <button type="button" className="chip" aria-pressed={year === null} onClick={() => setYear(null)}>All years</button>
            {years.map((y) => (
              <button key={y} type="button" className="chip" aria-pressed={year === y} onClick={() => setYear(y)}>{y}</button>
            ))}
          </div>
        )}
        {[...groups.entries()].map(([label, group]) => (
          <div key={label}>
            {showYears && year === null && <h3 className="year-heading">{label}</h3>}
            <div className="grid grid--3" style={{ marginTop: "1.5rem" }}>
              {group.map((news) => (
                <SmartLink key={news.slug} href={`/news-events/${news.slug}`} className="card">
                  <div className="card-media"><SafeImage src={news.cover_image} alt={news.cover_image_alt || news.title} /></div>
                  <div className="card-body">
                    <span className="badge">{news.kind}</span>
                    <h4>{news.title}</h4>
                    {news.summary && <p>{news.summary}</p>}
                  </div>
                </SmartLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
