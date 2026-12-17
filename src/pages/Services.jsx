import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import MotionReveal from '../components/MotionReveal';
import { SERVICES_DATA, PROCESS_STEPS, FAQS_DATA } from '../data/projectsData';

export default function Services() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="w-full bg-surface">
      {/* 1. Header */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-16 md:pt-20 pb-16 border-b border-outline-variant">
        <MotionReveal amount={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <p className="font-body text-[10px] font-semibold tracking-tracked-wide text-primary uppercase mb-5">
              CAPABILITIES
            </p>
            <h1 className="font-serif-editorial text-[30px] leading-[36px] md:text-[64px] md:leading-[68px] -tracking-[0.025em] text-on-surface font-normal">
              Holistic Design From Blueprint to Bespoke Interiors
            </h1>
          </div>
          <div className="lg:col-span-3 lg:pb-2">
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
              Every commission is approached as an integrated architectural
              work—uniting spatial proportion, structural clarity, and tactile
              materiality.
            </p>
          </div>
        </MotionReveal>
      </section>

      {/* 2. Detailed Disciplines (Image and text animate independently on scroll) */}
      <section aria-label="Detailed Services" className="w-full max-w-7xl mx-auto px-6 md:px-8">
        {SERVICES_DATA.map((service, index) => {
          const isEven = index % 2 === 1;

          return (
            <article
              key={service.number}
              className="py-16 lg:py-24 border-b border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
            >
              {/* Media Container with Scroll Reveal */}
              <MotionReveal
                amount={0.2}
                delay={0.1}
                className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-outline-variant bg-surface-container group">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </MotionReveal>

              {/* Text & Deliverables Container with Scroll Reveal */}
              <MotionReveal
                amount={0.2}
                delay={0.2}
                className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <span className="font-body text-[10px] font-semibold tracking-tracked-wide text-primary uppercase block mb-3">
                  {service.number} / DISCIPLINE
                </span>
                <h2 className="font-serif-editorial text-[28px] md:text-[32px] leading-[38px] text-on-surface mb-5 font-normal">
                  {service.number}. {service.discipline}
                </h2>
                <p className="font-body text-[16px] leading-[26px] text-on-surface-variant mb-8">
                  {service.description}
                </p>

                <div className="border-t border-outline-variant pt-6">
                  <p className="font-body text-[10px] font-semibold tracking-tracked-wide text-on-surface uppercase mb-4">
                    Key Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 font-body text-[14px] text-on-surface-variant">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 bg-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            </article>
          );
        })}
      </section>

      {/* 3. 4-Stage Methodology (Scroll-Triggered Grid) */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 lg:py-24 border-b border-outline-variant">
        <MotionReveal amount={0.2} className="mb-14 max-w-2xl">
          <p className="font-body text-[10px] font-semibold tracking-tracked-wide text-primary uppercase mb-4">
            METHODOLOGY
          </p>
          <h2 className="font-serif-editorial text-[30px] leading-[36px] md:text-[32px] md:leading-[38px] text-on-surface font-normal">
            A Disciplined Four-Stage Process
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-outline-variant">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="p-8 border-r border-b border-outline-variant bg-surface"
            >
              <span className="font-body text-[10px] font-semibold tracking-tracked text-primary block mb-6">
                {step.number}
              </span>
              <h3 className="font-serif-editorial text-[22px] md:text-[24px] leading-[30px] text-on-surface mb-4 font-normal">
                {step.number}. {step.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Interactive FAQ Accordion (Scroll-Triggered) */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <MotionReveal amount={0.2} className="lg:col-span-4">
            <p className="font-body text-[10px] font-semibold tracking-tracked-wide text-primary uppercase mb-4">
              INQUIRIES
            </p>
            <h2 className="font-serif-editorial text-[30px] md:text-[32px] leading-[38px] text-on-surface mb-4 font-normal">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant mb-8">
              Clarity on timelines, global commissions, and how we partner with
              private clients and institutions.
            </p>
            <Link
              to="/contact"
              className="inline-block font-body text-[12px] font-semibold tracking-tracked uppercase px-6 py-3 bg-primary text-on-primary hover:bg-primary-container transition-colors duration-200"
            >
              Book Consultation
            </Link>
          </MotionReveal>

          <MotionReveal amount={0.15} delay={0.15} className="lg:col-span-8 border-t border-outline-variant">
            {FAQS_DATA.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div key={index} className="accordion-item border-b border-outline-variant">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                    className="w-full py-6 flex justify-between items-center text-left gap-6 group cursor-pointer focus:outline-none"
                  >
                    <span className="font-serif-editorial text-[20px] md:text-[24px] leading-[30px] text-on-surface group-hover:text-primary transition-colors duration-200">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-body text-[18px] text-on-surface shrink-0 w-6 text-center select-none"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div className={`accordion-content-grid ${isOpen ? 'is-open' : ''}`}>
                    <div className="accordion-content-inner">
                      <p className="font-body text-[14px] leading-[22px] text-on-surface-variant pb-6 pr-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}