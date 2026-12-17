import React from 'react';
import { Link } from 'react-router-dom';

/**
 * ProjectCard
 * Reusable project showcase card matching Stitch AI's editorial aesthetic.
 * Supports customizable grid span, aspect ratio, and category chips.
 */
export default function ProjectCard({
  project,
  gridSpan = '',
  aspectRatio = 'aspect-[4/3]',
  offsetClass = '',
  framed = true
}) {
  const { slug, title, location, year, category, heroImage } = project;

  return (
    <article
      data-category={category}
      className={`project-card group ${gridSpan} ${offsetClass}`}
    >
      <Link to={`/projects/${slug}`} className="block">
        {/* Media Frame */}
        <div
          className={`${
            framed
              ? 'border border-outline-variant bg-surface-container-low p-2 md:p-3'
              : 'border border-outline-variant bg-surface-container'
          }`}
        >
          <div className={`overflow-hidden ${aspectRatio} w-full bg-surface-container`}>
            <img
              src={heroImage}
              alt={`${title} — ${category} architecture in ${location}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            />
          </div>
        </div>

        {/* Project Meta Footer */}
        <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <span className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-primary block mb-1">
              {category}
            </span>
            <h3 className="font-serif-editorial text-2xl text-on-surface group-hover:text-primary transition-colors duration-200">
              {title}
            </h3>
            <p className="font-body text-[14px] text-on-surface-variant mt-1">
              {location}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-body text-[12px] text-on-surface-variant font-normal tabular-nums">
              {year}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}