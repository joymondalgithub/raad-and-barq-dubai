export interface RecentMediaItem {
  id: string;
  title: string;
  category: string;
  type: "image" | "video";
  src: string;
  thumbnailSrc?: string;
  poster?: string;
  duration?: string;
  alt: string;
  objectPosition?: string;
}

export interface BeforeAfterPair {
  id: string;
  code: string;
  title: string;
  summary: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  fit?: "cover" | "contain";
}

export const FEATURED_RECENT_ITEMS: RecentMediaItem[] = [
  {
    id: "recent-01",
    title: "Rooftop Water Heater & PPR Piping",
    category: "Plumbing / Water Heater",
    type: "image",
    src: "/images/recent/project-11.webp",
    thumbnailSrc: "/images/recent/thumbs/project-11.webp",
    alt: "Rooftop water heater tank and green PPR piping installation in UAE",
  },
  {
    id: "recent-02",
    title: "Heavy-Duty Metal Door Frame Drilling",
    category: "Door Fitting",
    type: "image",
    src: "/images/recent/project-01.webp",
    thumbnailSrc: "/images/recent/thumbs/project-01.webp",
    alt: "Technician drilling a heavy-duty metal door frame on site",
  },
  {
    id: "recent-03",
    title: "Fire-Rated Steel Door Installation",
    category: "Fire Door",
    type: "image",
    src: "/images/recent/project-03.webp",
    thumbnailSrc: "/images/recent/thumbs/project-03.webp",
    alt: "Red fire-rated steel door installation with protective wrap and closer",
  },
  {
    id: "recent-04",
    title: "Water Pump Manifold & Pressure Controller",
    category: "Pump Station",
    type: "image",
    src: "/images/recent/project-14.webp",
    thumbnailSrc: "/images/recent/thumbs/project-14.webp",
    alt: "Water pump manifold with green PPR piping, Grundfos controller, and brass gate valves",
  },
  {
    id: "recent-05",
    title: "Steel Door Frame & Threshold Setup",
    category: "Door Installation",
    type: "image",
    src: "/images/recent/project-10.webp",
    thumbnailSrc: "/images/recent/thumbs/project-10.webp",
    alt: "Open steel door unit and dark frame mounted on paver threshold",
  },
  {
    id: "recent-06",
    title: "Exit Push-Bar Emergency Door Setup",
    category: "Metalwork",
    type: "image",
    src: "/images/recent/project-06.webp",
    thumbnailSrc: "/images/recent/thumbs/project-06.webp",
    alt: "Emergency exit push-bar door installation with vision panel",
  },
  {
    id: "recent-07",
    title: "Ceiling Lighting & Wood Slat Wall Finish",
    category: "Interior Finishing",
    type: "image",
    src: "/images/recent/project-18.webp",
    thumbnailSrc: "/images/recent/thumbs/project-18.webp",
    alt: "Installed modern ceiling chandelier, backlit wood slat wall, and AC slot diffuser",
  },
  {
    id: "recent-08",
    title: "Protective-Wrapped Double Steel Door",
    category: "Doors & Finishing",
    type: "image",
    src: "/images/recent/project-05.webp",
    thumbnailSrc: "/images/recent/thumbs/project-05.webp",
    alt: "Protective-wrapped white double steel door unit with closer installed on site",
  },
  {
    id: "recent-09",
    title: "Apartment Ceiling, AC Slot & Chandelier Finish",
    category: "Interior Finishing",
    type: "image",
    src: "/images/recent/project-20.webp",
    thumbnailSrc: "/images/recent/thumbs/project-20.webp",
    alt: "Finished apartment ceiling lighting, AC slot diffuser, and corner CCTV camera",
  },
];

