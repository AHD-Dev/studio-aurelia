import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import MotionReveal from '../components/MotionReveal';
import { PROJECTS_DATA } from '../data/projectsData';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const counts = {
    all: PROJECTS_DATA.length,
    Residential: PROJECTS_DATA.filter((p) => p.category.toLowerCase() === 'residential').length,
    Commercial: PROJECTS_DATA.filter((p) => p.category.toLowerCase() === 'commercial').length,
    Interior: PROJECTS_DATA.filter((p) => p.category.toLowerCase() === 'interior').length
  };

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter.toLowerCase() === 'all') return true;
    return project.category.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="w-full bg-surface">
      {/* 1. Archive Header */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-16 md:pt-20 pb-12 border-b border-outline-variant">
        <MotionReveal amount={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-body text-[10px] uppercase font-semibold tracking-tracked-wide text-primary mb-4">
              CURATED ARCHIVE
            </p>
            <h1 className="font-serif-editorial text-[36px] leading-[42px] md:text-[64px] md:leading-[68px] -tracking-[0.025em] text-on-surface font-normal">
              Selected Architectural Works
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">
              A monograph of spatial clarity, honest materiality, and enduring
              form—spanning private residences, cultural pavilions, and bespoke interiors.
            </p>
          </div>
        </MotionReveal>
      </section>

      {/* 2. Interactive Filter Bar with Sliding Indicator */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-12">
        <div
          aria-label="Filter Projects by Category"
          className="flex flex-wrap items-center gap-2 md:gap-3 border-b border-outline-variant pb-3"
          role="tablist"
        >
          {[
            { label: `All (${counts.all})`, value: 'all' },
            { label: `Residential (${counts.Residential})`, value: 'residential' },
            { label: `Commercial (${counts.Commercial})`, value: 'commercial' },
            { label: `Interior (${counts.Interior})`, value: 'interior' }
          ].map((tab) => {
            const isActive = activeFilter.toLowerCase() === tab.value.toLowerCase();
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveFilter(tab.value)}
                className={`relative px-4 py-2 font-body text-[12px] font-semibold tracking-tracked uppercase transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-surface' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="projectsFilterPill"
                    className="absolute inset-0 bg-on-surface z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Scroll-Triggered Asymmetric Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16 items-start min-h-[500px]">
          <AnimatePresence mode="sync">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: (index % 2) * 0.15, // Staggered reveal per row
                  ease: [0.16, 1, 0.3, 1]
                }}
                className={`project-card group ${project.gridSpan} block w-full`}
              >
                <Link to={`/projects/${project.slug}`} className="block w-full">
                  <div
                    className={`overflow-hidden bg-surface-container border border-outline-variant ${
                      project.aspectRatio === '3/4' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.heroImage}
                      alt={`${project.title} — ${project.category} in ${project.location}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-5 flex justify-between items-start gap-4">
                    <div>
                      <span className="inline-block font-body text-[10px] font-semibold tracking-tracked-wide text-primary uppercase mb-2">
                        {project.category}
                      </span>
                      <h2 className="font-serif-editorial text-[24px] md:text-[32px] leading-[38px] text-on-surface group-hover:text-primary transition-colors duration-200 font-normal">
                        {project.title}
                      </h2>
                      <p className="font-body text-[14px] text-on-surface-variant mt-1">
                        {project.location}
                      </p>
                    </div>
                    <span className="font-body text-[12px] text-on-surface-variant pt-1 tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Scroll-Triggered Commission CTA */}
      <section className="w-full bg-surface-container border-t border-outline-variant">
        <MotionReveal amount={0.2} className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="font-body text-[10px] font-semibold tracking-tracked-wide text-primary uppercase mb-3">
              COMMISSION &amp; INQUIRIES
            </p>
            <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[48px] md:leading-[54px] -tracking-[0.02em] text-on-surface font-normal">
              Have a visionary project in mind?
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-primary text-on-primary font-body text-[12px] font-semibold tracking-tracked uppercase px-8 py-4 hover:bg-primary-container transition-colors duration-200 shrink-0"
          >
            Book Consultation
          </Link>
        </MotionReveal>
      </section>
    </div>
  );
}