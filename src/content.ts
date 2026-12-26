import { categories } from "./data";
import type { IconName } from "./ui";

// Section content for the home page. Product families and FAQs live in data.ts.
// Image values are file names in public/images (see IMAGE-SOURCES.md).

const imageOf = (id: string) => categories.find(c => c.id === id)!.image;

export const heroSlides = [
  { image: "evening-house", label: "Homes & villas", alt: "Contemporary house lit at dusk, with slim-framed glazing opening to the garden" },
  { image: "glazed-living", label: "Full-height glazing", alt: "Full-height black-framed glazing looking out to a terrace and pool" },
  { image: "studio", label: "Workplaces", alt: "Meeting table in a studio surrounded by black-framed windows" },
  { image: "towers", label: "Façades", alt: "Glass and aluminium office towers seen from street level" }
];

export const about = [
  { image: "villa", alt: "Modern villa with large aluminium-framed sliding openings beside a pool", caption: "Large framed openings" },
  { image: imageOf("furniture"), alt: categories.find(c => c.id === "furniture")!.imageAlt, caption: "Fitted storage and interior glazing" }
];

export const divisions = [
  { name: "Architectural systems", text: "Windows, doors and façades that shape the building envelope.", image: "house-glazing" },
  { name: "Glass solutions", text: "Railings, partitions, showers and custom glass applications.", image: imageOf("balconies") },
  { name: "Interiors", text: "Modular kitchens, wardrobes, storage and interior doors.", image: imageOf("kitchens") },
  { name: "Commercial", text: "Cabins, meeting rooms, reception areas and work zones.", image: imageOf("office") }
];

export const features = [
  {
    categoryId: "windows",
    eyebrow: "Windows & doors",
    title: "Openings that decide how a room feels.",
    text: "The frame, the glass and the way a panel moves affect daylight, ventilation, noise and the use of floor space. Compare these together before choosing a system.",
    points: ["Sliding, casement, tilt & turn and slide & fold", "Slim-profile and thermal-break frame options", "Single, double (DGU) and triple glazing"],
    image: "glazed-living",
    inset: imageOf("doors")
  },
  {
    categoryId: "kitchens",
    eyebrow: "Modular kitchens & storage",
    title: "Kitchens planned around the way you cook.",
    text: "Start with the layout and the services, then settle storage, shutters and hardware. Finishes can be coordinated with wardrobes and furniture in the same home.",
    points: ["Straight, L, U, parallel, island and peninsula layouts", "Acrylic, PU, laminate, veneer and membrane finishes", "Tall units, pantry, pull-outs and corner storage"],
    image: "kitchen-island",
    inset: "kitchen-grey"
  },
  {
    categoryId: "partitions",
    eyebrow: "Offices & partitions",
    title: "Private rooms without losing the light.",
    text: "Glazed cabins and meeting rooms keep a floor open while separating work. Privacy, acoustics, door type and ceiling conditions should be agreed early.",
    points: ["Frameless and aluminium-framed systems", "Acoustic, double-glazed, frosted and fluted glass", "Sliding, folding and movable partitions"],
    image: imageOf("partitions"),
    inset: imageOf("office")
  }
];

export const pillars = [
  { title: "Measured, then specified", text: "Openings, glass build-ups and hardware are reviewed against actual dimensions and site conditions." },
  { title: "A wide range, one brief", text: "Windows, doors, glass, façades, kitchens and storage can be discussed together." },
  { title: "Project-specific choices", text: "Sizes, finishes and configurations follow your brief, subject to the selected system and site." },
  { title: "Guided selection", text: "Share what you know and work through the options and the details worth confirming." }
];

export const glassTypes = [
  { name: "Toughened", text: "Heat-treated to be stronger than ordinary glass. When it breaks, it forms small blunt pieces.", use: "Doors, partitions, showers, railings" },
  { name: "Laminated", text: "Two or more sheets bonded with an interlayer that tends to hold fragments in place if broken.", use: "Balustrades, skylights, overhead glazing" },
  { name: "Double-glazed (DGU)", text: "Two panes separated by a sealed space, which helps reduce heat transfer and can help with noise.", use: "Windows, façades, acoustic rooms" },
  { name: "Frosted", text: "A diffused surface that lets light through while obscuring the view.", use: "Bathrooms, cabins, privacy bands" },
  { name: "Fluted", text: "Vertical ribs blur what is behind the pane and add texture and rhythm.", use: "Partitions, shutters, feature screens" },
  { name: "Tinted & reflective", text: "Body tints and coatings that can reduce glare and solar heat, and change the look from outside.", use: "Façades, large sun-facing openings" }
];

