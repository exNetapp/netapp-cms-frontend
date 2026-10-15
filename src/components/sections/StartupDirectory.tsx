"use client";

import { useMemo, useState } from "react";
import type { Cohort, Section, Startup } from "@/lib/types";
import SafeImage from "../ui/SafeImage";

export default function StartupDirectory({ section }: { section: Section }) {
  const items: Startup[] = section.content.items ?? [];
  const cohorts: Cohort[] = section.content.filters?.cohorts ?? [];
  const categories: string[] = section.content.filters?.categories ?? [];
  const showFilters = (section.data as { show_filters?: boolean }).show_filters !== false && items.length > 1;
  const intro = (section.data as { intro?: string }).intro;

  const [cohort, setCohort] = useState<number | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [herOnly, setHerOnly] = useState(false);

  const visible = useMemo(
    () =>
      items.filter(
        (s) =>
          (cohort === null || s.cohort?.number === cohort) &&
          (category === null || s.category === category) &&
          (!herOnly || s.is_excellerate_her),
      ),
    [items, cohort, category, herOnly],
  );
  if (!items.length) return null;

  return (
    <section className="section section--grey">
      <div className="container">
        <div className="section-intro">
          {section.heading && <h2>{section.heading}</h2>}
          {intro && <p>{intro}</p>}
        </div>

        {showFilters && (
          <div className="filters" role="group" aria-label="Filter startups">
            <select className="select" aria-label="Cohort" value={cohort ?? ""} onChange={(e) => setCohort(e.target.value ? Number(e.target.value) : null)}>
              <option value="">All cohorts</option>
              {cohorts.map((c) => <option key={c.number} value={c.number}>{c.label}</option>)}
            </select>
            <button type="button" className="chip" aria-pressed={category === null} onClick={() => setCategory(null)}>All</button>
            {categories.map((name) => (
              <button key={name} type="button" className="chip" aria-pressed={category === name} onClick={() => setCategory(category === name ? null : name)}>
                {name}
              </button>
            ))}
            <button type="button" className="chip" aria-pressed={herOnly} onClick={() => setHerOnly(!herOnly)}>ExcellerateHER</button>
          </div>
        )}

        <p className="sr-only" aria-live="polite">{visible.length} startups shown</p>
        {visible.length === 0 ? (
          <p className="empty">No startups match these filters.</p>
        ) : (
          <div className="grid grid--4">
            {visible.map((startup) => (
              <article key={startup.slug} className="logo-card" tabIndex={0}>
                <SafeImage src={startup.logo} alt={startup.name} fallback={startup.name} />
                <div className="overlay">
                  <span>
                    {startup.is_excellerate_her && <span className="badge badge--her">ExcellerateHER</span>}{" "}
                    {startup.cohort && <span className="badge">{startup.cohort.label}</span>}
                  </span>
                  <strong>{startup.name}</strong>
                  <span>{startup.short_description}</span>
                  {startup.website_url && (
                    <a href={startup.website_url} target="_blank" rel="noopener noreferrer">Visit website</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
