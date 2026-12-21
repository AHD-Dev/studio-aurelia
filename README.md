# STUDIO AURELIA — Luxury Architecture & Curated Interiors React Template

[![License: MIT](https://img.shields.io/badge/License-MIT-79542E.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18+-1A1C1B.svg?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5+-1A1C1B.svg?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-1A1C1B.svg?logo=tailwindcss)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Online-79542E.svg)](https://studio-aurelia-demo.netlify.app)

**STUDIO AURELIA** is an ultra-premium, editorial-grade **React + Vite + Tailwind CSS** template crafted specifically for architectural studios, interior designers, urban planners, and luxury real estate monographs.

Built with **Motion v12**, it delivers 60fps buttery-smooth scroll reveals, shared-layout category filters, interactive animated stat counters, and a bespoke architectural custom cursor.

---

## 🌐 Live Demo

👉 **[View Live Preview]([https://studio-aurelia-demo.netlify.app](https://demo-studio-aurelia.vercel.app/))**

---

## 📸 Preview

| Editorial Home Page | Curated Portfolio Archive |
| :---: | :---: |
| ![Home Preview](public/images/Demo/Demo%201.jpeg) | ![Projects Preview](public/images/Demo/Demo%202.jpeg) |

---

## 🏛 Key Features

- **Modern Tech Stack:** React 18+, Vite 5, Tailwind CSS 3.4+, React Router DOM v6+, and Motion v12 (`motion/react`).
- **60-30-10 Monograph Design System:**
  - **60%** Warm Alabaster (`#FAF9F7`) primary canvas
  - **30%** Deep Charcoal (`#1A1C1B`) ink & Warm Limestone (`#EFEEEC`) surfaces
  - **10%** Brushed Bronze (`#79542E`) architectural accents
  - Strict `0px` sharp corners with `1px` hairline structural dividers (`#D4C4B7`).
- **6 Complete Pages:** Home, Portfolio Archive, Dynamic Project Case Study (`/projects/:slug`), Services & FAQ, About Studio, and Contact & Consultation Booking.
- **Scroll-Triggered Reveals:** Smooth viewport-aware animations (`whileInView` & `IntersectionObserver`).
- **Interactive Category Filters:** Zero-glitch animated filtering across *All*, *Residential*, *Commercial*, and *Interior* works.
- **Animated Number Counters:** Automatic count-up metrics (`15+`, `120+`, `18`, `4`) when scrolled into view.
- **Bespoke Custom Cursor:** Fluid dual-circle architectural cursor for pointer devices.
- **Top Hairline Scroll Progress Bar & Floating Back-to-Top Button.**
- **Validated Consultation Form:** Real-time field validation and interactive confirmation states.
- **Accessibility & SEO Ready:** Honors OS-level `prefers-reduced-motion` settings and uses semantic HTML5.

---

## 📁 Project Structure

```text
studio-aurelia/
├── public/
│   ├── _redirects                 # SPA routing rule for Netlify/static hosts
│   ├── favicon.svg
│   └── images/
│       ├── Demo/
│       │   ├── Demo 1.jpeg
│       │   └── Demo 2.jpeg
│       ├── about/
│       │   ├── about-studio-workspace.jpg
│       │   ├── team-architectural-models.jpg
│       │   ├── team-interior-atelier.jpg
│       │   └── team-material-research.jpg
│       ├── contact/
│       │   └── contact-map-cartography.jpg
│       ├── home/
│       │   ├── casa-engadin.jpg
│       │   ├── galerie-kronenhalle.jpg
│       │   ├── hero-ibiza.jpg
│       │   ├── palazzo-brera.jpg
│       │   └── villa-solitude.jpg
│       ├── projects/
│       │   ├── case-study-gallery-1.jpg
│       │   ├── case-study-gallery-2.jpg
│       │   ├── case-study-gallery-3.jpg
│       │   ├── project-atelier-vespera.jpg
│       │   ├── project-casa-solis.jpg
│       │   ├── project-kyoto-pavilion.jpg
│       │   ├── project-limestone-ridge.jpg
│       │   ├── project-monolith-gallery.jpg
│       │   ├── project-nordhavn-sanctuary.jpg
│       │   ├── project-palazzo-aureo.jpg
│       │   └── project-villa-serenita.jpg
│       └── services/
│           ├── service-3d-visualization.jpg
│           ├── service-architectural-design.jpg
│           ├── service-interior-curation.jpg
│           └── service-urban-planning.jpg
├── src/
│   ├── assets/
│   │   └── css/
│   │       └── custom.css         # Custom keyframes & reveal utilities
│   ├── components/
│   │   ├── Counter.jsx            # Animated count-up component
│   │   ├── CustomCursor.jsx       # Architectural dual-circle cursor
│   │   ├── Footer.jsx             # 4-Column Luxury Editorial Footer
│   │   ├── MotionReveal.jsx       # Reusable scroll-trigger wrapper
│   │   ├── Navbar.jsx             # Sticky minimalist navigation
│   │   ├── Preloader.jsx          # Branded typography preloader
│   │   ├── ProjectCard.jsx        # Monograph project card
│   │   ├── ScrollProgress.jsx     # Top 2px hairline scroll indicator
│   │   ├── ScrollToTop.jsx        # Router scroll reset
│   │   └── ScrollToTopButton.jsx  # Floating upward action button
│   ├── data/
│   │   └── projectsData.js        # Centralized projects, services, awards & FAQs
│   ├── hooks/
│   │   └── useScrollReveal.js     # IntersectionObserver reveal hook
│   ├── pages/
│   │   ├── Home.jsx               # Editorial Hero, Portfolio & Process
│   │   ├── Projects.jsx           # Filterable 8-item Archive
│   │   ├── ProjectSingle.jsx      # Dynamic Case Study (/projects/:slug)
│   │   ├── Services.jsx           # 4 Disciplines & Interactive FAQ
│   │   ├── About.jsx              # Manifesto, Metrics, Team & Awards
│   │   └── Contact.jsx            # Validated Consultation Form & Map
│   ├── App.jsx                    # Route mapping
│   ├── index.css                  # Tailwind directives & base resets
│   └── main.jsx                   # React root entry
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── THIRDPARTY.md
└── vite.config.js
```

---

## 🚀 Quick Start Guide

### 1. Requirements
Ensure you have **Node.js 18.0+** or higher installed.

### 2. Clone & Install
```bash
git clone https://github.com/AHD-Dev/studio-aurelia.git
cd studio-aurelia
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` (or the port shown in your terminal) in your browser.

### 4. Production Build
```bash
npm run build
```
The optimized static bundle will be generated inside the `dist/` folder.

---

## 🎨 Customization Guide

- **Colors & Typography:** Edit `tailwind.config.js` to customize the `#FAF9F7`, `#1A1C1B`, `#EFEEEC`, and `#79542E` color palette. Google Fonts (`Playfair Display` and `Plus Jakarta Sans`) are configured in `index.html`.
- **Projects, Services & FAQs:** Update `src/data/projectsData.js` to add or edit portfolio projects, specifications, awards, and FAQ items.
- **Images:** Replace assets inside `public/images/` while preserving filenames or updating paths in `src/data/projectsData.js`.

---

## 🌐 Deployment

- **Netlify:** Includes `public/_redirects` (`/* /index.html 200`) out of the box for seamless React Router SPA navigation.
- **Vercel / Cloudflare Pages:** Connect your repository with build command `npm run build` and output directory `dist`.

---

## 📌 Project Status

This template is released as a complete, feature-stable open-source foundation (`v1.0.0`). It is provided "as-is" under the MIT License for personal and commercial projects, with no ongoing maintenance or feature updates planned.

---

## 📄 License & Credits

- **License:** Released under the [MIT License](LICENSE). Copyright © 2026 **Maseer Ahamed ([AHD-Dev](https://github.com/AHD-Dev))**.
- **Third-Party Attributions:** See [THIRDPARTY.md](THIRDPARTY.md) for open-source libraries, fonts, icons, and bundled AI-generated imagery details.
