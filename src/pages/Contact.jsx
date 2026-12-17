import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_INFO } from '../data/projectsData';
import Counter from '../components/Counter'; // Counter component path


const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: custom * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    projectType: '',
    budget: '',
    projectBrief: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.projectType) {
      errs.projectType = 'Please select a project discipline.';
    }
    if (!formData.projectBrief.trim() || formData.projectBrief.trim().length < 10) {
      errs.projectBrief = 'Please provide a brief overview (min. 10 characters).';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      projectType: '',
      budget: '',
      projectBrief: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="w-full bg-surface overflow-x-clip">
      {/* 1. 2-Column Editorial Consultation Layout */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Studio Contact & Physical Addresses */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeInUp}
            custom={0}
            className="lg:col-span-5 space-y-10"
          >
            <div className="space-y-4">
              <p className="font-body text-[10px] font-semibold uppercase tracking-tracked-wide text-primary">
                INQUIRIES
              </p>
              <h1 className="font-serif-editorial text-[36px] leading-[42px] md:text-[64px] md:leading-[68px] -tracking-[0.025em] text-on-surface font-normal">
                Begin a Conversation
              </h1>
              <p className="font-body text-[16px] leading-[26px] text-on-surface-variant max-w-md pt-2">
                We collaborate with private clients, cultural institutions, and
                hospitality developers on bespoke architectural and interior
                commissions worldwide.
              </p>
            </div>

            {/* Studio Key Metrics (Counter Component Integration) */}
            <div className="grid grid-cols-3 gap-4 border-t border-outline-variant pt-8">
              <div>
                <p className="font-serif-editorial text-[28px] md:text-[34px] text-on-surface">
                  <Counter value="2" duration={1.2} />
                </p>
                <p className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant mt-1">
                  Studios
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-[28px] md:text-[34px] text-on-surface">
                  <Counter value="48h" duration={1.4} />
                </p>
                <p className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant mt-1">
                  Response
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-[28px] md:text-[34px] text-on-surface">
                  <Counter value="18+" duration={1.6} />
                </p>
                <p className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant mt-1">
                  Countries
                </p>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="border-t border-outline-variant pt-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <span className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant">
                  Email
                </span>
                <a
                  href={`mailto:${STUDIO_INFO.contact.email}`}
                  className="font-body text-[14px] text-on-surface hover:text-primary transition-colors duration-200"
                >
                  {STUDIO_INFO.contact.email}
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 border-t border-outline-variant pt-6">
                <span className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant">
                  Telephone
                </span>
                <a
                  href={`tel:${STUDIO_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="font-body text-[14px] text-on-surface hover:text-primary transition-colors duration-200"
                >
                  {STUDIO_INFO.contact.phone}
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 border-t border-outline-variant pt-6">
                <span className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant">
                  Studio Hours
                </span>
                <span className="font-body text-[14px] text-on-surface">
                  {STUDIO_INFO.contact.hours}
                </span>
              </div>
            </div>

            {/* Studio Addresses */}
            <div className="border-t border-outline-variant pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <h2 className="font-serif-editorial text-[24px] text-on-surface font-normal">
                  Milan
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
                  {STUDIO_INFO.contact.milan.address}
                  <br />
                  {STUDIO_INFO.contact.milan.postal}
                  <br />
                  {STUDIO_INFO.contact.milan.country}
                </p>
              </div>
              <div className="space-y-2 sm:border-l sm:border-outline-variant sm:pl-8">
                <h2 className="font-serif-editorial text-[24px] text-on-surface font-normal">
                  Zurich
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
                  {STUDIO_INFO.contact.zurich.address}
                  <br />
                  {STUDIO_INFO.contact.zurich.postal}
                  <br />
                  {STUDIO_INFO.contact.zurich.country}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Consultation Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeInUp}
            custom={2}
            className="lg:col-span-7 lg:pl-8"
          >
            <div className="bg-surface-container-low border border-outline-variant p-8 md:p-12">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="consultation-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                    noValidate
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Full Name */}
                      <div className="space-y-2">
                        <label
                          htmlFor="fullName"
                          className="block font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant"
                        >
                          Full Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Elena Vance"
                          required
                          className={`w-full bg-transparent border-0 border-b px-0 py-3 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 transition-colors duration-200 ${
                            errors.fullName
                              ? 'border-error focus:border-error'
                              : 'border-outline-variant focus:border-on-surface'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="font-body text-[12px] text-error mt-1">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="block font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant"
                        >
                          Email Address <span className="text-primary">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="elena@example.com"
                          required
                          className={`w-full bg-transparent border-0 border-b px-0 py-3 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 transition-colors duration-200 ${
                            errors.email
                              ? 'border-error focus:border-error'
                              : 'border-outline-variant focus:border-on-surface'
                          }`}
                        />
                        {errors.email && (
                          <p className="font-body text-[12px] text-error mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Project Type */}
                      <div className="space-y-2">
                        <label
                          htmlFor="projectType"
                          className="block font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant"
                        >
                          Project Type <span className="text-primary">*</span>
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          required
                          className={`w-full bg-transparent border-0 border-b px-0 py-3 font-body text-[14px] text-on-surface focus:outline-none focus:ring-0 transition-colors duration-200 ${
                            errors.projectType
                              ? 'border-error focus:border-error'
                              : 'border-outline-variant focus:border-on-surface'
                          }`}
                        >
                          <option value="" disabled className="bg-surface text-on-surface">
                            Select discipline
                          </option>
                          <option value="Residential" className="bg-surface text-on-surface">
                            Residential
                          </option>
                          <option value="Commercial" className="bg-surface text-on-surface">
                            Commercial
                          </option>
                          <option value="Interior Design" className="bg-surface text-on-surface">
                            Interior Design
                          </option>
                          <option value="Other" className="bg-surface text-on-surface">
                            Other
                          </option>
                        </select>
                        {errors.projectType && (
                          <p className="font-body text-[12px] text-error mt-1">
                            {errors.projectType}
                          </p>
                        )}
                      </div>

                      {/* Estimated Budget */}
                      <div className="space-y-2">
                        <label
                          htmlFor="budget"
                          className="block font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant"
                        >
                          Estimated Budget
                        </label>
                        <input
                          type="text"
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          placeholder="e.g. CHF 500,000 – 1.2M"
                          className="w-full bg-transparent border-0 border-b border-outline-variant px-0 py-3 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-on-surface focus:ring-0 transition-colors duration-200"
                        />
                      </div>
                    </div>

                    {/* Project Brief */}
                    <div className="space-y-2">
                      <label
                        htmlFor="projectBrief"
                        className="block font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface-variant"
                      >
                        Project Brief <span className="text-primary">*</span>
                      </label>
                      <textarea
                        id="projectBrief"
                        name="projectBrief"
                        rows="4"
                        value={formData.projectBrief}
                        onChange={handleChange}
                        placeholder="Share your site location, timeline, and spatial aspirations..."
                        required
                        className={`w-full bg-transparent border-0 border-b px-0 py-3 font-body text-[14px] text-on-surface placeholder:text-outline resize-none focus:outline-none focus:ring-0 transition-colors duration-200 ${
                          errors.projectBrief
                            ? 'border-error focus:border-error'
                            : 'border-outline-variant focus:border-on-surface'
                        }`}
                      />
                      {errors.projectBrief && (
                        <p className="font-body text-[12px] text-error mt-1">
                          {errors.projectBrief}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="bg-primary text-on-primary font-body text-[12px] font-semibold tracking-tracked uppercase px-8 py-4 hover:bg-primary-container transition-colors duration-200 cursor-pointer"
                      >
                        Request Consultation
                      </motion.button>
                      <span className="font-body text-[12px] text-on-surface-variant">
                        Response within 2 business days.
                      </span>
                    </div>
                  </motion.form>
                ) : (
                  /* Confirmation State */
                  <motion.div
                    key="confirmation-state"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 border border-primary text-primary">
                      <span className="material-symbols-outlined text-[24px]">
                        check
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-serif-editorial text-[28px] md:text-[32px] text-on-surface font-normal">
                        Consultation Requested
                      </h2>
                      <p className="font-body text-[16px] text-on-surface-variant max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out to STUDIO AURELIA. A senior
                        partner from our Milan or Zurich office will respond within
                        two business days.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="font-body text-[12px] font-semibold tracking-tracked uppercase text-on-surface border-b border-on-surface pb-1 hover:text-primary hover:border-primary transition-colors duration-200 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Minimalist Architectural Cartography Map Frame */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-8 pb-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeInUp}
          custom={1}
          className="border border-outline-variant bg-surface-container relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Map Visual Frame */}
            <div className="lg:col-span-8 relative h-80 md:h-96 bg-surface-container-high overflow-hidden">
              <motion.img
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                src="/images/contact/contact-map-cartography.jpg"
                alt="A minimalist cartography map of Northern Italy and Switzerland rendered in warm limestone and soft alabaster hairlines."
                className="w-full h-full object-cover grayscale opacity-75"
              />
              {/* Architectural Pin Coordinates */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute top-1/4 left-1/3 bg-surface border border-on-surface px-3 py-1.5 flex items-center gap-2 shadow-sm"
              >
                <span className="w-2 h-2 bg-primary animate-pulse" />
                <span className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface">
                  Zurich — {STUDIO_INFO.contact.zurich.coordinates}
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="absolute bottom-1/3 right-1/3 bg-surface border border-on-surface px-3 py-1.5 flex items-center gap-2 shadow-sm"
              >
                <span className="w-2 h-2 bg-primary animate-pulse" />
                <span className="font-body text-[10px] font-semibold uppercase tracking-tracked text-on-surface">
                  Milan — {STUDIO_INFO.contact.milan.coordinates}
                </span>
              </motion.div>
            </div>

            {/* Editorial Location Index Side Box */}
            <div className="lg:col-span-4 p-8 md:p-10 flex flex-col justify-between bg-surface-container border-t lg:border-t-0 lg:border-l border-outline-variant">
              <div className="space-y-4">
                <p className="font-body text-[10px] font-semibold uppercase tracking-tracked-wide text-primary">
                  EUROPEAN STUDIOS
                </p>
                <h2 className="font-serif-editorial text-[28px] md:text-[32px] text-on-surface font-normal">
                  Milan &amp; Zurich
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
                  Private studio visits are arranged by appointment. Our
                  material library and architectural archive are open to clients
                  during scheduled consultations.
                </p>
              </div>
              <div className="pt-8 border-t border-outline-variant mt-8 flex items-center justify-between">
                <span className="font-body text-[10px] font-semibold tracking-tracked uppercase text-on-surface-variant">
                  CET / UTC+1
                </span>
                <span className="material-symbols-outlined text-on-surface text-[20px]">
                  north_east
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}