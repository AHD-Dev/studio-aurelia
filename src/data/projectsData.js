/**
 * STUDIO AURELIA - Centralized Monograph Data
 */

export const STUDIO_INFO = {
  name: "STUDIO AURELIA",
  tagline: "Architecture, Spatial Design & Curated Interiors",
  manifesto: "Architecture Shaped by Light, Materiality, and Silence",
  description:
    "An international architecture and interior design practice dedicated to spatial clarity, material honesty, and enduring craftsmanship.",
  studios: ["Zurich", "Milan", "Kyoto", "New York"],
  contact: {
    email: "inquiries@studioaurelia.com",
    phone: "+41 44 580 24 10",
    hours: "Monday–Friday, 09:00–18:00 CET",
    milan: {
      address: "Via Solferino 18",
      postal: "20121 Milano MI",
      country: "Italy",
      coordinates: "45.4642° N",
    },
    zurich: {
      address: "Talstrasse 82",
      postal: "8001 Zürich",
      country: "Switzerland",
      coordinates: "47.3769° N",
    },
  },
  metrics: [
    { value: "15+", label: "Years of Practice" },
    { value: "120+", label: "Built Commissions" },
    { value: "18", label: "International Awards" },
    { value: "4", label: "Global Studios" },
  ],
};

export const PROJECTS_DATA = [
  {
    id: "villa-serenita",
    slug: "villa-serenita",
    title: "Villa Serenità",
    subtitle: "Coastal Concrete Residence",
    category: "Residential",
    location: "Amalfi Coast, Italy",
    year: "2024",
    area: "6,400 sq.ft",
    discipline: "Architecture & Interior",
    aspectRatio: "4/3",
    gridSpan: "md:col-span-7",
    heroImage: "/images/projects/project-villa-serenita.jpg",
    detailHeroImage: "/images/projects/project-villa-serenita.jpg",
    narrativeTitle:
      "Carved into the limestone cliffside, balancing monumental permanence with coastal light.",
    narrativeParagraphs: [
      "Positioned along a steep, terraced promontory above the Tyrrhenian Sea, Villa Serenità presented a complex topographical challenge: anchoring a 6,400-square-foot residence into fragile coastal limestone without disrupting the natural horizon or the site's ancient olive groves.",
      "Our spatial solution steps the architecture down the cliffside across three interlocking horizontal planes. Deeply recessed loggias and cantilevered board-formed concrete roofs temper the intense Mediterranean sun, while pocketed bronze-framed glazing dissolves the boundary between the travertine living pavilion and the sea beyond.",
    ],
    materials: [
      { name: "Travertine Stone", grade: "Honed Roman" },
      { name: "Board-Formed Concrete", grade: "Cast-in-Situ" },
      { name: "Brushed Bronze", grade: "Architectural" },
      { name: "Smoked Oak", grade: "Kiln-Aged" },
    ],
    gallery: [
      {
        url: "/images/projects/case-study-gallery-1.jpg",
        caption:
          "01 — Main living pavilion with honed travertine flooring and diffused clerestory daylight.",
        span: "md:col-span-8",
        aspect: "aspect-[16/10]",
      },
      {
        url: "/images/projects/case-study-gallery-2.jpg",
        caption:
          "02 — Cantilevered travertine stair and brushed bronze balustrade detail.",
        span: "md:col-span-4 md:mt-16",
        aspect: "aspect-[3/4]",
      },
      {
        url: "/images/projects/case-study-gallery-3.jpg",
        caption:
          "03 — Sheltered limestone courtyard and reflecting pool at twilight.",
        span: "md:col-span-10 md:col-start-2 mt-4 md:mt-8",
        aspect: "aspect-[21/9]",
      },
    ],
    nextSlug: "monolith-gallery",
    nextTitle: "The Monolith Gallery",
  },
  {
    id: "monolith-gallery",
    slug: "monolith-gallery",
    title: "The Monolith Gallery",
    subtitle: "Civic Museum & Sculpture Court",
    category: "Commercial",
    location: "Zurich, Switzerland",
    year: "2024",
    area: "12,500 sq.ft",
    discipline: "Architectural Design",
    aspectRatio: "3/4",
    gridSpan: "md:col-span-5 md:mt-16",
    heroImage: "/images/projects/project-monolith-gallery.jpg",
    detailHeroImage: "/images/projects/project-monolith-gallery.jpg",
    narrativeTitle:
      "Monumental poured concrete calibrated for quiet daylight contemplation.",
    narrativeParagraphs: [
      "The Monolith Gallery in central Zurich conceives an inner sanctuary for monumental post-war sculpture. Raw board-formed surfaces reflect overhead skylighting down a soaring central atrium.",
      "Travertine display plinths and silent circulation ramps create an unadorned dialogue between the structural skeleton and the artworks on view.",
    ],
    materials: [
      { name: "Structural Concrete", grade: "Board-Formed Grey" },
      { name: "Roman Travertine", grade: "Cross-Cut Unfilled" },
      { name: "Blackened Steel", grade: "Natural Patina" },
      { name: "Acoustic Plaster", grade: "Mineral White" },
    ],
    gallery: [],
    nextSlug: "kyoto-timber-pavilion",
    nextTitle: "Kyoto Timber Pavilion",
  },
  {
    id: "kyoto-timber-pavilion",
    slug: "kyoto-timber-pavilion",
    title: "Kyoto Timber Pavilion",
    subtitle: "Tea Pavilion & Meditative Garden",
    category: "Commercial",
    location: "Kyoto, Japan",
    year: "2023",
    area: "3,800 sq.ft",
    discipline: "Architectural & Landscape",
    aspectRatio: "3/4",
    gridSpan: "md:col-span-5",
    heroImage: "/images/projects/project-kyoto-pavilion.jpg",
    detailHeroImage: "/images/projects/project-kyoto-pavilion.jpg",
    narrativeTitle:
      "Precision-joined Japanese Hinoki cypress resting on honed basalt bedrock.",
    narrativeParagraphs: [
      "Nestled among cedar-forested hills in northern Kyoto, this cultural pavilion honors traditional joinery while presenting an uncompromisingly minimal silhouette.",
      "Expansive sliding cedar screens dissolve during summer months to integrate the raked dry gravel garden directly into the ritual tea tatami chambers.",
    ],
    materials: [
      { name: "Hinoki Cypress", grade: "Heartwood Unlacquered" },
      { name: "Basalt Stone", grade: "Honed Riverbed" },
      { name: "Washi Rice Paper", grade: "Handmade Echizen" },
      { name: "Copper Roofing", grade: "Pre-Patinated Bronze" },
    ],
    gallery: [],
    nextSlug: "casa-solis",
    nextTitle: "Casa Solis",
  },
  {
    id: "casa-solis",
    slug: "casa-solis",
    title: "Casa Solis",
    subtitle: "Rammed-Earth Courtyard Estate",
    category: "Residential",
    location: "Mallorca, Spain",
    year: "2023",
    area: "5,200 sq.ft",
    discipline: "Holistic Architecture",
    aspectRatio: "4/3",
    gridSpan: "md:col-span-7 md:mt-12",
    heroImage: "/images/projects/project-casa-solis.jpg",
    detailHeroImage: "/images/projects/project-casa-solis.jpg",
    narrativeTitle:
      "A sun-drenched sanctuary built from excavated Balearic earth and lime.",
    narrativeParagraphs: [
      "Casa Solis is organized around a calm central reflecting pool that cools Mediterranean breezes naturally. The 50cm-thick rammed earth walls offer high thermal mass to keep interiors cool in midsummer without mechanical air cooling.",
      "Local limestone thresholds and untreated olive wood pergolas create geometric patterns of light and shade that shift deliberately throughout the afternoon.",
    ],
    materials: [
      { name: "Balearic Earth", grade: "Stabilized Rammed" },
      { name: "Santanyí Stone", grade: "Quarried Local" },
      { name: "Lime Plaster", grade: "Hand-Troweled Warm" },
      { name: "Untreated Teak", grade: "Weathering Natural" },
    ],
    gallery: [],
    nextSlug: "atelier-vespera",
    nextTitle: "Atelier Vespera",
  },
  {
    id: "atelier-vespera",
    slug: "atelier-vespera",
    title: "Atelier Vespera",
    subtitle: "Private Collector Penthouse",
    category: "Interior",
    location: "Paris, France",
    year: "2023",
    area: "3,100 sq.ft",
    discipline: "Interior Architecture",
    aspectRatio: "4/3",
    gridSpan: "md:col-span-7",
    heroImage: "/images/projects/project-atelier-vespera.jpg",
    detailHeroImage: "/images/projects/project-atelier-vespera.jpg",
    narrativeTitle:
      "Quiet Haussmannian transformation honoring French material heritage.",
    narrativeParagraphs: [
      "In the 8th arrondissement of Paris, this light-filled penthouse was stripped to its bare structural proportions. We preserved the historic envelope while introducing modern monolithic travertine fireplaces and custom smoked oak joinery.",
      "Soft bouclé upholstery and patinated bronze lighting provide an understated tactile backdrop for an esteemed private collection of 20th-century sculpture.",
    ],
    materials: [
      { name: "French Oak", grade: "Bleached Herringbone" },
      { name: "Navona Travertine", grade: "Honed Monolithic" },
      { name: "Smoked Bronze", grade: "Hand-Rubbed" },
      { name: "Belgian Linen", grade: "Raw Weave" },
    ],
    gallery: [],
    nextSlug: "palazzo-aureo",
    nextTitle: "Palazzo Aureo",
  },
  {
    id: "palazzo-aureo",
    slug: "palazzo-aureo",
    title: "Palazzo Aureo",
    subtitle: "Seventeenth-Century Heritage Residence",
    category: "Interior",
    location: "Milan, Italy",
    year: "2022",
    area: "4,500 sq.ft",
    discipline: "Interior Architecture",
    aspectRatio: "3/4",
    gridSpan: "md:col-span-5 md:mt-16",
    heroImage: "/images/projects/project-palazzo-aureo.jpg",
    detailHeroImage: "/images/projects/project-palazzo-aureo.jpg",
    narrativeTitle:
      "Restored Baroque plaster vaults in dialogue with crisp Calacatta marble.",
    narrativeParagraphs: [
      "A careful restoration in Milan's Brera district. We retained the 17th-century vaulted ceilings and fresco remnants, setting them against free-standing monolithic marble islands and brushed bronze partition screens.",
      "The intervention never touches the original stucco directly, creating a deliberate visual pause between historical grandeur and contemporary restraint.",
    ],
    materials: [
      { name: "Calacatta Marble", grade: "Honed Bookmatched" },
      { name: "Antique Plaster", grade: "Conserved Vaults" },
      { name: "Brushed Bronze", grade: "Architectural Profile" },
      { name: "Walnut Burl", grade: "Matte Finished" },
    ],
    gallery: [],
    nextSlug: "nordhavn-sanctuary",
    nextTitle: "Nordhavn Sanctuary",
  },
  {
    id: "nordhavn-sanctuary",
    slug: "nordhavn-sanctuary",
    title: "Nordhavn Sanctuary",
    subtitle: "Thermal Spa & Bathhouse",
    category: "Commercial",
    location: "Copenhagen, Denmark",
    year: "2022",
    area: "8,900 sq.ft",
    discipline: "Architectural & Spa Design",
    aspectRatio: "3/4",
    gridSpan: "md:col-span-5",
    heroImage: "/images/projects/project-nordhavn-sanctuary.jpg",
    detailHeroImage: "/images/projects/project-nordhavn-sanctuary.jpg",
    narrativeTitle:
      "Nordic elemental warmth rendered in Kolumba brick and Douglas fir.",
    narrativeParagraphs: [
      "Commissioned in Copenhagen's converted maritime harbour, Nordhavn Sanctuary is an underground geothermal bathhouse conceived as a quiet monolith of stone and steam.",
      "The thermal pool is carved from monolithic Gotland limestone, enclosed by fluted brick vaults that capture the flickering reflections of warm water and candlelight.",
    ],
    materials: [
      { name: "Gotland Limestone", grade: "Brushed Slip-Resistant" },
      { name: "Danish Kolumba Brick", grade: "Pale Ochre" },
      { name: "Douglas Fir", grade: "Lye-Treated Sawn" },
      { name: "Brushed Gunmetal", grade: "Maritime Alloy" },
    ],
    gallery: [],
    nextSlug: "the-limestone-ridge",
    nextTitle: "The Limestone Ridge",
  },
  {
    id: "the-limestone-ridge",
    slug: "the-limestone-ridge",
    title: "The Limestone Ridge",
    subtitle: "Cantilevered Coastal Retreat",
    category: "Residential",
    location: "Big Sur, California",
    year: "2021",
    area: "7,100 sq.ft",
    discipline: "Architectural Design",
    aspectRatio: "4/3",
    gridSpan: "md:col-span-7 md:mt-12",
    heroImage: "/images/projects/project-limestone-ridge.jpg",
    detailHeroImage: "/images/projects/project-limestone-ridge.jpg",
    narrativeTitle:
      "Dramatically anchored over Pacific swells on monumental stone pylons.",
    narrativeParagraphs: [
      "Perched on an 800-foot ridge overlooking the Pacific Ocean in Big Sur, this private retreat balances structural daring with quiet natural materials.",
      "Massive raw travertine pylons root the residence into the rock face while deep western cedar overhangs frame cinematic ocean horizons and fiery Pacific sunsets.",
    ],
    materials: [
      { name: "Rough Travertine", grade: "Quarry Bedrock" },
      { name: "Western Red Cedar", grade: "Kiln Cured" },
      { name: "Structural Black Steel", grade: "Marine Coated" },
      { name: "Insulated Solar Glazing", grade: "Acoustic Triple" },
    ],
    gallery: [],
    nextSlug: "villa-serenita",
    nextTitle: "Villa Serenità",
  },
];

