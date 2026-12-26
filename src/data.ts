export type Category = {
  id: string;
  number: string;
  title: string;
  division: "Architectural systems" | "Glass solutions" | "Interiors" | "Commercial";
  short: string;
  description: string;
  image: string; // file name in public/images, without width or extension
  imageAlt: string;
  use: string;
  consider: string;
  options: string[];
  featured?: boolean;
};

export const categories: Category[] = [
  {
    id: "windows", number: "01", title: "Aluminium window systems",
    division: "Architectural systems",
    short: "Frame the view. Control light, airflow and the way each room opens.",
    description: "Explore opening styles for homes, apartments and commercial buildings—from everyday sliding windows to slim-profile and specialised glazed configurations.",
    image: "bedroom-glazing",
    imageAlt: "Full-height black aluminium-framed glazing and door in a bright bedroom",
    use: "Bedrooms, living rooms, kitchens, offices, high-rise apartments and feature elevations.",
    consider: "Opening direction, dimensions, wind exposure, drainage, mesh provision, glass build-up, sealing and hardware.",
    options: [
      "Sliding windows", "Casement / openable windows", "Fixed glass windows", "Tilt & turn windows",
      "Slide & fold windows", "Top-hung windows", "Bottom-hung windows", "Combination windows",
      "Slim-profile windows", "Corner glass windows", "Acoustic / sound-control windows",
      "Thermal-break aluminium windows", "Double-glazed units (DGU)", "Triple-glazed units"
    ],
    featured: true
  },
  {
    id: "balconies", number: "02", title: "Balcony & railing systems",
    division: "Glass solutions",
    short: "Make balconies feel open, safe and visually connected to the outdoors.",
    description: "Balustrade and balcony glazing choices for terraces, apartment balconies, stair edges and outdoor living areas.",
    image: "balconies",
    imageAlt: "White apartment building with glass balustrades along every balcony",
    use: "Balconies, terraces, staircases, decks, galleries and outdoor hospitality spaces.",
    consider: "Applicable safety requirements, fixing method, edge protection, glass specification, drainage and maintenance access.",
    options: [
      "Frameless glass railings", "Aluminium glass railings", "Stainless-steel glass railings",
      "Toughened glass railings", "Laminated glass railings", "French balcony systems",
      "Glass balcony enclosures", "Sliding balcony glazing", "Balcony sliding doors",
      "Folding balcony systems", "Glass canopy systems"
    ]
  },
  {
    id: "partitions", number: "03", title: "Glass & aluminium partitions",
    division: "Glass solutions",
    short: "Create private zones without closing off light or sightlines.",
    description: "Interior glazed dividers and framed partition systems for workplaces, meeting rooms, retail spaces and modern homes.",
    image: "partitions",
    imageAlt: "Office interior divided by black-framed glass partitions",
    use: "Office cabins, conference rooms, reception areas, studios, retail and residential interiors.",
    consider: "Privacy level, sound-control target, frame style, door operation, glass type and floor-to-ceiling conditions.",
    options: [
      "Frameless glass partitions", "Aluminium-frame partitions", "Full-height glass partitions",
      "Double-glazed partitions", "Acoustic glass partitions", "Frosted glass partitions",
      "Fluted glass partitions", "Decorative glass partitions", "Office cabin partitions",
      "Movable / operable partitions", "Sliding glass partitions", "Folding partitions",
      "Conference-room partitions"
    ],
    featured: true
  },
  {
    id: "doors", number: "04", title: "Aluminium & glass door systems",
    division: "Architectural systems",
    short: "Choose the right movement for entrances, balconies and wide openings.",
    description: "Door systems in sliding, hinged, folding and pivot formats for residential and commercial applications.",
    image: "patio-doors",
    imageAlt: "Wide sliding glass doors opened between a living room and a timber terrace",
    use: "Main entrances, patios, balconies, garden openings, offices, shops and internal divisions.",
    consider: "Clear opening, panel weight, threshold, locking, access control, stacking space and traffic frequency.",
    options: [
      "Sliding doors", "Slim sliding doors", "Lift & slide doors", "Slide & fold doors",
      "Casement doors", "French doors", "Pivot doors", "Automatic sliding doors",
      "Frameless glass doors", "Office glass doors", "Aluminium-panel doors",
      "Heavy-duty entrance doors", "Balcony doors", "Multi-track sliding doors"
    ],
    featured: true
  },
  {
    id: "office", number: "05", title: "Office layout & commercial spaces",
    division: "Commercial",
    short: "Plan cabins, collaborative areas and reception spaces as one system.",
    description: "A coordinated range of glazed enclosures, work zones, doors and storage for professional work environments.",
    image: "office",
    imageAlt: "Glazed office rooms with black frames beside a shared lounge area",
    use: "Corporate offices, clinics, studios, co-working spaces, retail and hospitality.",
    consider: "Team size, privacy, acoustics, circulation, IT and electrical services, storage and future reconfiguration.",
    options: [
      "Executive cabins", "Glass office cabins", "Workstation partitions", "Open office layouts",
      "Conference rooms", "Meeting-room glass partitions", "Reception areas",
      "Aluminium & glass office doors", "Office storage units", "Custom office furniture",
      "Acoustic office systems", "Collaborative workspaces"
    ],
    featured: true
  },
  {
    id: "kitchens", number: "06", title: "Modular kitchen solutions",
    division: "Interiors",
    short: "Plan layouts, finishes and storage around the way the kitchen is used.",
    description: "Modular kitchen planning from compact straight layouts to larger island kitchens, with finish and storage choices to discuss.",
    image: "kitchen-handleless",
    imageAlt: "Matte black handleless modular kitchen with timber flooring",
    use: "Apartments, villas, builder floors and hospitality kitchens.",
    consider: "Work triangle, plumbing and electrical points, appliance sizes, ventilation, storage needs, finish durability and site measurements.",
    options: [
      "L-shaped kitchens", "U-shaped kitchens", "Straight kitchens", "Parallel kitchens",
      "Island kitchens", "Peninsula kitchens", "Open kitchens", "Handleless kitchens",
      "Acrylic-finish kitchens", "PU-finish kitchens", "Laminate-finish kitchens",
      "Veneer-finish kitchens", "Membrane-finish kitchens", "Glass-shutter kitchens",
      "Aluminium-profile kitchens", "Modular kitchen accessories", "Kitchen pantry units",
      "Tall units", "Pull-out storage", "Corner storage solutions"
    ],
    featured: true
  },
  {
    id: "furniture", number: "07", title: "Modular furniture & storage",
    division: "Interiors",
    short: "Bring wardrobes, display, work and everyday storage into a coherent design.",
    description: "Made-to-measure storage and furniture concepts that can be coordinated with the room palette, layout and functional requirements.",
    image: "wardrobe",
    imageAlt: "Walk-in wardrobe with open white shelving behind a black-framed glass screen",
    use: "Bedrooms, dressing rooms, living rooms, studies, offices and utility areas.",
    consider: "Room dimensions, storage habits, door swing or sliding clearance, ventilation, material finish and hardware.",
    options: [
      "Modular wardrobes", "Sliding-door wardrobes", "Walk-in wardrobes", "TV units",
      "Display units", "Crockery units", "Bar units", "Study tables", "Bookshelves",
      "Shoe racks", "Vanity units", "Dressing units", "Storage cabinets",
      "Custom wall units", "Bedroom furniture", "Living-room furniture", "Office furniture"
    ],
    featured: true
  },
  {
    id: "interior-doors", number: "08", title: "Interior & architectural doors",
    division: "Interiors",
    short: "Choose a door style that belongs to the architecture and interior palette.",
    description: "A curated range of interior door formats, finishes and concealed-frame possibilities for residential and commercial interiors.",
    image: "interior-door",
    imageAlt: "Wood-grain door fitted with a lever handle and multi-point lock",
    use: "Bedrooms, bathrooms, passages, offices, hotels and feature entrances.",
    consider: "Door size, swing, frame detail, moisture exposure, privacy, fire or acoustic requirements and finish sample.",
    options: [
      "Main entrance doors", "Flush doors", "Laminated doors", "Veneer doors", "PU-finish doors",
      "Membrane doors", "WPC doors", "Glass doors", "Aluminium-frame doors", "Hidden-frame doors",
      "Sliding pocket doors", "Folding doors", "Fire-rated doors", "Acoustic doors", "Designer doors"
    ]
  },
  {
    id: "facades", number: "09", title: "Architectural glass & façades",
    division: "Architectural systems",
    short: "Give commercial elevations a consistent language of aluminium and glass.",
    description: "Glazed façade and external architectural elements for building envelopes, entrances, retail frontages and daylighting.",
    image: "curtain-wall",
    imageAlt: "Commercial building wrapped in a reflective glass curtain wall",
    use: "Commercial buildings, offices, institutions, showrooms and public-facing architecture.",
    consider: "Structural design, wind loads, movement, thermal performance, fire strategy, drainage, access and local compliance.",
    options: [
      "Structural glazing", "Curtain-wall systems", "Spider glazing", "Aluminium composite panel (ACP) cladding",
      "Glass façades", "Shopfront glazing", "Commercial building glazing", "Skylights",
      "Glass canopies", "Glass louvres", "Decorative glass", "Toughened glass",
      "Laminated glass", "Frosted glass", "Tinted glass", "Reflective glass"
    ]
  },
  {
    id: "special-glass", number: "10", title: "Special glass & exterior solutions",
    division: "Glass solutions",
    short: "Complete the detail with custom glass, shower, mirror and outdoor features.",
    description: "Specialised glass applications and outdoor elements that complement the main window, door and interior packages.",
    image: "shower",
    imageAlt: "Glass shower enclosure with dark hardware in a modern bathroom",
    use: "Bathrooms, staircases, terraces, outdoor living spaces, furniture and bespoke interiors.",
    consider: "Glass safety, support and fixing details, edge treatment, water exposure, cleaning and installation access.",
    options: [
      "Staircase glass railings", "Shower glass enclosures", "Bathroom glass partitions",
      "Glass shower doors", "Mirror work", "Decorative mirrors", "Glass shelves",
      "Glass tabletops", "Aluminium louvres", "Pergolas", "Glass enclosures",
      "Custom glass installations"
    ]
  }
];

export const workflow = [
  ["Share your brief", "Send the project type, location, drawings or approximate dimensions through the enquiry form."],
  ["Discuss the options", "Review suitable systems, finishes and glass choices against your use, privacy and performance needs."],
  ["Confirm the details", "Align on hardware, fixing, installation scope and site conditions before specification."],
  ["Receive your proposal", "Get a project-specific quotation based on the confirmed requirement."]
];

export const faqs = [
  ["Can I enquire about more than one product category?", "Yes. Mention the categories in your enquiry and share a brief or drawings. The project team can review the combined requirement."],
  ["Are all listed configurations standard products?", "This website is a product and solution catalogue. Final availability, system series, finish, glass build-up and customisation are confirmed after reviewing the project."],
  ["Can I request a custom size or finish?", "Share the opening dimensions, drawings, preferred finish and project location. Feasibility depends on the selected system and site conditions."],
  ["What should I share to receive a useful quotation?", "Please include the project city, application, approximate quantities or dimensions, preferred system and any plans or reference photographs you can share."],
  ["Do the photos show INIZIO completed projects?", "No. The photos are third-party visual references to help explain product types and design directions. They are not represented as INIZIO installations."]
];