export const EXTRA_RECENT_ITEMS: RecentMediaItem[] = [
  {
    id: "recent-10",
    title: "Double Door Frame & Latch Inspection",
    category: "Door Fitting",
    type: "image",
    src: "/images/recent/project-07.webp",
    thumbnailSrc: "/images/recent/thumbs/project-07.webp",
    alt: "Technician inspecting white double door frame and latch alignment",
  },
  {
    id: "recent-11",
    title: "Steel Vision-Panel Door Installation",
    category: "Fire Door",
    type: "image",
    src: "/images/recent/project-08.webp",
    thumbnailSrc: "/images/recent/thumbs/project-08.webp",
    alt: "Protective-wrapped vision-panel steel door on site",
  },
  {
    id: "recent-12",
    title: "Heavy-Duty Grey Steel Door Unit",
    category: "Metalwork",
    type: "image",
    src: "/images/recent/project-09.webp",
    thumbnailSrc: "/images/recent/thumbs/project-09.webp",
    alt: "Grey steel door unit fitted and wrapped for protection",
  },
  {
    id: "recent-13",
    title: "Water Tank Inlet & Float Switch Setup",
    category: "Plumbing / Water Tank",
    type: "image",
    src: "/images/recent/project-13.webp",
    thumbnailSrc: "/images/recent/thumbs/project-13.webp",
    alt: "Interior of water storage tank showing dual UPVC pipes and float switch",
  },
  {
    id: "recent-14",
    title: "Brass Float Valve & Foot Strainer Prep",
    category: "Plumbing Work",
    type: "image",
    src: "/images/recent/project-15.webp",
    thumbnailSrc: "/images/recent/thumbs/project-15.webp",
    alt: "Brass float valve, stainless foot strainer, and UPVC pipe assembly on site",
  },
  {
    id: "recent-15",
    title: "On-Site Plumbing Union & Valve Pit Tour",
    category: "Video Tour",
    type: "video",
    src: "/videos/recent-worksite-tour.mp4",
    duration: "Worksite Video",
    alt: "Client worksite video tour showing UPVC union and valve pit fitting by Raad & Barq Technical Services L.L.C",
  },
  {
    id: "recent-16",
    title: "Rooftop Solar Thermal & Insulated Piping Setup",
    category: "Solar & MEP Piping",
    type: "image",
    src: "/images/recent/project-19.webp",
    thumbnailSrc: "/images/recent/thumbs/project-19.webp",
    objectPosition: "62% 28%",
    alt: "Raad & Barq technician inspecting rooftop solar thermal water heater and insulated PPR pipework in UAE",
  },
];

export const ALL_RECENT_ITEMS: RecentMediaItem[] = [
  ...FEATURED_RECENT_ITEMS,
  ...EXTRA_RECENT_ITEMS,
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: "ba-01",
    code: "01",
    title: "Bathroom Waterproofing & Shower Tiling",
    summary:
      "Progressed from stripped floor substrate and lower-wall waterproofing prep to a fully tiled and grouted shower enclosure.",
    beforeSrc: "/images/before-after/ba-01-before.webp",
    afterSrc: "/images/before-after/ba-01-after.webp",
    beforeAlt: "Before: De-floored shower pan and lower wall substrate preparation",
    afterAlt: "After: Completed mosaic tile shower wall and floor with sealed grout lines",
    fit: "cover",
  },
  {
    id: "ba-02",
    code: "02",
    title: "Residential DB Electrical Panel Upgrade",
    summary:
      "Transformed an open, exposed wall breaker recess into a neatly wired, labeled residential distribution board with circuit breakers.",
    beforeSrc: "/images/before-after/ba-02-before.webp",
    afterSrc: "/images/before-after/ba-02-after.webp",
    beforeAlt: "Before: Open electrical distribution cutout with exposed wiring",
    afterAlt: "After: Cleanly wired residential DB breaker panel with organized circuits",
    fit: "cover",
  },
  {
    id: "ba-03",
    code: "03",
    title: "Kitchen Rough-In Preparation to Finished Cabinetry",
    summary:
      "Progressed from bare taped drywall, chalk layout lines, and rough copper plumbing stub-outs in the exact same room to a complete bright fitted kitchen.",
    beforeSrc: "/images/before-after/ba-03-before.webp",
    afterSrc: "/images/before-after/ba-03-after.webp",
    beforeAlt: "Before: Bare skimmed gypsum wall with chalk layout lines, capped plumbing stub-outs, and rough electrical boxes",
    afterAlt: "After: Completed bright residential kitchen cabinetry with timber countertops, sink, appliances, and clean wall finishes",
    fit: "cover",
  },
  {
    id: "ba-04",
    code: "04",
    title: "Metal Stud Partition Framing to Finished Corridor & Doors",
    summary:
      "Transformed an unfinished galvanized steel stud partition corridor and rough doorway framing into cleanly plastered gypsum walls, ceiling lights, and fitted wood doors.",
    beforeSrc: "/images/before-after/ba-04-before.webp",
    afterSrc: "/images/before-after/ba-04-after.webp",
    beforeAlt: "Before: Galvanized steel stud partition wall framing, laser line, and rough doorway aperture",
    afterAlt: "After: Finished plastered corridor partition wall, ceiling LED panels, and fitted wooden interior doors",
    fit: "cover",
  },
];