export const openings = [
  { kind: "sliding", name: "Sliding", text: "Panels run sideways on tracks. Useful where a swinging sash would be in the way." },
  { kind: "casement", name: "Casement", text: "Side-hinged sash that opens fully for ventilation and cleaning." },
  { kind: "tilt", name: "Tilt & turn", text: "One sash tilts inward from the top or swings open from the side." },
  { kind: "top", name: "Top-hung", text: "Hinged at the top and opens outward. Often used for ventilators." },
  { kind: "fixed", name: "Fixed", text: "A non-opening pane for views and daylight." },
  { kind: "fold", name: "Slide & fold", text: "Linked panels stack to one side to open up a wide span." }
] as const;

export const kitchenLayouts = [
  { kind: "straight", name: "Straight", text: "Everything along one wall. Suits compact homes and studios." },
  { kind: "l", name: "L-shaped", text: "Two adjoining walls with an open side for dining or movement." },
  { kind: "u", name: "U-shaped", text: "Three sides of counter and storage around the cook." },
  { kind: "parallel", name: "Parallel", text: "Two facing runs, efficient where the room is long." },
  { kind: "island", name: "Island", text: "A free-standing counter for prep and seating. Needs clear space all round." },
  { kind: "peninsula", name: "Peninsula", text: "An attached counter that divides kitchen from living space." }
] as const;

export const finishes = [
  { name: "Matte black", swatch: "linear-gradient(135deg,#34373a,#0f1011)" },
  { name: "Graphite grey", swatch: "linear-gradient(135deg,#7a8085,#3c4146)" },
  { name: "White", swatch: "linear-gradient(135deg,#ffffff,#dcdedc)" },
  { name: "Champagne", swatch: "linear-gradient(135deg,#eadcbc,#a9915f)" },
  { name: "Bronze", swatch: "linear-gradient(135deg,#8a6a4c,#3f2d1f)" },
  { name: "Wood effect", swatch: "repeating-linear-gradient(94deg,#b98a5a 0 9px,#a27246 9px 13px,#c29666 13px 20px)" }
];

export const spaces: { title: string; text: string; image: string; icon: IconName; links: string[] }[] = [
  { title: "Homes & apartments", text: "Windows, balcony systems, kitchens and wardrobes.", image: "open-plan", icon: "home", links: ["windows", "kitchens", "furniture"] },
  { title: "Offices & workplaces", text: "Cabins, meeting rooms, partitions and storage.", image: "studio", icon: "building", links: ["office", "partitions", "doors"] },
  { title: "Retail & hospitality", text: "Shopfronts, entrances, railings and feature glass.", image: "restaurant", icon: "shop", links: ["facades", "balconies", "special-glass"] },
  { title: "Architects & builders", text: "Coordinated openings and interiors from drawings.", image: "drawings", icon: "compass", links: ["windows", "facades", "interior-doors"] }
];

export const gallery = [
  { group: "Windows & doors", name: "Black-framed bedroom glazing", image: imageOf("windows") },
  { group: "Façades", name: "Glass curtain wall", image: imageOf("facades") },
  { group: "Interiors", name: "Handleless kitchen", image: imageOf("kitchens") },
  { group: "Glass", name: "Glass balcony railings", image: imageOf("balconies") },
  { group: "Offices", name: "Glazed office rooms", image: imageOf("office") },
  { group: "Interiors", name: "Walk-in wardrobe", image: imageOf("furniture") },
  { group: "Windows & doors", name: "Wide sliding patio doors", image: imageOf("doors") },
  { group: "Glass", name: "Shower enclosure", image: imageOf("special-glass") },
  { group: "Façades", name: "Contemporary elevation", image: "house-cladding" },
  { group: "Offices", name: "Framed glass partitions", image: imageOf("partitions") },
  { group: "Interiors", name: "Door hardware and finish", image: imageOf("interior-doors") },
  { group: "Windows & doors", name: "Full-height glazing", image: "glazed-living" },
  { group: "Glass", name: "Staircase and glazing", image: "stair-living" },
  { group: "Interiors", name: "Classic white kitchen", image: "kitchen-white" },
  { group: "Façades", name: "Villa with large openings", image: "villa" }
];

export const checklist = [
  { title: "Measure the space", text: "Opening sizes, room dimensions, drawings or approximate quantities." },
  { title: "Explain the use", text: "Home, balcony, workplace, retail space or commercial building." },
  { title: "Choose the look", text: "Frame style, glass type, privacy level, colour and material finish." },
  { title: "Note the conditions", text: "Project city, stage of construction, access and timing." }
];
