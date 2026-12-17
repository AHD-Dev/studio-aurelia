import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? 'font-body text-[12px] font-semibold tracking-tracked text-on-surface border-b border-on-surface pb-1 transition-colors duration-150 whitespace-nowrap'
      : 'font-body text-[12px] font-semibold tracking-tracked text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap';

  const mobileNavLinkClasses = ({ isActive }) =>
    isActive
      ? 'font-body text-[12px] font-semibold tracking-tracked uppercase text-on-surface border-b border-on-surface pb-1 w-fit'
      : 'font-body text-[12px] font-semibold tracking-tracked uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-150';

  return (
    <header className="sticky top-0 w-full z-50 bg-surface border-b border-outline-variant">
      <nav
        aria-label="Primary Navigation"
        className="flex justify-between items-center w-full max-w-7xl mx-auto px-6 md:px-8 py-4"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="font-serif-editorial text-2xl text-on-surface tracking-tight whitespace-nowrap shrink-0"
        >
          STUDIO AURELIA
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>
          <NavLink to="/projects" className={navLinkClasses}>
            Projects
          </NavLink>
          <NavLink to="/services" className={navLinkClasses}>
            Services
          </NavLink>
          <NavLink to="/about" className={navLinkClasses}>
            About
          </NavLink>
        </div>

        {/* Desktop CTA Action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            to="/contact"
            className="font-body text-[12px] font-semibold tracking-tracked uppercase whitespace-nowrap px-5 py-2.5 border border-on-surface text-on-surface hover:bg-on-surface hover:text-surface transition-colors duration-150 active:opacity-80"
          >
            Book Consultation
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-on-surface focus:outline-none cursor-pointer"
        >
          <motion.span
            animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="material-symbols-outlined text-[24px] block will-change-transform"
          >
            {mobileMenuOpen ? 'close' : 'menu'}
          </motion.span>
        </button>
      </nav>

      {/* Fast, GPU-Smooth Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="md:hidden border-t border-outline-variant bg-surface px-6 py-6 will-change-transform"
          >
            <div className="flex flex-col gap-5">
              <NavLink
                to="/"
                end
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClasses}
              >
                Home
              </NavLink>
              <NavLink
                to="/projects"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClasses}
              >
                Projects
              </NavLink>
              <NavLink
                to="/services"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClasses}
              >
                Services
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClasses}
              >
                About
              </NavLink>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-[12px] font-semibold tracking-tracked uppercase px-5 py-3 border border-on-surface text-on-surface text-center mt-2 hover:bg-on-surface hover:text-surface transition-colors duration-150"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}