export const SERVICES_DATA = [
  {
    number: "01",
    discipline: "Architectural Design",
    description:
      "We conceive ground-up residences, cultural pavilions, and hospitality retreats rooted in site topography, solar orientation, and enduring structural honesty. Each building is proportioned to age with grace.",
    image: "/images/services/service-architectural-design.jpg",
    imageAlt:
      "Minimalist architectural residence exterior at golden hour featuring warm limestone walls.",
    deliverables: [
      "Site Feasibility & Zoning Analysis",
      "Concept & Massing Studies",
      "Full Permit & Tender Documentation",
      "Construction Administration",
    ],
  },
  {
    number: "02",
    discipline: "Interior Curation",
    description:
      "Our interiors extend the architectural envelope inward through custom millwork, honed natural stone, and curated sculptural furnishings. We collaborate with master artisans to craft quiet, deeply personal environments.",
    image: "/images/services/service-interior-curation.jpg",
    imageAlt:
      "Serene minimalist living room interior with hand-troweled warm alabaster plaster walls.",
    deliverables: [
      "Spatial Flow & Interior Architecture",
      "Bespoke Millwork & Stone Detailing",
      "FF&E Sourcing & Custom Furniture",
      "Art & Lighting Direction",
    ],
  },
  {
    number: "03",
    discipline: "Urban & Landscape Planning",
    description:
      "Architecture never exists in isolation. We choreograph the threshold between built form and natural terrain—designing masterplans, contemplative courtyards, and regenerative landscapes that honor local ecology.",
    image: "/images/services/service-urban-planning.jpg",
    imageAlt:
      "Architectural courtyard garden featuring stepped limestone terraces.",
    deliverables: [
      "Masterplanning & Estate Layouts",
      "Courtyard & Water Feature Design",
      "Native Botanical & Hardscape Plans",
      "Outdoor Lighting & Microclimate",
    ],
  },
  {
    number: "04",
    discipline: "3D Spatial Visualization",
    description:
      "Before a single stone is laid, we test light, shadow, and material tactility through physically accurate digital twins. Our visualization suite empowers clients and stakeholders with absolute clarity.",
    image: "/images/services/service-3d-visualization.jpg",
    imageAlt:
      "Photorealistic architectural 3D spatial visualization of a double-height gallery corridor.",
    deliverables: [
      "Photorealistic Architectural Renders",
      "Daylight & Shadow Studies",
      "Interactive Virtual Walkthroughs",
      "Material & Finish Simulations",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Brief",
    description:
      "We immerse ourselves in the site's topography, climate, and regulatory framework while defining your programmatic ambitions, lifestyle, and budget parameters.",
  },
  {
    number: "02",
    title: "Schematic Concept",
    description:
      "Spatial massing, circulation, and natural light strategies take form through architectural drawings, physical study models, and initial material palettes.",
  },
  {
    number: "03",
    title: "Technical Documentation",
    description:
      "Every junction, structural detail, and bespoke millwork elevation is engineered with precision to produce comprehensive tender and construction drawings.",
  },
  {
    number: "04",
    title: "Construction & Handover",
    description:
      "We oversee site execution alongside master contractors, curate final furnishings and art placement, and deliver a turnkey architectural work.",
  },
];

export const PRINCIPALS_DATA = [
  {
    name: "Elena Vance",
    role: "Founding Principal",
    bio: "Educated at ETH Zurich, Elena leads the studio's conceptual direction, focusing on monolithic residential architecture and cultural pavilions shaped by natural topography.",
    image: "/images/about/team-architectural-models.jpg",
  },
  {
    name: "Julian Thorne",
    role: "Design Principal",
    bio: "Specializing in hospitality and adaptive reuse, Julian oversees material research and bespoke structural detailing across our European and North American commissions.",
    image: "/images/about/team-material-research.jpg",
  },
  {
    name: "Sora Takahashi",
    role: "Principal of Interiors",
    bio: "Sora directs the studio's interior architecture and custom furniture atelier, weaving tactile textiles, hand-rubbed metals, and quiet spatial proportion into every project.",
    image: "/images/about/team-interior-atelier.jpg",
  },
];

export const AWARDS_DATA = [
  {
    year: "2024",
    award: "ArchDaily Building of the Year",
    project: "Casa Sereno, Mallorca",
  },
  {
    year: "2023",
    award: "RIBA International Excellence Award",
    project: "Kyoto Tea Pavilion",
  },
  {
    year: "2022",
    award: "Dezeen Awards — Interior Project of the Year",
    project: "Hotel Vespera, Milan",
  },
  {
    year: "2021",
    award: "AIA National Architecture Honor Award",
    project: "Monolith Residence, Big Sur",
  },
  {
    year: "2020",
    award: "Wallpaper* Design Awards — Best Private House",
    project: "Villa Alabaster, Lake Como",
  },
];

export const FAQS_DATA = [
  {
    question:
      "What is the typical timeline for a bespoke residential or hospitality project?",
    answer:
      "A ground-up private residence typically spans 18 to 30 months from initial site study to handover, including 6 to 9 months for design, permitting, and technical documentation. Interior curation commissions generally require 8 to 14 months depending on bespoke millwork and artisan lead times.",
  },
  {
    question: "Does STUDIO AURELIA accept international commissions?",
    answer:
      "Yes. While our studio is anchored in Zurich and Milan, we actively lead commissions across Europe, North America, and the Mediterranean. For international projects, we partner with vetted local architects of record to ensure seamless regulatory compliance and on-site supervision.",
  },
  {
    question:
      "How do you integrate sustainability and material longevity into your work?",
    answer:
      "We prioritize passive solar design, thermal mass, and locally quarried natural materials—such as limestone, lime plaster, and FSC-certified timber—that age gracefully without synthetic coatings. Every building is engineered for high-efficiency geothermal or heat-pump systems and minimal operational carbon.",
  },
  {
    question: "How are project budgets and architectural fees structured?",
    answer:
      "During Discovery, we establish a transparent target construction budget alongside quantity surveyors. Studio fees are structured either as a fixed phased fee or a percentage of construction value, ensuring complete alignment from schematic concept through final contractor tendering.",
  },
  {
    question:
      "Can we engage the studio exclusively for Interior Curation or Landscape Planning?",
    answer:
      "While our holistic approach yields the most cohesive results when architecture, interiors, and landscape are conceived together, we selectively accept standalone interior curation and estate masterplanning commissions for existing residences of architectural merit.",
  },
];