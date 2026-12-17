import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Counter from '../components/Counter';
import { PRINCIPALS_DATA, AWARDS_DATA, STUDIO_INFO } from '../data/projectsData';

export default function About() {
  return (
    <div className="w-full bg-surface overflow-hidden">
      {/* 1. Studio Manifesto Hero */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-16 md:pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-12 gap-6 items-end mb-16"
        >
          <div className="col-span-12 lg:col-span-9">
            <p className="font-body text-[10px] font-semibold text-primary uppercase tracking-tracked-wide mb-6">
              THE STUDIO
            </p>
            <h1 className="font-serif-editorial text-[36px] leading-[42px] md:text-[64px] md:leading-[68px] -tracking-[0.025em] text-on-surface font-normal">
              {STUDIO_INFO.manifesto}
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-1 mt-6">
            <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">
              Founded on the conviction that enduring spaces emerge from restraint,
              STUDIO AURELIA crafts bespoke residences, cultural institutions,
              and hospitality environments. We honor natural stone, raw timber,
              and the quiet choreography of daylight to create architecture that
              ages with grace.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full border border-outline-variant bg-surface-container"
        >
          <img
            src="/images/about/about-studio-workspace.jpg"
            alt="A wide architectural studio workspace bathed in natural daylight."
            className="w-full h-[360px] md:h-[540px] object-cover block"
          />
        </motion.div>
      </section>

      {/* 2. Key Metrics Bar */}
      <section className="w-full border-y border-outline-variant bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
            {STUDIO_INFO.metrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="py-10 md:py-12 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <p className="font-serif-editorial text-[44px] md:text-[48px] leading-[54px] text-on-surface mb-2 font-normal">
                  <Counter value={metric.value} duration={1.8} />
                </p>
                <p className="font-body text-[12px] font-semibold text-on-surface-variant uppercase tracking-tracked">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Leadership: Principal Architects */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-body text-[10px] font-semibold text-primary uppercase tracking-tracked-wide mb-3">
            LEADERSHIP
          </p>
          <h2 className="font-serif-editorial text-[30px] md:text-[48px] leading-[54px] text-on-surface font-normal">
            Principal Architects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRINCIPALS_DATA.map((principal, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group border border-outline-variant bg-surface-container-low hover:border-primary transition-colors duration-300"
            >
              <div className="overflow-hidden border-b border-outline-variant bg-surface-container">
                <img
                  src={principal.image}
                  alt={`Editorial portrait of ${principal.name}`}
                  loading="lazy"
                  className="w-full h-[380px] md:h-[420px] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 block"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif-editorial text-[24px] leading-[30px] text-on-surface mb-1 font-normal">
                  {principal.name}
                </h3>
                <p className="font-body text-[10px] font-semibold text-primary uppercase tracking-tracked mb-4">
                  {principal.role}
                </p>
                <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                  {principal.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 4. Honors & Awards Table */}
      <section className="w-full bg-surface-container border-t border-outline-variant py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="font-body text-[10px] font-semibold text-primary uppercase tracking-tracked-wide mb-3">
              HONORS
            </p>
            <h2 className="font-serif-editorial text-[30px] md:text-[48px] leading-[54px] text-on-surface font-normal">
              Awards &amp; Recognition
            </h2>
          </motion.div>

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant">
                  <th scope="col" className="py-4 pr-6 font-body text-[10px] font-semibold text-on-surface-variant uppercase tracking-tracked w-28 sm:w-32">
                    Year
                  </th>
                  <th scope="col" className="py-4 px-6 font-body text-[10px] font-semibold text-on-surface-variant uppercase tracking-tracked">
                    Award Name
                  </th>
                  <th scope="col" className="py-4 pl-6 font-body text-[10px] font-semibold text-on-surface-variant uppercase tracking-tracked text-right">
                    Project Name
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {AWARDS_DATA.map((item, idx) => (
                  <motion.tr
                    key={idx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="hover:bg-surface-container-low transition-colors duration-200"
                  >
                    <td className="py-6 pr-6 font-body text-[14px] text-on-surface-variant tabular-nums">
                      {item.year}
                    </td>
                    <td className="py-6 px-6 font-serif-editorial text-[20px] md:text-[24px] text-on-surface">
                      {item.award}
                    </td>
                    <td className="py-6 pl-6 font-body text-[14px] text-on-surface text-right">
                      {item.project}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 pt-8 border-t border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <p className="font-body text-[14px] text-on-surface-variant">
              Interested in reviewing complete physical monographs or our material archive?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 font-body text-[12px] font-semibold tracking-tracked uppercase text-primary border-b border-primary pb-1 hover:text-on-surface hover:border-on-surface transition-colors duration-200"
            >
              <span>Schedule Studio Visit</span>
              <span className="material-symbols-outlined text-[16px]">north_east</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}