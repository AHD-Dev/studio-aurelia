import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { PROJECTS_DATA } from '../data/projectsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectSingle() {
  const { slug } = useParams();
  const scrollRef = useScrollReveal();

  // Find current project
  const projectIndex = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  const project = PROJECTS_DATA[projectIndex];

  // If no matching project found, redirect to projects archive
  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  // Calculate Next Project for bottom navigation
  const nextProject =
    PROJECTS_DATA[(projectIndex + 1) % PROJECTS_DATA.length];

  // Fallback gallery images if individual project does not have custom gallery array
  const displayGallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          {
            url: project.heroImage,
            caption: `01 — Primary architectural elevation of ${project.title} demonstrating material tactility.`,
            span: 'md:col-span-8',
            aspect: 'aspect-[16/10]'
          },
          {
            url: project.detailHeroImage || project.heroImage,
            caption: '02 — Structural junction study and custom material detailing.',
            span: 'md:col-span-4 md:mt-16',
            aspect: 'aspect-[3/4]'
          }
        ];

  return (
    <div ref={scrollRef} className="w-full bg-surface">
      {/* 1. Header & Full-Bleed Photograph */}
      <section className="pt-16 md:pt-24 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 reveal-init">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-on-surface-variant">
              <li>
                <Link
                  to="/projects"
                  className="hover:text-on-surface transition-colors duration-200"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-on-surface">{project.title}</li>
            </ol>
          </nav>

          {/* Editorial Display Title */}
          <div className="max-w-4xl">
            <h1 className="font-serif-editorial text-[36px] leading-[42px] md:text-[64px] md:leading-[68px] -tracking-[0.025em] text-on-surface font-normal">
              {project.title} — {project.subtitle}
            </h1>
          </div>
        </div>

        {/* Full-Bleed Architectural Hero Frame */}
        <div className="mt-12 md:mt-16 w-full reveal-init">
          <div className="w-full h-[480px] sm:h-[563px] md:h-[768px] overflow-hidden bg-surface-container">
            <img
              src={project.detailHeroImage || project.heroImage}
              alt={`${project.title} architectural case study hero photograph`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Specifications Bar (1px Bordered 4-Column Grid) */}
      <section className="border-y border-outline-variant bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
            <div className="py-6 sm:pr-6 reveal-init">
              <p className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-on-surface-variant mb-2">
                LOCATION
              </p>
              <p className="font-body text-[16px] text-on-surface">
                {project.location}
              </p>
            </div>
            <div className="py-6 sm:px-6 reveal-init">
              <p className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-on-surface-variant mb-2">
                YEAR
              </p>
              <p className="font-body text-[16px] text-on-surface tabular-nums">
                {project.year}
              </p>
            </div>
            <div className="py-6 sm:px-6 lg:border-t-0 sm:border-t border-outline-variant reveal-init">
              <p className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-on-surface-variant mb-2">
                AREA
              </p>
              <p className="font-body text-[16px] text-on-surface tabular-nums">
                {project.area}
              </p>
            </div>
            <div className="py-6 sm:pl-6 lg:border-t-0 sm:border-t border-outline-variant reveal-init">
              <p className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-on-surface-variant mb-2">
                DISCIPLINE
              </p>
              <p className="font-body text-[16px] text-on-surface">
                {project.discipline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural Narrative & Raw Materials Table */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Architectural Intent */}
            <div className="lg:col-span-7 space-y-6 reveal-init">
              <p className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-primary">
                Architectural Narrative
              </p>
              <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[32px] md:leading-[38px] text-on-surface font-normal">
                {project.narrativeTitle}
              </h2>
              <div className="space-y-5 font-body text-[16px] leading-[26px] text-on-surface-variant pt-2">
                {project.narrativeParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Right Column: Material Palette */}
            <div className="lg:col-span-5 lg:pl-8 reveal-init">
              <div className="bg-surface-container p-8 border border-outline-variant">
                <p className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-on-surface-variant mb-6">
                  Material Palette
                </p>
                <ul className="divide-y divide-outline-variant">
                  {project.materials.map((mat, i) => (
                    <li key={i} className="py-4 flex items-center justify-between">
                      <span className="font-serif-editorial text-[20px] text-on-surface">
                        {mat.name}
                      </span>
                      <span className="font-body text-[10px] font-semibold tracking-tracked uppercase text-on-surface-variant">
                        {mat.grade}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Visual Gallery Grid (Asymmetric Editorial Layout) */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {displayGallery.map((item, index) => (
              <figure
                key={index}
                className={`${item.span || 'md:col-span-6'} space-y-3 reveal-init`}
              >
                <div
                  className={`w-full ${
                    item.aspect || 'aspect-[16/10]'
                  } bg-surface-container overflow-hidden border border-outline-variant`}
                >
                  <img
                    src={item.url}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700"
                  />
                </div>
                <figcaption className="font-body text-[12px] text-on-surface-variant leading-relaxed">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Next / Previous Project Navigation Bar */}
      <section className="border-t border-outline-variant bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <Link
              to="/projects"
              className="font-body text-[12px] font-semibold tracking-tracked uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-200"
            >
              ← All Projects
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="font-serif-editorial text-[20px] md:text-[24px] text-on-surface hover:text-primary transition-colors duration-200"
            >
              Next Project: {nextProject.title} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}