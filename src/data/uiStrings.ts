import type { Language } from "@/context/LanguageContext";
import type { ProjectCategory } from "@/data/siteData";

const EN_STRINGS = {
  nav: {
    home: "Home",
    services: "Services",
    projects: "Projects",
    about: "About",
    process: "Process & FAQ",
    serviceAreas: "Service Areas",
    contact: "Contact",
    cta: "WhatsApp / Free Quote",
    viewAllServices: "View All 28 Services",
    topHours: "Dubai & All Over UAE • Sat–Thu: 8 AM – 8 PM",
    callLabel: "Call",
    freeEstimates: "Free Quote",
  },
  footer: {
    summary:
      "Partition Maker and Loft Bed Type Contractor serving Dubai & All Over UAE—specializing in no-drilling partitions, storage partitions, doors, carpentry, flat painting, wallpaper, AC, electrical, plumbing, CCTV & complete flat renovation.",
    servicesTitle: "Our Services",
    exploreAllServices: "Explore All 28 Services",
    companyTitle: "Company & Areas",
    contactTitle: "Contact & Dispatch",
    leaderLabel: "Direct Phone & WhatsApp",
    scheduleBtn: "WhatsApp for Free Quote",
    rights: "All rights reserved.",
    viewMaps: "Dubai, UAE",
  },
  home: {
    heroTitle:
      "Room Partitions, Loft Beds, Fit-Outs & Flat Maintenance Across Dubai & UAE.",
    heroSubtitle:
      "Damage-free partitions, custom loft beds, carpentry, doors, painting, wallpaper, AC, plumbing, water heaters, electrical, CCTV, and flat renovations across Dubai and all Emirates. Send photos or a short video on WhatsApp for a fast quote.",
    heroPrimaryCta: "WhatsApp +971 52 709 1100",
    heroCallCta: "Call 052 709 1100",
    showcaseEyebrow: "Technical Contracting",
    showcaseBtn: "View Recent Work",
    servicesEyebrow: "All Technical Services",
    servicesHeading:
      "Partitions, Loft Beds, Doors, Painting, AC, MEP, CCTV & Flat Renovation",
    servicesCompareLink: "View All 28 Services",
    explorePrefix: "Explore",
    freeEstimateLink: "Get Quote →",
    portfolioEyebrow: "Verified Site Gallery",
    portfolioHeading: "Recent Dubai & UAE Technical Works",
    portfolioSubheading:
      "Authentic photos and video from completed partition, door, piping, and finishing projects.",
    portfolioAllLink: "Full Portfolio & UAE Filter",
    baEyebrow: "Real Work Transformations",
    baHeading: "Verified Before & After Comparisons",
    processEyebrow: "How We Work",
    processHeading: "Fast 4-Step Execution Across Dubai & All Over UAE",
    processLink: "Explore Process & FAQ",
    aboutEyebrow: "Why Choose Raad & Barq",
    aboutHeading: "No-Drilling Expertise, Clean Finishing & All Trades Under One Roof",
    aboutBody:
      "Whether you need room partitions without drilling on tiles and walls, custom loft beds with storage, or full flat renovation and maintenance, Raad & Barq Technical Services L.L.C delivers fast, clean, and reliable work across Dubai and all Emirates.",
    aboutBtn: "About Raad & Barq",
    areasBtn: "Explore UAE Service Areas",
    areasEyebrow: "UAE Coverage",
    areasHeading: "Serving Dubai, Sharjah, Abu Dhabi, Ajman & All Over UAE",
    areasAllLink: "View All UAE Areas",
    hqLabel: "Primary Hub",
    localProjectsLink: "Local Projects",
    faqEyebrow: "Client Guidance",
    faqHeading: "Partitions, Maintenance & Contracting FAQs",
    faqAllLink: "Search Full FAQ",
    conciergeHeading: "Book Your Site Visit in Dubai or Anywhere in the UAE",
    conciergeSubheading:
      "Message us on WhatsApp at +971 52 709 1100, call +971 54 762 0168, or send your project requirements below.",
    directPhoneLabel: "Primary WhatsApp & Phone",
    emailsLabel: "Secondary Phone",
    hqTitle: "Dubai & UAE Coverage",
    hoursTitle: "Working Hours",
    viewMapsListing: "Dubai & All Over UAE",
    getDirections: "WhatsApp Direct",
  },
  projects: {
    allLabel: "All",
    allLocationsLabel: "All Locations",
    filterByService: "Filter by Service",
    filterByLocation: "Filter by UAE Location",
    showing: "Showing",
    completedProject: "completed project",
    completedProjects: "completed projects",
    resetFilters: "Reset Filters",
    noMatchTitle: "No projects match that exact combination yet.",
    noMatchBody:
      "We execute all 28 technical services across Dubai, Sharjah, Abu Dhabi, Ajman, and all over the UAE—reset filters to explore our full portfolio.",
    showAllBtn: "Show All Projects",
    seeMoreBtn: "See More Projects",
    seeLessBtn: "Show Featured Only",
    moreBuildsSuffix: "More Projects",
    viewCaseStudy: "View Project Details",
    photosSuffix: "Photos",
    estimateSimilar: "Request Similar",
    caseStudyLabel: "Project Details",
    viewsLabel: "Views",
    completedLabel: "Completed",
    siteChallenge: "Site Requirement",
    solution: "Technical Solution",
    scopeHighlights: "Scope Highlights",
    estimateModalBtn: "Request a Similar Quote",
    exploreServiceBtn: "Explore Service Category",
    pageTitle: "Dubai & UAE Projects & Worksite Gallery",
    pageSubtitle:
      "Real on-site photography and video from completed partition, steel door, water heater, pump manifold, and interior finishing work across the UAE.",
    baEyebrow: "Before & After Comparisons",
    baHeading: "Verified Before & After Transformations",
    ctaTitle: "Need Similar Work in Your Flat or Office?",
    ctaBody:
      "Call or WhatsApp +971 52 709 1100 or call +971 54 762 0168 for a fast site visit anywhere in Dubai & UAE.",
  },
  beforeAfter: {
    showBefore: "Show Before",
    halfHalf: "50%",
    showAfter: "Show After",
    estimateSimilar: "Request Similar",
  },
  estimator: {
    eyebrow: "Quick Scope Planner",
    title: "Project Scope & Requirement Builder",
    badge: "Custom UAE site visit",
    step1: "1. Select Service Category",
    step2: "2. Project Size / Scope Depth",
    step3: "3. Finish & Material Standard",
    typicalLabel: "Typical:",
    permitsTitle: "Include AC Ducting, Electrical & Door Hardware",
    permitsSubtitle:
      "Keep checked if your partition or renovation needs lighting, sockets, AC vents, or doors",
    rangeEyebrow: "Next Step",
    durationLabel: "Typical Turnaround:",
    useInForm: "Send Scope in Quote Form",
    disclaimer:
      "Every project is quoted after a quick site measurement or WhatsApp photo review — message or call +971 52 709 1100.",
    scales: {
      compact: {
        label: "Single Room / Repair",
        desc: "1 partition, door fitting, shower fixing, AC service, or studio painting",
      },
      standard: {
        label: "Standard Flat / Multi-Room",
        desc: "2–3 partitions with storage, loft bed setup, or 1–2BR flat painting",
      },
      custom: {
        label: "Full Flat Renovation / Office",
        desc: "Complete apartment renovation, aluminum & glass partitions, MEP & CCTV",
      },
    },
    finishes: {
      essential: {
        label: "Standard Practical",
        desc: "Clean, durable materials ideal for rental flats and quick maintenance",
      },
      signature: {
        label: "Signature R&B Finish",
        desc: "No-drill systems, custom storage cabinets, sliding doors & washable paint",
      },
      architectural: {
        label: "Premium Custom",
        desc: "Aluminum & tempered glass, solid wood doors, feature wallpaper & full MEP",
      },
    },
  },
  form: {
    heading: "Fast Quote & Site Visit Request",
    subheading:
      "Complete 3 quick steps or WhatsApp +971 52 709 1100 for an immediate response.",
    step1: "1. Service & Emirate",
    step2: "2. Timeline & Scope",
    step3: "3. Your Contact",
    selectService: "Select Primary Service",
    selectCity: "Select City / Emirate",
    otherCa: "Other UAE",
    nextStep2: "Continue to Timeline & Scope",
    timelineLabel: "Target Start Time",
    timelines: [
      "Today / Urgent",
      "Within 2–3 Days",
      "This Week",
      "Flexible / Planning",
    ],
    languageLabel: "Preferred Contact Method",
    notesLabel: "Room Dimensions, Partition Type or Maintenance Details",
    back: "Back",
    nextStep3: "Continue to Contact Info",
    selectedLabel: "Selected:",
    nameLabel: "Full Name *",
    namePlaceholder: "Your full name",
    phoneLabel: "Phone / WhatsApp Number *",
    emailLabel: "Email Address (Optional)",
    submit: "Request Free Quote",
    errorRequired:
      "Please provide your name and phone/WhatsApp number so our team can contact you.",
    confirmedEyebrow: "Quote Request Ready",
    thankYou: "Thank You,",
    confirmedBody:
      "Your request is ready for Raad & Barq Technical Services L.L.C. For fastest response, tap below to send directly on WhatsApp.",
    summaryTitle: "Request Summary",
    serviceSelected: "Service Selected",
    cityTimeline: "Location & Timeline",
    callbackPhone: "Contact Phone",
    preferredLang: "Preferred Method",
    scopeNotes: "Project Notes:",
    newInquiry: "Start New Request",
    directLine: "Direct line:",
  },
  servicesPage: {
    heroTitle:
      "All Technical, Partition, Loft Bed & Maintenance Services",
    heroSubtitle:
      "Raad & Barq Technical Services L.L.C — Partition Maker and Loft Bed Type Contractor serving Dubai & All Over UAE.",
    typicalRange: "Pricing:",
    scopeTitle: "Included Services & Deliverables",
    exploreDetails: "Explore Details",
    requestEstimate: "WhatsApp / Free Quote",
    bottomTitle: "Need Multiple Services in One Visit?",
    bottomBody:
      "Combine room partitions, sliding doors, AC ducting, electrical sockets, painting, and shower fixing with one coordinated team.",
    launchEstimator: "Launch Scope Planner",
  },
  serviceDetail: {
    requestPrefix: "Request",
    estimateSuffix: "Quote",
    scopeEyebrow: "Service Scope",
    scopeHeadingPrefix: "What's Included in Our",
    scopeHeadingSuffix: "Work",
    idealFor: "Ideal For Dubai & UAE Clients",
    benchmarkTitle: "Turnaround & Pricing",
    durationPrefix: "Typical Turnaround:",
    benchmarkNote:
      "We provide transparent AED pricing after a quick WhatsApp photo check or free site visit anywhere in Dubai & UAE.",
    execEyebrow: "Step-by-Step Execution",
    execHeadingPrefix: "How We Deliver",
    recentEyebrow: "Completed Examples",
    recentHeadingPrefix: "Recent",
    recentHeadingSuffix: "Projects",
    allProjectsLink: "All Completed Projects",
    faqEyebrowSuffix: "Answers",
    faqHeading: "Frequently Asked Questions",
    allServicesLabel: "All 5 Service Categories",
  },
  aboutPage: {
    heroTitle:
      "Partition Maker & Loft Bed Type Contractor — Dubai & All Over UAE",
    heroSubtitle:
      "Raad & Barq Technical Services L.L.C provides specialized partition making, loft beds, doors, painting, AC, electrical, plumbing, CCTV, and flat renovation across all Emirates.",
    execLabel: "Raad & Barq Technical Services L.L.C",
    execNote: "Dubai & All Over UAE • +971 52 709 1100 • +971 54 762 0168",
    whoEyebrow: "Who We Are",
    whoHeading:
      "UAE Partition Specialists & Multi-Trade Contracting Under One Roof",
    whoP1:
      "Raad & Barq Technical Services L.L.C is a Dubai-based Partition Maker and Loft Bed Type Contractor serving tenants, landlords, families, and commercial spaces across Dubai and all over the UAE. We specialize in damage-free Partitions Making Without Drilling on the Tile and Wall, built-in storage partitions, space-saving loft beds, and practical bed-space fit-outs.",
    whoP2:
      "Our own multi-trade technicians execute every stage in-house across all 28 core services—including Sliding, China, Plywood, Steel & Fire-Rated Doors, Carpentry, Flat Painting, Wallpaper Fixing, AC Ducting & Servicing, Electrical DB Box & Wiring, Rooftop Water Heaters, Booster Pump Manifolds, Tank Valves, Plumbing & Shower Fixing, CCTV Camera Work, and On-Call Specialist Trades (Plumber Work, Electrician, Painter, and Carpenter)—ensuring single-team accountability and on-time handover.",
    cardTitle: "Verified Business & Dispatch",
    licenseLabel: "Registered Company",
    leaderLabel: "Core Specialty",
    phoneLabel: "Primary WhatsApp & Phone",
    emailLabel: "Secondary Dispatch Line",
    officeLabel: "Service Coverage",
    hoursLabel: "Working Hours",
    standardsEyebrow: "Why Choose Us",
    standardsHeading: "Built for UAE Apartments, Villas & Commercial Spaces",
    pillars: [
      {
        title: "No-Drilling Tile & Wall Protection",
        description:
          "Engineered tension-braced partition systems protect rented apartment floor tiles and walls with zero drilling—clean to install and clean to remove at handover.",
      },
      {
        title: "Loft Beds & Smart Storage Engineering",
        description:
          "Heavy-duty custom loft beds with safe access ladders, guardrails, and integrated wardrobe or under-bed storage designed for compact urban rooms.",
      },
      {
        title: "28 Services & In-House On-Call Trades",
        description:
          "From partitions, loft beds, steel doors, and painting to AC ducting, water heaters, pumps, electrical, plumbing, and CCTV—coordinated without subcontractor delays.",
      },
      {
        title: "Fast WhatsApp Quotes & All-Emirate Reach",
        description:
          "Send room photos or short walkthrough videos to WhatsApp +971 52 709 1100 or call +971 54 762 0168 for rapid scheduling across Dubai, Sharjah, Abu Dhabi, Ajman & UAE.",
      },
    ],
    bilingualHeading:
      "Direct WhatsApp & Phone Support — Dubai & All Over UAE",
    bilingualBody:
      "Speak directly with our technical team for fast quotes, same-day maintenance dispatch, or scheduled flat renovations anywhere in the UAE.",
    bilingualBullets: [
      "Primary WhatsApp & Call: +971 52 709 1100",
      "Secondary Dispatch Line: +971 54 762 0168",
    ],
    scheduleBtn: "WhatsApp / Request Quote",
  },
  processPage: {
    heroTitle: "Our 4-Step Execution Process Across Dubai & UAE",
    heroSubtitle:
      "From your first WhatsApp message to final cleanup and handover, we keep every partition, renovation, and maintenance job fast and transparent.",
    deliverablesLabel: "Key Phase Deliverables",
    faqEyebrow: "Searchable Knowledge Base",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Answers about no-drilling partitions, loft beds, partition removal, AC ducting, flat painting, and UAE coverage.",
    ctaHeading: "Ready to Book Your Site Visit?",
    bookBtn: "WhatsApp / Request Quote",
  },
  serviceAreasPage: {
    heroTitle: "Dubai & All Over UAE Service Coverage",
    heroSubtitle:
      "Based in Dubai, Raad & Barq Technical Services L.L.C serves residential apartments, villas, offices, and shops across Dubai, Sharjah, Abu Dhabi, Ajman, and all Emirates.",
    hqBadge: "(Primary Hub)",
    hqEyebrow: "Dubai & UAE Coverage",
    localFocusLabel: "Key Communities Served",
    popularProjectsLabel: "Popular Requested Services",
    nearbyLabel: "Areas Covered",
    estimateIn: "Request Quote in",
    browseProjects: "Browse Projects",
    bottomEyebrow: "All Over UAE",
    bottomHeading: "Need Work Anywhere in the UAE?",
    bottomBody:
      "WhatsApp or call +971 52 709 1100 or call +971 54 762 0168 to schedule our team at your location.",
    checkAddressBtn: "Send Location on Quote Form",
  },
  contactPage: {
    heroTitle: "Contact Raad & Barq Technical Services L.L.C",
    heroSubtitle:
      "Partition Maker and Loft Bed Type Contractor — Dubai & All Over UAE. Call or WhatsApp for fast quotes and site visits.",
    phoneTitle: "WhatsApp & Primary Phone",
    phoneSub: "052 709 1100 • Direct WhatsApp & Calls",
    emailsTitle: "Secondary Phone",
    leaderTitle: "Company & Specialty",
    hoursTitle: "Working Hours",
    mapsEyebrow: "Service Coverage Area",
    serviceAreasLabel: "Areas Served:",
  },
  faq: {
    searchPlaceholder:
      "Search questions (e.g., no drilling, loft bed, AC ducting, flat painting)...",
    allCategory: "All",
    noResultsTitle: "No matching questions found.",
    noResultsBody:
      "Try clearing your search or WhatsApp/call us directly at +971 52 709 1100.",
    categoryMap: {
      "Partitions & Loft Beds": "Partitions & Loft Beds",
      "Maintenance & MEP": "Maintenance & MEP",
      "Renovation & Painting": "Renovation & Painting",
      "Quotes & Coverage": "Quotes & Coverage",
    },
  },
  categoryLabels: {
    All: "All",
    "Partitions & Loft Beds": "Partitions & Loft Beds",
    "Carpentry & Doors": "Carpentry & Doors",
    "Painting & Wallpaper": "Painting & Wallpaper",
    "AC, MEP & CCTV": "AC, MEP & CCTV",
    "Flat Renovation & Maintenance": "Flat Renovation & Maintenance",
  } as Record<"All" | ProjectCategory, string>,
};

export const UI_STRINGS = {
  en: EN_STRINGS,
  es: EN_STRINGS,
} as const;

export function getUiStrings(language: Language) {
  void language;
  return UI_STRINGS.en;
}
