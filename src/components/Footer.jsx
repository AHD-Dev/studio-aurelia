import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO } from '../data/projectsData';

export default function Footer() {
  return (
    <footer className="w-full bg-inverse-surface border-t border-outline-variant text-inverse-on-surface">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16">
        {/* Main Clean 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3b3a37]">
          {/* Col 1: Studio Monograph Statement */}
          <div className="md:col-span-6 space-y-4">
            <Link
              to="/"
              className="font-serif-editorial text-2xl tracking-tight block text-inverse-on-surface font-normal"
            >
              {STUDIO_INFO.name}
            </Link>
            <p className="font-body text-[14px] leading-relaxed text-tertiary-fixed-dim max-w-md">
              {STUDIO_INFO.description}
            </p>
          </div>

          {/* Col 2: Navigation Links (Working Routes Only) */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-body text-[10px] font-semibold tracking-tracked-wide text-inverse-primary uppercase">
              Navigation
            </p>
            <ul className="space-y-2.5 font-body text-[12px] font-semibold tracking-tracked uppercase text-tertiary-fixed-dim">
              <li>
                <Link to="/" className="hover:text-inverse-on-surface transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-inverse-on-surface transition-colors duration-200">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-inverse-on-surface transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-inverse-on-surface transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-inverse-on-surface transition-colors duration-200 text-inverse-primary">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiries */}
          <div className="md:col-span-3 space-y-3 font-body text-[13px] text-tertiary-fixed-dim">
            <p className="text-[10px] font-semibold tracking-tracked-wide text-inverse-primary uppercase">
              Studio Inquiries
            </p>
            <p>
              <a
                href={`mailto:${STUDIO_INFO.contact.email}`}
                className="hover:text-inverse-on-surface transition-colors duration-200"
              >
                {STUDIO_INFO.contact.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${STUDIO_INFO.contact.phone.replace(/\s+/g, '')}`}
                className="hover:text-inverse-on-surface transition-colors duration-200 tabular-nums"
              >
                {STUDIO_INFO.contact.phone}
              </a>
            </p>
            <p className="text-[12px] text-tertiary-fixed-dim/80 pt-1">
              {STUDIO_INFO.contact.hours}
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Global Studios (Zero Button Overlap) */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-tertiary-fixed-dim font-body text-[12px] pr-0 sm:pr-24">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</p>
          <p className="tracking-wide">Zurich · Milan · Kyoto · New York</p>
        </div>
      </div>
    </footer>
  );
}