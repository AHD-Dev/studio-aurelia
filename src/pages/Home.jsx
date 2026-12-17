import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Counter from '../components/Counter';
import MotionReveal from '../components/MotionReveal';

const FEATURED_WORKS = [
  {
    id: "villa-solitude",
    slug: "villa-serenita",
    title: "Villa Solitude",
    category: "Residential",
    location: "Lake Como, Italy",
    year: "2024",
    aspect: "aspect-[4/3]",
    gridSpan: "md:col-span-7",
    offset: "",
    image: "/images/home/villa-solitude.jpg",
    alt: "A serene lakeside modern residence in Lake Como featuring cantilevered travertine limestone terraces."
  },
  {
    id: "galerie-kronenhalle",
    slug: "monolith-gallery",
    title: "Galerie Kronenhalle",
    category: "Commercial",
    location: "Zurich, Switzerland",
    year: "2024",
    aspect: "aspect-[3/4]",
    gridSpan: "md:col-span-5",
    offset: "md:mt-16",
    image: "/images/home/galerie-kronenhalle.jpg",
    alt: "Understated luxury flagship gallery and boutique interior in Zurich with fluted limestone walls."
  },
  {
    id: "palazzo-brera",
    slug: "palazzo-aureo",
    title: "Palazzo Brera Residence",
    category: "Interior",
    location: "Milan, Italy",
    year: "2023",
    aspect: "aspect-[3/4]",
    gridSpan: "md:col-span-5",
    offset: "",
    image: "/images/home/palazzo-brera.jpg",
    alt: "Bespoke minimalist penthouse living room in Milan featuring limewashed plaster walls."
  },
  {
    id: "casa-engadin",
    slug: "the-limestone-ridge",
    title: "Casa Engadin",
    category: "Residential",
    location: "St. Moritz, Switzerland",
    year: "2023",
    aspect: "aspect-[4/3]",
    gridSpan: "md:col-span-7",
    offset: "md:mt-12",
    image: "/images/home/casa-engadin.jpg",
    alt: "Alpine concrete and larch wood chalet nestled in the Swiss Engadin valley."
  }
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = FEATURED_WORKS.filter((project) => {
    if (activeFilter.toLowerCase() === 'all') return true;
    return project.category.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="w-full bg-surface overflow-x-clip">
      {/* 1. Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end"
        >
          <div className="lg:col-span-7 space-y-6 md:space-y-8 min-w-0">
            <p className="font-body text-[10px] uppercase text-primary tracking-widest font-semibold">
              Architecture &amp; Interior Curation — Zurich / Milan
            </p>
            <h1 className="font-serif-editorial text-[36px] leading-[42px] -tracking-[0.02em] md:text-[64px] md:leading-[68px] md:-tracking-[0.025em] text-on-surface font-normal">
              Timeless Spaces{' '}
              <em className="italic font-normal text-primary">Crafted</em> for
              Modern Living
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pl-8 space-y-8 min-w-0">
            <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">
              We design quiet, enduring residences and cultural spaces rooted in
              material honesty, natural light, and sculptural proportion.
            </p>
            <div>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-container border border-primary-container text-on-primary font-body text-[12px] font-semibold tracking-tracked uppercase whitespace-nowrap hover:bg-primary hover:border-primary transition-colors duration-200 active:opacity-80"
              >
                <span>Explore Works</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-14 md:mt-20 border border-outline-variant p-2 md:p-3 bg-surface-container-low"
        >
          <div className="overflow-hidden aspect-[16/9] md:aspect-[21/10] w-full bg-surface-container">
            <img
              src="/images/home/hero-ibiza.jpg"
              alt="CASA AURELIA, IBIZA — Private Residence"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="pt-3 pb-1 text-center border-t border-outline-variant mt-2">
            <p className="font-body text-[10px] tracking-tracked-wide uppercase text-on-surface-variant font-medium">
              CASA AURELIA, IBIZA — Private Residence
            </p>
          </div>
        </motion.div>
      </section>

      {/* 2. Philosophy & Counter Bar */}
      <section className="w-full border-t border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
          <MotionReveal amount={0.2} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-4 min-w-0">
              <span className="font-body text-[10px] uppercase font-semibold tracking-tracked text-primary">
                Studio Philosophy
              </span>
              <h2 className="font-serif-editorial text-[32px] leading-[38px] -tracking-[0.015em] text-on-surface font-normal">
                Architecture as a quiet dialogue between light, stone, and human
                stillness.
              </h2>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant max-w-xl">
                Founded in 2010, STUDIO AURELIA approaches every commission as a
                singular monograph—balancing structural rigor with tactile warmth.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:border-l lg:border-outline-variant lg:pl-12 min-w-0">
              <div className="space-y-2 pt-4 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
                <p className="font-serif-editorial text-[48px] leading-[54px] -tracking-[0.02em] text-on-surface">
                  <Counter value="15+" duration={1.6} />
                </p>
                <p className="font-body text-[10px] tracking-tracked uppercase font-semibold text-on-surface-variant">
                  Years Experience
                </p>
              </div>
              <div className="space-y-2 pt-4 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
                <p className="font-serif-editorial text-[48px] leading-[54px] -tracking-[0.02em] text-on-surface">
                  <Counter value="120+" duration={2.0} />
                </p>
                <p className="font-body text-[10px] tracking-tracked uppercase font-semibold text-on-surface-variant">
                  Completed Projects
                </p>
              </div>
              <div className="space-y-2 pt-4 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
                <p className="font-serif-editorial text-[48px] leading-[54px] -tracking-[0.02em] text-on-surface">
                  <Counter value="18" duration={1.4} />
                </p>
                <p className="font-body text-[10px] tracking-tracked uppercase font-semibold text-on-surface-variant">
                  Design Awards
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. Selected Works Section with Tabs */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-28" id="projects">
        <MotionReveal amount={0.2} className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-outline-variant">
          <div className="space-y-3">
            <span className="font-body text-[10px] uppercase font-semibold tracking-tracked text-primary">
              Portfolio
            </span>
            <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[48px] md:leading-[54px] -tracking-[0.02em] text-on-surface font-normal">
              Selected Works
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 relative p-1 bg-surface-container border border-outline-variant" role="tablist">
            {[
              { label: 'All', value: 'all' },
              { label: 'Residential', value: 'residential' },
              { label: 'Commercial', value: 'commercial' },
              { label: 'Interior', value: 'interior' }
            ].map((tab) => {
              const isActive = activeFilter.toLowerCase() === tab.value.toLowerCase();
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`relative px-4 py-2 font-body text-[10px] font-semibold tracking-tracked uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-surface' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="homeFilterPill"
                      className="absolute inset-0 bg-on-surface z-0"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Grid Items */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16 pt-12 min-h-[460px]">
          <AnimatePresence mode="sync">
            {filteredProjects.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: (index % 2) * 0.15,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className={`project-card group ${item.gridSpan} ${item.offset} block w-full min-w-0`}
              >
                <Link to={`/projects/${item.slug}`} className="block w-full">
                  <div className="border border-outline-variant bg-surface-container-low p-3">
                    <div className={`overflow-hidden ${item.aspect} w-full bg-surface-container`}>
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    </div>
                  </div>
                  <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-outline-variant pb-4">
                    <div className="min-w-0">
                      <h3 className="font-serif-editorial text-[24px] leading-[30px] -tracking-[0.01em] text-on-surface group-hover:text-primary transition-colors duration-200 font-normal">
                        {item.title}
                      </h3>
                      <p className="font-body text-[12px] text-on-surface-variant mt-1">
                        {item.location}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-body text-[10px] uppercase font-semibold tracking-tracked text-primary block">
                        {item.category}
                      </span>
                      <span className="font-body text-[12px] text-on-surface-variant tabular-nums">
                        {item.year}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <MotionReveal amount={0.3} className="mt-16 text-center border-t border-outline-variant pt-10">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-outline-variant bg-surface-container-low font-body text-[12px] font-semibold tracking-tracked uppercase whitespace-nowrap text-on-surface hover:border-primary hover:text-primary transition-colors duration-200"
          >
            <span>View All Curated Works</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </MotionReveal>
      </section>

      {/* 4. Disciplines Section */}
      <section className="w-full bg-surface-container border-t border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <MotionReveal amount={0.2} className="lg:col-span-4 space-y-4 min-w-0">
              <span className="font-body text-[10px] uppercase font-semibold tracking-tracked text-primary">
                Disciplines
              </span>
              <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[48px] md:leading-[54px] -tracking-[0.02em] text-on-surface font-normal">
                Services
              </h2>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                Comprehensive architectural and interior direction from initial
                feasibility to bespoke furniture curation.
              </p>
              <div className="pt-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 font-body text-[12px] font-semibold tracking-tracked uppercase whitespace-nowrap text-primary border-b border-primary pb-1 hover:text-on-surface hover:border-on-surface transition-colors duration-200"
                >
                  <span>Detailed Capabilities</span>
                  <span className="material-symbols-outlined text-[16px]">north_east</span>
                </Link>
              </div>
            </MotionReveal>

            <div className="lg:col-span-8 divide-y divide-outline-variant border-t border-b border-outline-variant min-w-0">
              {[
                {
                  no: "01.",
                  title: "Architectural Design",
                  desc: "Ground-up residential villas, cultural pavilions, and adaptive heritage restorations."
                },
                {
                  no: "02.",
                  title: "Interior Curation",
                  desc: "Spatial planning, custom millwork, stone selection, and collectible furniture sourcing."
                },
                {
                  no: "03.",
                  title: "Urban Planning",
                  desc: "Masterplanning for boutique hospitality estates and low-density architectural communities."
                },
                {
                  no: "04.",
                  title: "3D Visualization",
                  desc: "Photorealistic lighting studies, material boards, and virtual spatial walkthroughs."
                }
              ].map((service, i) => (
                <MotionReveal
                  key={service.no}
                  amount={0.25}
                  delay={i * 0.08}
                  className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:bg-surface/40 px-2 transition-colors duration-200"
                >
                  <div className="flex items-baseline gap-6 min-w-0">
                    <span className="font-body text-[12px] font-semibold tracking-tracked text-primary tabular-nums shrink-0">
                      {service.no}
                    </span>
                    <h3 className="font-serif-editorial text-[24px] leading-[30px] text-on-surface group-hover:text-primary transition-colors duration-200 font-normal">
                      {service.title}
                    </h3>
                  </div>
                  <p className="font-body text-[14px] leading-[22px] text-on-surface-variant sm:text-right max-w-sm">
                    {service.desc}
                  </p>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Process Methodology */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <MotionReveal amount={0.2} className="space-y-3 pb-12 border-b border-outline-variant">
          <span className="font-body text-[10px] uppercase font-semibold tracking-tracked text-primary">
            Methodology
          </span>
          <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[48px] md:leading-[54px] -tracking-[0.02em] text-on-surface font-normal">
            Our Design Process
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
          {[
            {
              step: "STEP 01",
              title: "Discovery & Brief",
              desc: "Site analysis, solar orientation, and an intimate dialogue to define spatial aspirations."
            },
            {
              step: "STEP 02",
              title: "Concept & Form",
              desc: "Massing studies, proportioning, and architectural sketches that establish spatial clarity."
            },
            {
              step: "STEP 03",
              title: "Materiality",
              desc: "Curating natural stone, timber, and bronze patinas alongside detailed technical drawings."
            },
            {
              step: "STEP 04",
              title: "Execution",
              desc: "On-site architectural supervision, artisan coordination, and final interior styling."
            }
          ].map((process, idx) => (
            <motion.div
              key={process.step}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="border border-outline-variant p-8 bg-surface-container-low space-y-4 hover:border-primary transition-colors duration-300 min-w-0"
            >
              <span className="font-body text-[12px] font-semibold tracking-tracked text-primary block">
                {process.step}
              </span>
              <h3 className="font-serif-editorial text-[24px] leading-[30px] text-on-surface font-normal">
                {process.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                {process.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Commissions CTA */}
      <section className="w-full bg-surface-container-high border-t border-outline-variant">
        <MotionReveal amount={0.25} className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl min-w-0">
            <span className="font-body text-[10px] font-semibold tracking-tracked-wide uppercase text-primary">
              Private Commissions
            </span>
            <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[48px] md:leading-[54px] -tracking-[0.02em] text-on-surface font-normal">
              Begin a conversation about your space.
            </h2>
          </div>
          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary border border-primary text-on-primary font-body text-[12px] font-semibold tracking-tracked uppercase whitespace-nowrap hover:bg-primary-container hover:border-primary-container transition-colors duration-200 active:opacity-80"
            >
              <span>Book Consultation</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}