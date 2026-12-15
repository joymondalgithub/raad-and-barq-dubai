export type ServiceSlug =
  | "partitions-loft-beds"
  | "carpentry-doors"
  | "painting-wallpaper"
  | "ac-mep-cctv"
  | "renovation-maintenance";

export type ProjectCategory =
  | "Partitions & Loft Beds"
  | "Carpentry & Doors"
  | "Painting & Wallpaper"
  | "AC, MEP & CCTV"
  | "Flat Renovation & Maintenance";

export type ServiceLocation =
  | "Dubai, UAE"
  | "Sharjah, UAE"
  | "Abu Dhabi, UAE"
  | "Ajman, UAE"
  | "All Over UAE";

export interface ManagedImage {
  url: string;
  localPath: string;
  alt: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export interface FaqItem {
  id: string;
  category:
    | "Partitions & Loft Beds"
    | "Maintenance & MEP"
    | "Renovation & Painting"
    | "Quotes & Coverage";
  question: string;
  leadAnswer: string;
  details: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  projectCategory: ProjectCategory;
  tagline: string;
  summary: string;
  description: string;
  timeline: string;
  priceRangeHint: string;
  estimatorBaseMin: number;
  estimatorBaseMax: number;
  image: ManagedImage;
  deliverables: string[];
  idealFor: string[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
}

export interface CatalogServiceEntry {
  number: number;
  id: string;
  name: string;
  categorySlug: ServiceSlug;
  categoryTitle: string;
  shortNote: string;
  image: ManagedImage;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  serviceSlug: ServiceSlug;
  location: ServiceLocation;
  year: string;
  sqftOrScale: string;
  duration: string;
  scopeSummary: string;
  challenge: string;
  craftsmanshipSolution: string;
  highlights: string[];
  image: ManagedImage;
  galleryViews: ManagedImage[];
}

export interface ServiceAreaItem {
  id: string;
  city: string;
  state: string;
  region: string;
  isHeadquarters?: boolean;
  headline: string;
  description: string;
  localFocus: string;
  popularProjects: string[];
  nearbyCommunities: string[];
  image: ManagedImage;
}

const ADDRESS = {
  street: "Dubai",
  city: "Dubai",
  state: "UAE",
  postalCode: "",
  country: "United Arab Emirates",
  full: "Dubai & All Over UAE",
  short: "Dubai, United Arab Emirates",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Dubai,UAE",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Dubai,UAE",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=25.2048,55.2708&t=&z=12&ie=UTF8&iwloc=&output=embed",
} as const;

const HOURS = {
  weekdaysLabel: "Saturday – Thursday",
  weekdaysHours: "8:00 AM – 8:00 PM",
  weekendLabel: "Friday & Urgent Calls",
  weekendHours: "By Appointment / On-Call",
  summary: "Sat–Thu: 8:00 AM – 8:00 PM • Dubai & All Over UAE",
} as const;

const GOOGLE_RATING = {
  label: "Dubai & All Over UAE",
} as const;

export const BRAND_LOGO = {
  src: "/images/logo/raad-and-barq-logo.png",
  darkSrc: "/images/logo/raad-and-barq-logo-dark.png",
  width: 976,
  height: 531,
  alt: "Raad & Barq Technical Services L.L.C Logo",
} as const;

export const SITE_INFO = {
  name: "Raad & Barq Technical Services L.L.C",
  shortName: "Raad & Barq",
  monogram: "R&B",
  taglineShort: "Partition Maker & Loft Bed Type Contractor",
  subtitle: "Partition Maker and Loft Bed Type Contractor | Dubai & All Over UAE",
  logoUrl: BRAND_LOGO.src,
  leaderName: "Raad & Barq Technical Services L.L.C",
  leaderTitle: "Partition Maker & Loft Bed Type Contractor",
  phoneDisplay: "+971 52 709 1100",
  phoneLocal: "052 709 1100",
  phoneInternational: "+971 52 709 1100",
  phoneHref: "tel:+971527091100",
  phoneSchema: "+971-52-709-1100",
  secondaryPhoneDisplay: "+971 54 762 0168",
  secondaryPhoneLocal: "054 762 0168",
  secondaryPhoneHref: "tel:+971547620168",
  whatsappNumber: "971527091100",
  whatsappDirectUrl: "https://wa.me/971527091100",
  websiteUrl: "https://raad-and-barq-technical-services-llc.com",
  licenseNumber: "L.L.C",
  licenseBadge: "Dubai & All Over UAE",
  caLicenseFull: "Partition Maker & Loft Bed Type Contractor — Dubai & All Over UAE",
  freeEstimatesOffer: "FREE SITE VISIT & QUOTE",
  bilingualTagline: "Dubai & All Over UAE",
  bilingualShort: "Dubai & All Over UAE",
  serviceCoverage: "Dubai & All Over UAE",
  serviceRegionSummary:
    "Dubai • Sharjah • Abu Dhabi • Ajman • All Over UAE",
  address: ADDRESS,
  hours: HOURS,
  googleRating: GOOGLE_RATING,
} as const;

export function buildWhatsAppHref(message?: string): string {
  const defaultMsg = `Hello ${SITE_INFO.name}, I would like to inquire about your services in Dubai / UAE.`;
  const text = message && message.trim() ? message.trim() : defaultMsg;
  return `${SITE_INFO.whatsappDirectUrl}?text=${encodeURIComponent(text)}`;
}

export const LEGACY_SERVICE_SLUG_MAP: Record<string, ServiceSlug> = {
  partitions: "partitions-loft-beds",
  carpentry: "carpentry-doors",
  painting: "painting-wallpaper",
  maintenance: "renovation-maintenance",
  "ac-mep": "ac-mep-cctv",
};

export const SITE_MEDIA = {
  hero: {
    url: "/images/Home page/WhatsApp Image 2026-12-14 at 11.58.10 PM.jpeg",
    localPath:
      "/images/Home page/WhatsApp Image 2026-12-14 at 11.58.10 PM.jpeg",
    alt: "Uniformed Raad & Barq Technical Services L.L.C. technicians in R&B safety helmets and fabric-printed high-visibility vests building a custom timber loft bed and partition frame in a Dubai apartment",
    fallbackTitle:
      "Custom loft bed, timber partition, and technical contracting worksite",
    objectPosition: "88% 18%",
  },
  aboutTeamBanner: {
    url: "/images/recent/project-19.webp",
    localPath: "/images/recent/project-19.webp",
    alt: "Uniformed Raad & Barq technician in safety helmet and hi-vis vest completing rooftop solar water heater and MEP piping installation in UAE",
    objectPosition: "58% 30%",
  },
} as const;

export const TRUST_HIGHLIGHTS = [
  {
    label: "No-Drill Craftsmanship",
    value: "Zero Tile & Wall Damage",
    detail:
      "No-drill partitions, storage dividers & custom loft beds built to protect apartment finishes.",
  },
  {
    label: "Instant Assessment",
    value: "Fast WhatsApp Quotes",
    detail:
      "Share photos or a short video on WhatsApp for quick pricing and site scheduling.",
  },
  {
    label: "End-to-End Execution",
    value: "Full Fit-Out & MEP Trades",
    detail:
      "Carpentry, doors, painting, wallpaper, AC, plumbing, water heaters, electrical & CCTV.",
  },
  {
    label: "7-Emirate Dispatch",
    value: "Dubai & All Emirates",
    detail:
      "Reliable dispatch and clean handover across Dubai, Sharjah, Ajman, Abu Dhabi & UAE.",
  },
] as const;

export const ALL_SERVICES: CatalogServiceEntry[] = [
  {
    number: 1,
    id: "partition-nondrill",
    name: "Partitions Making Without Drilling on the Tile and Wall",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "A measured, freestanding partition setup for Dubai apartments where floor tiles and existing walls need protection.",
    image: {
      url: "/images/part-1-nondrill.webp",
      localPath: "/images/part-1-nondrill.webp",
      alt: "No-drill modular partition and closet divider fitted in a bedroom",
      fallbackTitle: "No-drill tile and wall partitions",
    },
  },
  {
    number: 2,
    id: "partition-storage",
    name: "Partition Making with Storage Space",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "Partition panels planned with built-in shelving and wardrobe storage for apartment bedrooms and bed spaces.",
    image: {
      url: "/images/part-1-storage.webp",
      localPath: "/images/part-1-storage.webp",
      alt: "Apartment partition wall with integrated shelving and cabinet storage",
      fallbackTitle: "Partitions with storage space",
    },
  },
  {
    number: 3,
    id: "partition-remove",
    name: "Partition Remove Work",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "Controlled dismantling and surface touch-ups for apartment handovers or room-layout changes across Dubai and the UAE.",
    image: {
      url: "/images/part-1-remove.webp",
      localPath: "/images/part-1-remove.webp",
      alt: "Open apartment living room cleared after partition dismantling",
      fallbackTitle: "Partition removal and room changes",
    },
  },
  {
    number: 4,
    id: "partition-wall",
    name: "Partition Wall Making",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "Gypsum and plywood partition walls measured for residential rooms, villas, offices, and other UAE interiors.",
    image: {
      url: "/images/part-1-wall.webp",
      localPath: "/images/part-1-wall.webp",
      alt: "Gypsum board, joint tape, and putty knives for partition wall construction",
      fallbackTitle: "Partition wall making",
    },
  },
  {
    number: 5,
    id: "room-partition",
    name: "Dubai Room Partition & Bed Space Setup",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "Practical room and bed-space layouts measured around access, privacy, furniture, and existing apartment services.",
    image: {
      url: "/images/part-1-room.webp",
      localPath: "/images/part-1-room.webp",
      alt: "Finished partitioned bedroom with wood slat paneling and warm lighting",
      fallbackTitle: "Dubai room partition and bed-space setup",
    },
  },
  {
    number: 6,
    id: "loft-bed",
    name: "Loft Bed Making & Space-Saving Custom Structures",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "Custom loft beds with considered access, guardrails, storage, and usable floor space for UAE apartments.",
    image: {
      url: "/images/part-1-loftbed.webp",
      localPath: "/images/part-1-loftbed.webp",
      alt: "Solid wood bunk and loft bed structure installed in a compact room",
      fallbackTitle: "Custom loft beds and space-saving structures",
    },
  },
  {
    number: 7,
    id: "aluminum-glass",
    name: "Aluminum and Glass Partitions Work",
    categorySlug: "partitions-loft-beds",
    categoryTitle: "Partitions & Loft Beds",
    shortNote:
      "Aluminum-framed glass dividers fitted to suit apartment rooms, offices, and commercial interiors.",
    image: {
      url: "/images/part-1-glass.webp",
      localPath: "/images/part-1-glass.webp",
      alt: "Aluminum-framed glass partition in an office interior",
      fallbackTitle: "Aluminum and glass partitions",
    },
  },
  {
    number: 8,
    id: "flat-renovation",
    name: "Flat Renovation",
    categorySlug: "renovation-maintenance",
    categoryTitle: "Flat Renovation & Maintenance",
    shortNote:
      "Room-by-room apartment upgrades covering finishes, partitions, kitchens, bathrooms, and coordinated trades.",
    image: {
      url: "/images/part-2-renovation.webp",
      localPath: "/images/part-2-renovation.webp",
      alt: "Modern bright apartment living and dining room after full interior renovation",
      fallbackTitle: "Flat renovation",
    },
  },
  {
    number: 9,
    id: "painting",
    name: "Flat Painting & Interior Painting Work",
    categorySlug: "painting-wallpaper",
    categoryTitle: "Painting & Wallpaper",
    shortNote:
      "Interior repainting with surface preparation, masking, primer where required, and tidy final edges.",
    image: {
      url: "/images/part-2-painting.webp",
      localPath: "/images/part-2-painting.webp",
      alt: "Freshly painted residential interior wall with paint cans and roller",
      fallbackTitle: "Flat and interior painting",
    },
  },
  {
    number: 10,
    id: "wallpaper",
    name: "Wallpaper Fixing Work & Wall Covering",
    categorySlug: "painting-wallpaper",
    categoryTitle: "Painting & Wallpaper",
    shortNote:
      "Wall covering installation with surface checks, careful pattern alignment, and clean seam finishing.",
    image: {
      url: "/images/part-2-wallpaper.webp",
      localPath: "/images/part-2-wallpaper.webp",
      alt: "Patterned boutique feature-wall wallpaper installed cleanly in a bedroom",
      fallbackTitle: "Wallpaper fixing and wall covering",
    },
  },
  {
    number: 11,
    id: "doors-carpentry",
    name: "Sliding Door, China Door, Plywood & Wooden Doors Making",
    categorySlug: "carpentry-doors",
    categoryTitle: "Carpentry & Doors",
    shortNote:
      "Made-to-measure sliding, China, plywood, and wooden doors, fitted with compatible tracks and hardware.",
    image: {
      url: "/images/part-2-sliding-door.webp",
      localPath: "/images/part-2-sliding-door.webp",
      alt: "Sliding wooden and mirror wardrobe door installation",
      fallbackTitle: "Sliding and wooden doors",
    },
  },
  {
    number: 12,
    id: "carpentry",
    name: "Carpentry Work",
    categorySlug: "carpentry-doors",
    categoryTitle: "Carpentry & Doors",
    shortNote:
      "On-site carpentry for shelves, cabinets, frames, furniture repairs, and practical apartment improvements.",
    image: {
      url: "/images/part-2-carpentry.webp",
      localPath: "/images/part-2-carpentry.webp",
      alt: "Precision plywood joinery and miters cut cleanly on a carpentry saw bench",
      fallbackTitle: "Residential and commercial carpentry",
    },
  },
  {
    number: 13,
    id: "ac-ducting",
    name: "AC Ducting Work",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Duct extensions and supply grilles coordinated with new room layouts in UAE apartments and commercial spaces.",
    image: {
      url: "/images/part-3-ac-ducting.webp",
      localPath: "/images/part-3-ac-ducting.webp",
      alt: "Insulated galvanized air-conditioning ductwork mounted along ceiling",
      fallbackTitle: "Air-conditioning ducting",
    },
  },
  {
    number: 14,
    id: "ac-service",
    name: "AC Service & Maintenance Work",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Routine cooling-system checks, filter cleaning, drain clearing, and service for homes and business premises.",
    image: {
      url: "/images/part-3-ac-service.webp",
      localPath: "/images/part-3-ac-service.webp",
      alt: "Wall-mounted split air-conditioning unit in residential room",
      fallbackTitle: "AC service and maintenance",
    },
  },
  {
    number: 15,
    id: "electrical",
    name: "Electrical Work (DB Box, Wiring & Maintenance)",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Electrical maintenance for DB boxes, wiring, switches, sockets, and lighting in occupied UAE properties.",
    image: {
      url: "/images/part-3-electrical.webp",
      localPath: "/images/part-3-electrical.webp",
      alt: "Clean interior wiring, DIN-rail relays, and circuit breakers inside an electrical distribution panel",
      fallbackTitle: "Electrical work and maintenance",
    },
  },
  {
    number: 16,
    id: "plumbing",
    name: "Plumbing Work & Sanitary Repairs",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Leak checks, tap and mixer repairs, sanitary fixture replacement, and pipework maintenance for UAE properties.",
    image: {
      url: "/images/part-3-plumbing.webp",
      localPath: "/images/part-3-plumbing.webp",
      alt: "Dual parallel plumbing manifolds with heavy-duty brass gate valves and fittings",
      fallbackTitle: "Plumbing and sanitary repairs",
    },
  },
  {
    number: 17,
    id: "cctv",
    name: "CCTV Camera Work",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Camera placement, cabling, recorder setup, and viewing configuration for residential and commercial premises.",
    image: {
      url: "/images/part-3-cctv.webp",
      localPath: "/images/part-3-cctv.webp",
      alt: "Wall-mounted CCTV security camera installed neatly with armored conduit",
      fallbackTitle: "CCTV camera installation",
    },
  },
  {
    number: 18,
    id: "maintenance",
    name: "General Maintenance & Dubai Property Care",
    categorySlug: "renovation-maintenance",
    categoryTitle: "Flat Renovation & Maintenance",
    shortNote:
      "Coordinated repair visits for apartments, villas, offices, and commercial properties across Dubai and the UAE.",
    image: {
      url: "/images/part-4-general-maint.webp",
      localPath: "/images/part-4-general-maint.webp",
      alt: "Precision cabinet joinery and steel mounting hardware assembly inside a property fit-out",
      fallbackTitle: "General maintenance and property care",
    },
  },
  {
    number: 19,
    id: "on-call-plumber",
    name: "On-Call Plumber",
    categorySlug: "renovation-maintenance",
    categoryTitle: "Flat Renovation & Maintenance",
    shortNote:
      "Plumbing callouts for leaks, taps, sanitary fixtures, shower fittings, and drain concerns across Dubai and the UAE.",
    image: {
      url: "/images/oncall-plumber.webp",
      localPath: "/images/oncall-plumber.webp",
      alt: "Modern tiled bathroom with frameless glass shower enclosure and ceramic basin mixer",
      fallbackTitle: "On-call plumbing service",
    },
  },
  {
    number: 20,
    id: "on-call-electrician",
    name: "On-Call Electrician",
    categorySlug: "renovation-maintenance",
    categoryTitle: "Flat Renovation & Maintenance",
    shortNote:
      "Electrical callouts for DB box, wiring, socket, switch, and lighting maintenance in UAE properties.",
    image: {
      url: "/images/oncall-electrician.webp",
      localPath: "/images/oncall-electrician.webp",
      alt: "Residential electrical distribution board with 40A residual-current circuit breaker",
      fallbackTitle: "On-call electrical service",
    },
  },
  {
    number: 21,
    id: "on-call-painter",
    name: "On-Call Painter",
    categorySlug: "renovation-maintenance",
    categoryTitle: "Flat Renovation & Maintenance",
    shortNote:
      "Painting callouts for apartment touch-ups, move-in preparation, and clean interior finishes.",
    image: {
      url: "/images/oncall-painter.webp",
      localPath: "/images/oncall-painter.webp",
      alt: "Extension-pole paint roller applying fresh coat on property wall",
      fallbackTitle: "On-call painting service",
    },
  },
  {
    number: 22,
    id: "on-call-carpenter",
    name: "On-Call Carpenter",
    categorySlug: "renovation-maintenance",
    categoryTitle: "Flat Renovation & Maintenance",
    shortNote:
      "Carpentry callouts for doors, shelving, partition repairs, and practical woodwork around the property.",
    image: {
      url: "/images/oncall-carpenter.webp",
      localPath: "/images/oncall-carpenter.webp",
      alt: "Precision mitered wood wall molding and stair trim carpentry finish",
      fallbackTitle: "On-call carpentry service",
    },
  },
  {
    number: 23,
    id: "heavy-duty-door-drilling",
    name: "Heavy-Duty Metal Door Frame Drilling",
    categorySlug: "carpentry-doors",
    categoryTitle: "Carpentry & Doors",
    shortNote:
      "On-site steel door frame anchoring, frame leveling, hinge mortising, and reinforced latch cutouts.",
    image: {
      url: "/images/svc-door-drilling.webp",
      localPath: "/images/svc-door-drilling.webp",
      alt: "Uniformed Raad & Barq technician in white R&B safety helmet anchoring a steel door frame with rotary hammer drill and level",
      objectPosition: "45% 38%",
    },
  },
  {
    number: 24,
    id: "fire-steel-doors",
    name: "Fire-Rated, Exit Push-Bar & Steel Door Installation",
    categorySlug: "carpentry-doors",
    categoryTitle: "Carpentry & Doors",
    shortNote:
      "Supply and fitting of fire-rated steel doors, panic push-bar exit doors, vision panels, and closers.",
    image: {
      url: "/images/svc-fire-doors.webp",
      localPath: "/images/svc-fire-doors.webp",
      alt: "Installed crimson fire-rated steel exit door with stainless push-bar, vision panel, and hydraulic closer",
    },
  },
  {
    number: 25,
    id: "ceiling-lighting-slat-wall",
    name: "Ceiling Lighting, AC Slot & Wood Slat Wall Finishing",
    categorySlug: "painting-wallpaper",
    categoryTitle: "Painting & Wallpaper",
    shortNote:
      "Gypsum soffit ceilings, linear AC slot diffusers, architectural wood slat walls, and lighting fit-outs.",
    image: {
      url: "/images/svc-ceiling-lighting.webp",
      localPath: "/images/svc-ceiling-lighting.webp",
      alt: "Modern Dubai apartment soffit ceiling with slim black linear AC slot diffusers, cove lighting, chandelier, and oak wood slat paneling",
    },
  },
  {
    number: 26,
    id: "rooftop-water-heater-ppr",
    name: "Rooftop Water Heater & PPR Piping",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Rooftop insulated cylinder and solar water heater mounting with heat-fused green PPR supply piping.",
    image: {
      url: "/images/svc-water-heater.webp",
      localPath: "/images/svc-water-heater.webp",
      alt: "Vertical white insulated rooftop water heater tank connected to green PPR piping, UV insulation wrap, and brass isolation valves in UAE",
    },
  },
  {
    number: 27,
    id: "water-pump-manifold",
    name: "Water Pump Manifold & Pressure Controller",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Domestic and rooftop pressure booster pumps, automatic controllers, non-return valves, and PPR headers.",
    image: {
      url: "/images/svc-pump-manifold.webp",
      localPath: "/images/svc-pump-manifold.webp",
      alt: "Domestic multistage booster pump station with green PPR pipe manifold, brass gate valves, gauge, and automatic controller",
    },
  },
  {
    number: 28,
    id: "water-tank-valves",
    name: "Water Tank Inlet, Float Valve & Strainer Fitting",
    categorySlug: "ac-mep-cctv",
    categoryTitle: "AC, MEP & CCTV",
    shortNote:
      "Brass float valve replacements, stainless foot strainers, dual UPVC inlet pipes, and tank float switches.",
    image: {
      url: "/images/svc-water-tank.webp",
      localPath: "/images/svc-water-tank.webp",
      alt: "Commercial UPVC tank inlet pipes, heavy-duty brass float valve, stainless foot strainer, and union fittings beside water storage tank",
    },
  },
];

export const ALL_22_SERVICES = ALL_SERVICES;

export type ServicePartId = "part-1" | "part-2" | "part-3" | "part-4";

export interface ServicePartItem {
  name: string;
  shortNote: string;
  image: ManagedImage;
  badge?: string;
}

export interface ServicePartGroup {
  id: ServicePartId;
  partLabel: string;
  title: string;
  description: string;
  items: ServicePartItem[];
}

export const SERVICE_PARTS: ServicePartGroup[] = [
  {
    id: "part-1",
    partLabel: "Part 1",
    title: "Partitions, Loft Beds & Bed Space",
    description:
      "Damage-free no-drill partitions, built-in storage dividers, room & bed-space setups, aluminum & glass partitions, and custom loft beds across Dubai & UAE.",
    items: [
      {
        name: "Partitions Making Without Drilling on the Tile and Wall",
        shortNote:
          "Tension-braced modular partitions that protect apartment floor tiles and walls with zero drilling.",
        image: {
          url: "/images/part-1-nondrill.webp",
          localPath: "/images/part-1-nondrill.webp",
          alt: "No-drill modular partition and closet divider fitted in a bedroom",
          objectPosition: "50% 35%",
        },
      },
      {
        name: "Partition Making with Storage Space",
        shortNote:
          "Custom room partitions built with integrated wardrobes, shelving, and cabinet storage.",
        image: {
          url: "/images/part-1-storage.webp",
          localPath: "/images/part-1-storage.webp",
          alt: "Apartment partition wall with integrated shelving and cabinet storage",
        },
      },
      {
        name: "Partition Remove Work",
        shortNote:
          "Clean dismantling, partition removal, and wall/tile touch-up when vacating or reconfiguring.",
        image: {
          url: "/images/part-1-remove.webp",
          localPath: "/images/part-1-remove.webp",
          alt: "Open apartment living room cleared after partition removal",
        },
      },
      {
        name: "Partition Wall Making",
        shortNote:
          "Solid gypsum and plywood partition walls built plumb for quiet, private rooms.",
        image: {
          url: "/images/part-1-wall.webp",
          localPath: "/images/part-1-wall.webp",
          alt: "Gypsum board, joint tape, and putty knives for partition wall construction",
        },
      },
      {
        name: "Partitions Room Making",
        shortNote:
          "Complete multi-room apartment partition layouts with doors, lighting, and AC airflow planning.",
        image: {
          url: "/images/part-1-room.webp",
          localPath: "/images/part-1-room.webp",
          alt: "Finished partitioned bedroom with wood slat paneling and warm lighting",
          objectPosition: "50% 30%",
        },
      },
      {
        name: "Aluminum and Glass Partitions Work",
        shortNote:
          "Modern clear or frosted tempered glass and aluminum partitions for offices and homes.",
        image: {
          url: "/images/part-1-glass.webp",
          localPath: "/images/part-1-glass.webp",
          alt: "Aluminum-framed glass partition in an office interior",
        },
      },
      {
        name: "Dubai Room Partition & Bed Space Work",
        shortNote:
          "Clean, space-efficient partitioned rooms and bed-space layouts tailored for Dubai flats.",
        image: {
          url: "/images/part-1-bedspace.webp",
          localPath: "/images/part-1-bedspace.webp",
          alt: "Partitioned room and multi-bed space setup",
        },
      },
      {
        name: "Loft Bed & Space-Saving Contractor Work",
        shortNote:
          "Custom-built loft beds with sturdy ladders, storage steps, and under-bed desk or wardrobe space.",
        image: {
          url: "/images/part-1-loftbed.webp",
          localPath: "/images/part-1-loftbed.webp",
          alt: "Solid wood bunk and loft bed structure installed in a compact room",
          objectPosition: "50% 35%",
        },
      },
    ],
  },
  {
    id: "part-2",
    partLabel: "Part 2",
    title: "Doors, Carpentry, Renovation & Finishing",
    description:
      "Custom door fabrication, bespoke carpentry, full flat renovations, interior/exterior painting, and precision wallpaper installation.",
    items: [
      {
        name: "Sliding & China Doors Making",
        shortNote:
          "Space-saving sliding doors and durable China doors fitted with smooth tracks and hardware.",
        image: {
          url: "/images/part-2-sliding-door.webp",
          localPath: "/images/part-2-sliding-door.webp",
          alt: "Sliding wooden and mirror wardrobe door installation",
        },
      },
      {
        name: "Plywood & Wooden Doors Fitting",
        shortNote:
          "Made-to-measure plywood and solid wooden doors hung plumb with locks and hinges.",
        image: {
          url: "/images/part-2-wooden-door.webp",
          localPath: "/images/part-2-wooden-door.webp",
          alt: "Custom geometric timber and frosted glass double doors fitted interior",
          objectPosition: "50% 45%",
        },
      },
      {
        name: "Carpentry Work",
        shortNote:
          "Bespoke wardrobes, oak shelving, wood framing, and custom furniture repairs across the UAE.",
        image: {
          url: "/images/part-2-carpentry.webp",
          localPath: "/images/part-2-carpentry.webp",
          alt: "Precision plywood joinery and miters cut cleanly on a carpentry saw bench",
          objectPosition: "50% 50%",
        },
      },
      {
        name: "Flat Renovation",
        shortNote:
          "Complete apartment remodeling including partitions, kitchens, bathrooms, flooring, and finishes.",
        image: {
          url: "/images/part-2-renovation.webp",
          localPath: "/images/part-2-renovation.webp",
          alt: "Modern bright apartment living and dining room after full interior renovation",
          objectPosition: "50% 45%",
        },
      },
      {
        name: "Painting Work & Flat Painting",
        shortNote:
          "Move-in / move-out flat painting and interior/exterior painting with crisp cut-lines and masking.",
        image: {
          url: "/images/part-2-painting.webp",
          localPath: "/images/part-2-painting.webp",
          alt: "Freshly painted residential interior wall with paint cans and roller",
        },
      },
      {
        name: "Wallpaper Fixing Work & Wall Paper Work",
        shortNote:
          "Precision wall preparation, pattern alignment, and bubble-free wallpaper installation.",
        image: {
          url: "/images/part-2-wallpaper.webp",
          localPath: "/images/part-2-wallpaper.webp",
          alt: "Patterned boutique feature-wall wallpaper installed cleanly in a bedroom",
        },
      },
      {
        name: "Heavy-Duty Metal Door Frame Drilling",
        shortNote:
          "Precision masonry & metal frame anchoring, hinge alignment, and lockset mortise preparation.",
        image: {
          url: "/images/svc-door-drilling.webp",
          localPath: "/images/svc-door-drilling.webp",
          alt: "Uniformed Raad & Barq technician in white R&B safety helmet anchoring a steel door frame with rotary hammer drill and level",
          objectPosition: "45% 38%",
        },
      },
      {
        name: "Fire-Rated, Exit Push-Bar & Steel Door Installation",
        shortNote:
          "Fitting of red fire-rated doors, emergency push-bar doors, vision panels, and double steel units.",
        image: {
          url: "/images/svc-fire-doors.webp",
          localPath: "/images/svc-fire-doors.webp",
          alt: "Installed crimson fire-rated steel exit door with stainless push-bar, vision panel, and hydraulic closer",
        },
      },
      {
        name: "Ceiling Lighting, AC Slot & Wood Slat Wall Finishing",
        shortNote:
          "Custom gypsum ceilings, linear AC diffusers, wood slat paneling, and LED lighting fit-outs.",
        image: {
          url: "/images/svc-ceiling-lighting.webp",
          localPath: "/images/svc-ceiling-lighting.webp",
          alt: "Modern Dubai apartment soffit ceiling with slim black linear AC slot diffusers, cove lighting, chandelier, and oak wood slat paneling",
        },
      },
    ],
  },
  {
    id: "part-3",
    partLabel: "Part 3",
    title: "AC, Electrical, Water Heaters & Security",
    description:
      "Complete MEP, water heater, pump station, and security installations including AC ducting & servicing, electrical wiring, plumbing, shower fixing, and CCTV.",
    items: [
      {
        name: "AC Ducting Work",
        shortNote:
          "Central AC ductwork extensions, linear slot diffusers, and balanced airflow for partitioned rooms.",
        image: {
          url: "/images/part-3-ac-ducting.webp",
          localPath: "/images/part-3-ac-ducting.webp",
          alt: "Insulated galvanized air-conditioning ductwork mounted along ceiling",
          objectPosition: "50% 25%",
        },
      },
      {
        name: "AC Service Work",
        shortNote:
          "Split and central AC coil washing, filter cleaning, drain line clearing, and cooling servicing.",
        image: {
          url: "/images/part-3-ac-service.webp",
          localPath: "/images/part-3-ac-service.webp",
          alt: "Wall-mounted split air-conditioning unit in residential room",
          objectPosition: "50% 30%",
        },
      },
      {
        name: "Electrical Work",
        shortNote:
          "DB board troubleshooting, sockets, switches, LED ceiling lighting, and partition room wiring.",
        image: {
          url: "/images/part-3-electrical.webp",
          localPath: "/images/part-3-electrical.webp",
          alt: "Clean interior wiring, DIN-rail relays, and circuit breakers inside an electrical distribution panel",
          objectPosition: "50% 50%",
        },
      },
      {
        name: "Plumbing Work",
        shortNote:
          "Leak repairs, water heaters, mixers, drainage clearing, and bathroom/kitchen pipework.",
        image: {
          url: "/images/part-3-plumbing.webp",
          localPath: "/images/part-3-plumbing.webp",
          alt: "Dual parallel plumbing manifolds with heavy-duty brass gate valves and fittings",
        },
      },
      {
        name: "Shower Fixing",
        shortNote:
          "Frameless glass shower enclosures, rain shower mixers, drainage, and waterproof silicone sealing.",
        image: {
          url: "/images/part-3-shower.webp",
          localPath: "/images/part-3-shower.webp",
          alt: "Framed glass shower enclosure with rain shower head and wood-tile bathroom finish",
        },
      },
      {
        name: "CCTV Camera Work",
        shortNote:
          "HD/IP security camera mounting, concealed cabling, NVR/DVR setup, and mobile app viewing.",
        image: {
          url: "/images/part-3-cctv.webp",
          localPath: "/images/part-3-cctv.webp",
          alt: "Wall-mounted CCTV security camera installed neatly with armored conduit",
          objectPosition: "50% 35%",
        },
      },
      {
        name: "Rooftop Water Heater & PPR Piping",
        shortNote:
          "Rooftop hot/cold storage tank installation, solar water heater integration, and fused PPR pipework.",
        image: {
          url: "/images/svc-water-heater.webp",
          localPath: "/images/svc-water-heater.webp",
          alt: "Vertical white insulated rooftop water heater tank connected to green PPR piping, UV insulation wrap, and brass isolation valves in UAE",
        },
      },
      {
        name: "Water Pump Manifold & Pressure Controller",
        shortNote:
          "Automatic pressure pump installation, brass gate valve manifolds, non-return valves, and PPR headers.",
        image: {
          url: "/images/svc-pump-manifold.webp",
          localPath: "/images/svc-pump-manifold.webp",
          alt: "Domestic multistage booster pump station with green PPR pipe manifold, brass gate valves, gauge, and automatic controller",
        },
      },
      {
        name: "Water Tank Inlet, Brass Float Valve & Strainer Work",
        shortNote:
          "Tank inlet piping, heavy-duty brass float valves, stainless strainers, and wired level float switches.",
        image: {
          url: "/images/svc-water-tank.webp",
          localPath: "/images/svc-water-tank.webp",
          alt: "Commercial UPVC tank inlet pipes, heavy-duty brass float valve, stainless foot strainer, and union fittings beside water storage tank",
        },
      },
    ],
  },
  {
    id: "part-4",
    partLabel: "Part 4",
    title: "Maintenance & On-Call Specialist Technicians",
    description:
      "Reliable residential and commercial maintenance across Dubai & All Over UAE, backed by fast on-call specialist trades.",
    items: [
      {
        name: "General Property Maintenance Service",
        shortNote:
          "All-in-one apartment, villa, and office technical maintenance, cabinet hinges, and fixture repairs.",
        image: {
          url: "/images/part-4-general-maint.webp",
          localPath: "/images/part-4-general-maint.webp",
          alt: "Precision cabinet joinery and steel mounting hardware assembly inside a property fit-out",
          objectPosition: "50% 50%",
        },
      },
      {
        name: "Dubai Maintenance Service",
        shortNote:
          "Fast-dispatch property maintenance across all Dubai communities and neighboring Emirates.",
        image: {
          url: "/images/part-4-dubai-maint.webp",
          localPath: "/images/part-4-dubai-maint.webp",
          alt: "Uniformed technician with R&B white safety helmet and multimeter inspecting AC thermostat and wall switch panel in a Dubai apartment",
          objectPosition: "50% 25%",
        },
      },
    ],
  },
];

export interface OnCallTrade {
  title: string;
  subtitle: string;
  description: string;
}

export const ON_CALL_TRADES: OnCallTrade[] = [
  {
    title: "Plumber Work",
    subtitle: "Plumbing & Shower Fixing",
    description:
      "Leak detection, mixer & tap replacement, shower enclosures, drain clearing, and pipework repairs across Dubai & UAE.",
  },
  {
    title: "Electrician",
    subtitle: "DB Boards, Wiring & Lighting",
    description:
      "Breaker troubleshooting, socket & switch installation, LED spotlights, and safe partition room electrical wiring.",
  },
  {
    title: "Painter",
    subtitle: "Flat & Interior/Exterior Painting",
    description:
      "Move-in / move-out flat painting, wall crack patching, primer coats, and crisp clean-edge interior finishes.",
  },
  {
    title: "Carpenter",
    subtitle: "Partitions, Doors & Loft Beds",
    description:
      "Door alignment, sliding/wooden door fitting, lock replacement, shelving, loft bed repairs, and custom woodwork.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "partitions-loft-beds",
    title: "Partitions & Loft Beds",
    shortTitle: "Partitions & Loft Beds",
    projectCategory: "Partitions & Loft Beds",
    tagline:
      "Partition Maker & Loft Bed Type Contractor — No-Drilling, Storage, Glass & Room Partitions.",
    summary:
      "Non-drill partitions on tile and wall, storage-integrated partitions, partition removal, gypsum/plywood partition walls, room & bed space setups, loft beds, and aluminum & glass partitions.",
    description:
      "Raad & Barq Technical Services L.L.C is a dedicated Partition Maker and Loft Bed Type Contractor serving Dubai and all over the UAE. We build clean, sturdy, space-maximizing room partitions—including damage-free no-drilling systems that protect floor tiles and walls, built-in storage partitions, custom loft beds, and sleek aluminum & glass dividers.",
    timeline: "1 – 4 Days (Scope Dependent)",
    priceRangeHint: "Custom Site Visit & Quote",
    estimatorBaseMin: 0,
    estimatorBaseMax: 0,
    image: {
      url: "/images/cat-partitions-loft.webp",
      localPath: "/images/cat-partitions-loft.webp",
      alt: "Executive UAE partitioned apartment bedroom featuring matte white built-in wardrobe wall, wood study desk, slatted shelving, and recessed LED ceiling",
      fallbackTitle: "Partitions room and loft bed making",
    },
    deliverables: [
      "Non-Drill Partition Making (Tile & Wall Safe)",
      "Partition Making with Storage Space",
      "Partition Removal & Modification Work",
      "Partition Wall Making",
      "Partitions Room Making",
      "Dubai Room Partition & Bed Space Setup",
      "Loft Bed Making & Custom Loft Structures",
      "Aluminum & Glass Partitions Work",
    ],
    idealFor: [
      "Tenants & landlords needing zero-drill partitions that protect tiles and walls",
      "Apartments maximizing space with custom loft beds and built-in wardrobes",
      "Offices & clinics requiring clean aluminum and glass partition rooms",
    ],
    processSteps: [
      {
        step: "01",
        title: "On-Site Measurement",
        description:
          "We measure ceiling height, AC airflow, door clearance, and tile/wall surfaces anywhere in Dubai & UAE.",
      },
      {
        step: "02",
        title: "Layout & Material Selection",
        description:
          "Choose no-drill pressure systems, gypsum/plywood walls, storage units, loft beds, or aluminum & glass.",
      },
      {
        step: "03",
        title: "Clean Installation",
        description:
          "Our carpenters and technicians install your partition, loft bed, and door hardware with minimal dust.",
      },
      {
        step: "04",
        title: "Lighting, AC & Handover",
        description:
          "Optional electrical sockets, LED lighting, and AC ducting adjustments completed before final handover.",
      },
    ],
    faqs: [
      {
        id: "partition-no-drill",
        category: "Partitions & Loft Beds",
        question: "Can you install partitions without drilling into floor tiles or walls?",
        leadAnswer:
          "Yes — Non-Drill Partition Making is one of our core specialties across Dubai and the UAE.",
        details:
          "We use non-invasive framing and tension-braced support methods that keep your apartment tiles and walls intact, making future removal clean.",
      },
      {
        id: "partition-loft-bed",
        category: "Partitions & Loft Beds",
        question: "Do you build loft bed type setups and partitions with storage space?",
        leadAnswer:
          "Yes, we custom-build loft beds, bed-space partitions, and partitions with integrated shelves and wardrobes.",
        details:
          "Every unit is tailored to your room dimensions for privacy, comfort, and practical storage.",
      },
    ],
  },
  {
    slug: "carpentry-doors",
    title: "Carpentry & Doors Making",
    shortTitle: "Carpentry & Doors",
    projectCategory: "Carpentry & Doors",
    tagline:
      "Sliding Door, China Door, Plywood & Wooden Doors Making plus Custom Carpentry & Woodwork.",
    summary:
      "Precision door fabrication and installation—sliding doors, China doors, plywood & solid wooden doors—alongside bespoke carpentry, shelving, and custom woodwork.",
    description:
      "From smooth-gliding sliding doors that save floor space to durable China doors, plywood doors, and solid wooden doors, our carpentry team fabricates and fits every frame with tight alignment and reliable locks. We also handle custom cabinetry, loft bed framing, shelving, and woodwork repairs across Dubai and all over the UAE.",
    timeline: "1 – 3 Days",
    priceRangeHint: "Custom Fit & Hardware Included",
    estimatorBaseMin: 0,
    estimatorBaseMax: 0,
    image: {
      url: "/images/cat-carpentry-doors.webp",
      localPath: "/images/cat-carpentry-doors.webp",
      alt: "Fitted paneled white wooden double interior doors with brushed hardware and timber flooring",
      fallbackTitle: "Sliding and wooden door carpentry",
      objectPosition: "50% 45%",
    },
    deliverables: [
      "Sliding Door, China Door, Plywood & Wooden Doors Making",
      "Heavy-Duty Metal Door Frame Drilling & Fire-Rated Steel Doors",
      "Exit Push-Bar Doors, Vision Panels & Hydraulic Door Closers",
      "Carpentry & Custom Woodwork (shelving, wardrobes & cabinetry)",
      "Heavy-duty tracks, hinges, handles & privacy locksets",
      "Loft bed frames, ladders & under-bed storage cabinets",
    ],
    idealFor: [
      "Partitioned rooms needing quiet, space-saving sliding or hinged doors",
      "Apartments & villas upgrading worn doors, locks, and wardrobes",
      "Commercial spaces requiring custom desks, counters, or shelving",
    ],
    processSteps: [
      {
        step: "01",
        title: "Doorway & Space Check",
        description:
          "Verify opening width, wall thickness, track clearance, and lock requirements.",
      },
      {
        step: "02",
        title: "Door Type & Finish Choice",
        description:
          "Select sliding, China door, plywood, or solid wood with matching hardware.",
      },
      {
        step: "03",
        title: "Precision Fabrication & Fit",
        description:
          "Cut, plane, hang, and align doors and frames for smooth, quiet operation.",
      },
      {
        step: "04",
        title: "Hardware Test & Cleanup",
        description:
          "Test latches, rollers, and hinges and leave the workspace spotless.",
      },
    ],
    faqs: [
      {
        id: "doors-types",
        category: "Partitions & Loft Beds",
        question: "What types of doors do you make and install?",
        leadAnswer:
          "We supply and install Sliding Doors, China Doors, Plywood Doors, and Wooden Doors.",
        details:
          "We fit doors for both new partition rooms and existing apartment/office doorways, complete with tracks, hinges, and locks.",
      },
    ],
  },
  {
    slug: "painting-wallpaper",
    title: "Painting & Wallpaper Work",
    shortTitle: "Painting & Wallpaper",
    projectCategory: "Painting & Wallpaper",
    tagline:
      "Flat Painting, Interior/Exterior Painting Work & Wallpaper Fixing Installation.",
    summary:
      "Crisp interior and exterior painting, move-in/move-out flat painting, and bubble-free wallpaper fixing and wall installation across Dubai & UAE.",
    description:
      "Refresh your apartment, villa, office, or newly partitioned room with smooth, low-odor painting and precision wallpaper installation. Our crew protects floors and furniture, repairs cracks and nail holes, applies proper primer, and delivers clean cut-lines for Flat Painting and Wallpaper Fixing & Wall Installation Work.",
    timeline: "1 – 3 Days",
    priceRangeHint: "Custom Site Visit & Quote",
    estimatorBaseMin: 0,
    estimatorBaseMax: 0,
    image: {
      url: "/images/cat-painting-wallpaper.webp",
      localPath: "/images/cat-painting-wallpaper.webp",
      alt: "Raad & Barq painters in branded safety vests and hard hats rolling neutral interior paint in a Dubai flat",
      fallbackTitle: "Flat painting and wallpaper work",
      objectPosition: "55% 22%",
    },
    deliverables: [
      "Flat Painting & Interior/Exterior Painting Work",
      "Wallpaper Fixing & Wall Installation Work",
      "Crack filling, putty skimming, sanding & primer coat",
      "Move-in / move-out full apartment repaints",
      "Feature wall murals and textured vinyl installation",
      "Full floor masking & post-job cleanup",
    ],
    idealFor: [
      "Tenants preparing for move-out handover in Dubai & UAE",
      "Homeowners refreshing flats and villas before moving in",
      "Partitioned rooms needing clean paint or feature wallpaper",
    ],
    processSteps: [
      {
        step: "01",
        title: "Surface Inspection",
        description:
          "Check wall condition, cracks, and paint color or wallpaper selection.",
      },
      {
        step: "02",
        title: "Masking & Wall Prep",
        description:
          "Cover floors and furniture, fill holes, sand smooth, and apply primer.",
      },
      {
        step: "03",
        title: "Painting or Wallpaper Application",
        description:
          "Apply uniform coats or align wallpaper seams with precision.",
      },
      {
        step: "04",
        title: "Final Touch-Up & Handover",
        description:
          "Remove masking tape cleanly and inspect under full room lighting.",
      },
    ],
    faqs: [
      {
        id: "flat-painting-time",
        category: "Renovation & Painting",
        question: "How fast can you complete a full flat painting in Dubai?",
        leadAnswer:
          "Most studios and 1-bedroom flats are completed in 1 to 2 days, with 2–3 bedroom flats taking 2 to 3 days.",
        details:
          "We use fast-drying, low-odor interior paints and protect all floors, switches, and fixtures.",
      },
    ],
  },
  {
    slug: "ac-mep-cctv",
    title: "AC, Electrical, Plumbing & CCTV",
    shortTitle: "AC, MEP & CCTV",
    projectCategory: "AC, MEP & CCTV",
    tagline:
      "AC Ducting & Service, Electrical, Plumbing, Shower Fixing & CCTV Camera Work.",
    summary:
      "Certified technical execution for AC ducting and servicing, electrical wiring and DB boards, plumbing and shower fixing, and CCTV camera installation.",
    description:
      "When you partition a room or renovate a flat, reliable MEP and security systems matter just as much as the walls. Raad & Barq Technical Services L.L.C provides complete AC Ducting Work, AC Service & Maintenance Work, Electrical Work, Plumbing Work & Shower Fixing, and CCTV Camera Work—coordinated under one roof across Dubai & UAE.",
    timeline: "Same-Day – 3 Days",
    priceRangeHint: "Custom Site Visit & Quote",
    estimatorBaseMin: 0,
    estimatorBaseMax: 0,
    image: {
      url: "/images/cat-ac-mep-cctv.webp",
      localPath: "/images/cat-ac-mep-cctv.webp",
      alt: "Raad & Barq MEP technicians in branded safety vests and hard hats inspecting ceiling AC ducting and electrical distribution panel in a Dubai apartment",
      fallbackTitle: "AC, electrical, plumbing, shower, and CCTV work",
      objectPosition: "52% 22%",
    },
    deliverables: [
      "AC Ducting Work (split vents, extensions & airflow balancing)",
      "AC Service & Maintenance Work (coil wash, filter cleaning & drain clearing)",
      "Rooftop Water Heater & Insulated Heat-Fused PPR Piping",
      "Water Pump Manifold, Booster Pump & Automatic Pressure Controller",
      "Water Tank Inlet, Brass Float Valve & Foot Strainer Work",
      "Electrical Work (DB board, sockets, switches, LED lighting & wiring)",
      "Plumbing Work, Shower Fixing & Bathroom Enclosures",
      "CCTV Camera Work (HD/IP cameras, cabling, NVR/DVR & mobile viewing)",
    ],
    idealFor: [
      "Partitioned apartments needing cool AC airflow and dedicated power sockets",
      "Homes & shops needing CCTV security cameras with remote phone access",
      "Bathrooms requiring leak-free shower fixing and plumbing upgrades",
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical Diagnosis",
        description:
          "Inspect AC ducts, electrical load, plumbing lines, or CCTV camera angles.",
      },
      {
        step: "02",
        title: "Upfront Scope Confirmation",
        description:
          "Agree on materials, fixtures, and work plan before execution.",
      },
      {
        step: "03",
        title: "Safe Installation & Repair",
        description:
          "Execute ducting, wiring, plumbing, shower fixing, or CCTV mounting cleanly.",
      },
      {
        step: "04",
        title: "Testing & Verification",
        description:
          "Verify cooling airflow, circuit safety, water pressure, and camera feeds.",
      },
    ],
    faqs: [
      {
        id: "ac-partition-ducting",
        category: "Maintenance & MEP",
        question: "Can you extend AC ducting into newly built partition rooms?",
        leadAnswer:
          "Yes — we regularly perform AC Ducting Work so every partitioned room gets balanced cooling.",
        details:
          "We route insulated ducting neatly through ceiling bulkheads and install adjustable supply grilles.",
      },
    ],
  },
  {
    slug: "renovation-maintenance",
    title: "Flat Renovation & Maintenance",
    shortTitle: "Renovation & Maintenance",
    projectCategory: "Flat Renovation & Maintenance",
    tagline:
      "Complete Flat Renovation & General Dubai Property Maintenance Service.",
    summary:
      "Turnkey apartment remodeling, kitchen and bath refreshes, and reliable on-call property maintenance services across Dubai and all over the UAE.",
    description:
      "Whether you are upgrading an entire apartment or need dependable ongoing property upkeep, Raad & Barq Technical Services L.L.C delivers Flat Renovation and General Maintenance & Dubai Property Maintenance Service with one coordinated team. We handle partitions, carpentry, tiling, shower fixing, painting, electrical, plumbing, and AC servicing without subcontractor delays.",
    timeline: "1 Day – 3 Weeks",
    priceRangeHint: "Custom Site Visit & Quote",
    estimatorBaseMin: 0,
    estimatorBaseMax: 0,
    image: {
      url: "/images/cat-renovation-maint.webp",
      localPath: "/images/cat-renovation-maint.webp",
      alt: "Kitchen counter and cabinetry installation during flat renovation",
      fallbackTitle: "Flat renovation and property maintenance",
    },
    deliverables: [
      "Flat Renovation (full interior refresh, partitions, ceilings & flooring)",
      "General Maintenance & Dubai Property Maintenance Service",
      "Bathroom & Shower Fixing upgrades with waterproof sealing",
      "Kitchen cabinetry, countertops, plumbing & electrical updates",
      "Post-tenancy restoration, partition removal & full flat painting",
    ],
    idealFor: [
      "Landlords & property managers turning over flats quickly between tenants",
      "Families renovating apartments and villas across Dubai & UAE",
      "Offices & shops needing one reliable contractor for all maintenance",
    ],
    processSteps: [
      {
        step: "01",
        title: "Walkthrough & Checklist",
        description:
          "Review every room, repair item, and upgrade goal on site.",
      },
      {
        step: "02",
        title: "Itemized Scope & Schedule",
        description:
          "Confirm timeline, materials, and quote directly via WhatsApp or phone.",
      },
      {
        step: "03",
        title: "Multi-Trade Execution",
        description:
          "Carpenters, painters, electricians, plumbers, and AC techs work in sequence.",
      },
      {
        step: "04",
        title: "Quality Check & Handover",
        description:
          "Final inspection of every fixture, paint line, door, and utility.",
      },
    ],
    faqs: [
      {
        id: "uae-coverage",
        category: "Quotes & Coverage",
        question: "Do you only work in Dubai, or across all Emirates?",
        leadAnswer:
          "We are based in Dubai and serve Dubai & All Over UAE.",
        details:
          "WhatsApp or call +971 52 709 1100 or +971 54 762 0168 to schedule a site visit anywhere in Dubai, Sharjah, Abu Dhabi, Ajman, and neighboring Emirates.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [];

export const ARCHIVE_PROJECTS: ProjectItem[] = [];

export const PROCESS_STEPS = [
  {
    number: "01",
    step: "01",
    title: "WhatsApp or Call for Site Visit",
    subtitle: "+971 52 709 1100 • +971 54 762 0168",
    description:
      "Message us on WhatsApp or call directly. We schedule a prompt site visit anywhere in Dubai or across the UAE to measure your space and review your requirements.",
    deliverables: [
      "Fast site visit across Dubai & All Over UAE",
      "Room measurements, tile/wall check & AC/electrical review",
      "Clear custom quote with zero hidden fees",
    ],
  },
  {
    number: "02",
    step: "02",
    title: "Layout, Material & Door Selection",
    subtitle: "Partitions, Loft Beds, Doors & Finishes",
    description:
      "Choose between non-drill partitions, storage partitions, gypsum/plywood walls, aluminum & glass, sliding or China/wooden doors, and paint or wallpaper options.",
    deliverables: [
      "Non-drilling protection options for rented apartments",
      "Custom storage, loft bed & door hardware planning",
      "Upfront timeline confirmation",
    ],
  },
  {
    number: "03",
    step: "03",
    title: "Skilled Multi-Trade Execution",
    subtitle: "Carpenters, Painters, AC, Electrical & Plumbing",
    description:
      "Our in-house technical crew handles partitions, carpentry, AC ducting, electrical sockets, plumbing, shower fixing, CCTV, and painting in one coordinated workflow.",
    deliverables: [
      "Clean, dust-controlled installation",
      "Floor and furniture masking before painting or work",
      "Coordinated MEP, AC & CCTV setup",
    ],
  },
  {
    number: "04",
    step: "04",
    title: "Inspection, Cleanup & Handover",
    subtitle: "Ready for Immediate Move-In or Use",
    description:
      "We test every door lock, light switch, AC vent, shower mixer, and CCTV camera feed, clean the work area thoroughly, and hand over your upgraded space.",
    deliverables: [
      "Full functional check of doors, AC, plumbing & lights",
      "Thorough post-work cleanup",
      "Ongoing Dubai & UAE maintenance support whenever needed",
    ],
  },
] as const;

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    id: "dubai",
    city: "Dubai",
    state: "UAE",
    region: "Primary Hub — Dubai & All Communities",
    isHeadquarters: true,
    headline: "Partition Maker, Loft Bed Contractor & Maintenance in Dubai",
    description:
      "Fast-response partition making (including non-drill tile & wall systems), loft bed setups, flat renovation, flat painting, AC ducting/service, plumbing, electrical, shower fixing, and CCTV work across all Dubai neighborhoods.",
    localFocus:
      "Deira, Al Rigga, Bur Dubai, Al Barsha, JLT, Dubai Marina, Business Bay, Discovery Gardens & International City.",
    popularProjects: [
      "Non-Drill Partition Making (Tile & Wall Safe)",
      "Dubai Room Partition & Bed Space Setup",
      "Flat Renovation, Painting & Maintenance",
    ],
    nearbyCommunities: [
      "Deira",
      "Bur Dubai",
      "Al Barsha",
      "Business Bay",
      "JLT",
      "Dubai Marina",
    ],
    image: {
      url: "/images/area-dubai.webp",
      localPath: "/images/area-dubai.webp",
      alt: "Dubai skyline and Burj Khalifa residential towers",
    },
  },
  {
    id: "sharjah",
    city: "Sharjah",
    state: "UAE",
    region: "Northern Emirates",
    headline: "Partitions, Carpentry, Painting & Maintenance in Sharjah",
    description:
      "Custom apartment partitions with storage, sliding & wooden doors, loft bed contracting, flat painting, and full MEP maintenance across Sharjah.",
    localFocus: "Al Nahda, Al Majaz, Al Qasimia, Muwaileh & Rolla.",
    popularProjects: [
      "Partition Making with Storage Space",
      "Sliding Door, China Door, Plywood & Wooden Doors Making",
      "Flat Painting & Wallpaper Fixing",
    ],
    nearbyCommunities: ["Al Nahda", "Al Majaz", "Al Qasimia", "Muwaileh"],
    image: {
      url: "/images/area-sharjah.webp",
      localPath: "/images/area-sharjah.webp",
      alt: "Sharjah city skyline and residential waterfront",
    },
  },
  {
    id: "abu-dhabi",
    city: "Abu Dhabi",
    state: "UAE",
    region: "Capital Region",
    headline: "Technical Contracting, Glass Partitions & Renovations in Abu Dhabi",
    description:
      "Scheduled flat renovations, aluminum & glass partitions, CCTV camera systems, AC ducting, and interior painting across Abu Dhabi.",
    localFocus:
      "Al Reem Island, Khalifa City, Mussafah, Al Khalidiyah & Corniche.",
    popularProjects: [
      "Aluminum & Glass Partitions Work",
      "Flat Renovation & Shower Fixing",
      "CCTV Camera Work & Electrical Work",
    ],
    nearbyCommunities: [
      "Al Reem Island",
      "Khalifa City",
      "Al Khalidiyah",
      "Mussafah",
    ],
    image: {
      url: "/images/area-abudhabi.webp",
      localPath: "/images/area-abudhabi.webp",
      alt: "Abu Dhabi Corniche and residential towers",
    },
  },
  {
    id: "ajman",
    city: "Ajman",
    state: "UAE",
    region: "Northern Emirates",
    headline: "Room Partitions, Doors & Maintenance in Ajman",
    description:
      "Fast, reliable partition wall making, partition removal, AC servicing, plumbing, and flat painting for apartments and villas in Ajman.",
    localFocus: "Al Nuaimiya, Al Rashidiya, Corniche & Emirates City.",
    popularProjects: [
      "Partition Wall Making & Partition Removal",
      "AC Service & Plumbing Work",
      "Flat Painting",
    ],
    nearbyCommunities: ["Al Nuaimiya", "Al Rashidiya", "Ajman Corniche"],
    image: {
      url: "/images/area-ajman.webp",
      localPath: "/images/area-ajman.webp",
      alt: "Aerial view of Ajman waterfront creek, Corniche coast, and residential districts in UAE",
    },
  },
  {
    id: "all-uae",
    city: "All Over UAE",
    state: "UAE",
    region: "Nationwide Coverage",
    headline: "Complete Technical Services Across All Emirates",
    description:
      "Whether your project is in Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Fujairah, or Umm Al Quwain, Raad & Barq Technical Services L.L.C brings all services directly to your site.",
    localFocus:
      "Residential apartments, shared accommodations, villas, offices, clinics & retail shops.",
    popularProjects: [
      "Loft Bed Making & Room Partition Contracting",
      "Complete Flat Renovation & Maintenance",
      "AC, Electrical, Plumbing & CCTV Installation",
    ],
    nearbyCommunities: [
      "Dubai",
      "Sharjah",
      "Abu Dhabi",
      "Ajman",
      "RAK",
      "Fujairah",
    ],
    image: {
      url: "/images/area-all-uae.webp",
      localPath: "/images/area-all-uae.webp",
      alt: "Dubai Marina high-rise residential towers across the UAE",
    },
  },
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: "faq-no-drill",
    category: "Partitions & Loft Beds",
    question: "How do you make partitions without drilling on the tile and wall?",
    leadAnswer:
      "We use specialized non-invasive, tension-braced framing and high-density protective pads that lock the partition firmly without drilling into floor tiles or concrete walls.",
    details:
      "Ideal for rented flats and apartments in Dubai and across the UAE where building management or landlords require zero-damage installations.",
  },
  {
    id: "faq-loft-storage",
    category: "Partitions & Loft Beds",
    question: "Can you include storage space or custom loft beds in room partitions?",
    leadAnswer:
      "Yes — we specialize in Partition Making with Storage Space as well as custom Loft Bed Making and full bed-space fit-outs.",
    details:
      "Every setup can integrate built-in wardrobes, bookshelf dividers, sturdy safety guardrails, storage stairs/ladders, and under-bed desk space tailored to your ceiling height.",
  },
  {
    id: "faq-timelines",
    category: "Partitions & Loft Beds",
    question: "How long do partition making, loft beds, or flat painting take?",
    leadAnswer:
      "Most single room partitions, door fittings, or studio flat repaints take 1 day; multi-room partitions with loft beds, storage, and MEP typically take 1 to 4 days.",
    details:
      "We confirm exact fabrication and installation schedules upfront before starting work.",
  },
  {
    id: "faq-partition-remove",
    category: "Partitions & Loft Beds",
    question: "Do you also handle Partition Removal & move-out handover work?",
    leadAnswer:
      "Yes — our Partition Remove Work cleanly dismantles existing dividers, doors, and temporary wiring without leaving debris or wall scars.",
    details:
      "We also offer move-out Flat Painting and minor plaster touch-ups so landlords and property managers sign off inspection immediately.",
  },
  {
    id: "faq-doors-types",
    category: "Partitions & Loft Beds",
    question: "What types of doors do you fabricate and install?",
    leadAnswer:
      "We build and fit Sliding Doors, China Doors, Plywood Doors, and Solid Wooden Doors complete with smooth rails, mortise locks, hinges, and door closers.",
    details:
      "Custom-fitted for both new room partitions and existing apartment or villa doorways.",
  },
  {
    id: "faq-all-trades",
    category: "Maintenance & MEP",
    question: "Do you handle AC ducting, electrical, plumbing, shower fixing, and CCTV?",
    leadAnswer:
      "Yes — our in-house technicians execute AC Ducting Work, AC Service & Maintenance Work, Electrical Work (DB box & sockets), Plumbing & Shower Fixing, and CCTV Camera Work.",
    details:
      "Coordinating MEP and cooling vents alongside partitions ensures quiet ventilation, safe power access, and single-contractor accountability.",
  },
  {
    id: "faq-on-call",
    category: "Maintenance & MEP",
    question: "Can I call out a single specialist trade for urgent repairs?",
    leadAnswer:
      "Yes — we maintain dedicated On-Call Specialist Trades for Plumber Work, Electrician, Painter, and Carpenter tasks across Dubai and neighboring Emirates.",
    details:
      "Call +971 52 709 1100 or +971 54 762 0168 for same-day or next-day technician dispatch.",
  },
  {
    id: "faq-wallpaper",
    category: "Renovation & Painting",
    question: "Do you supply or fix Wallpaper in Dubai flats alongside Painting Work?",
    leadAnswer:
      "Yes — we provide complete Wallpaper Fixing Work, Wallpaper Installation, Painting Work, and Flat Painting across Dubai and the UAE.",
    details:
      "We prepare the wall surface properly with putty and primer before aligning seams cleanly or refreshing rooms before tenancy move-in and move-out.",
  },
  {
    id: "faq-alu-glass",
    category: "Partitions & Loft Beds",
    question: "When should I choose Aluminium & Glass Partitions vs Solid Room Partitions?",
    leadAnswer:
      "Choose Aluminum and Glass Partitions when you want natural daylight and an office or studio division, and solid room partitions for maximum bedroom privacy and acoustic separation.",
    details:
      "We fabricate both Aluminum And Glass Partitions Work and custom timber/board room partitions sized to your flat or commercial layout.",
  },
  {
    id: "faq-cctv",
    category: "Maintenance & MEP",
    question: "What does your CCTV Camera Work include for homes, offices, and buildings?",
    leadAnswer:
      "Our technicians handle camera mounting, concealed cabling, DVR/NVR setup, and mobile viewing configuration across apartments, villas, shops, and offices.",
    details:
      "Available as a standalone callout or combined with Electrical Work and Partition Room Making across Dubai and neighboring Emirates.",
  },
  {
    id: "faq-contact-uae",
    category: "Quotes & Coverage",
    question: "How can I get a fast WhatsApp photo/video quote or book a UAE site visit?",
    leadAnswer:
      "Send room photos, dimensions, or a short video via WhatsApp to +971 52 709 1100, or call +971 54 762 0168.",
    details:
      "Operating Sat–Thu 8:00 AM – 8:00 PM across Dubai, Sharjah, Abu Dhabi, Ajman, and all Emirates with free on-site assessment.",
  },
];
