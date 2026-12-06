/*
  Example businesses for the "Preview as" demo menu.
  These are only used when demoSwitcher is true in business.js.
  You can delete this file once your own details are in.
*/

window.PRESETS = {

  cleaning: {
    name: "Brightside Home Cleaning",
    trade: "House cleaning",
    city: "Austin and nearby",
    headline: "Come home to a clean house.",
    intro: "Background-checked cleaners, the same team every visit, and a re-clean free if anything gets missed.",
    phone: "(555) 018-7731",
    email: "book@brightside.example",
    address: "880 Example Lane, Austin",
    emergency: "",
    brand: "#0b6e5f", brandText: "#ffffff", ticket: "#ffd3dc",
    stats: [{ value: "4.9", label: "average rating" }, { value: "3,800", label: "homes cleaned" }, { value: "Same team", label: "every visit" }],
    rating: { score: "4.9", count: "486", source: "Google" },
    services: [
      { name: "Standard clean", summary: "Kitchen, bathrooms, dusting, floors and tidying.", time: "2–3 hours", from: "$129", includes: ["All rooms dusted", "Kitchen and baths sanitized", "Floors vacuumed and mopped"] },
      { name: "Deep clean", summary: "Baseboards, inside appliances, grout and every corner.", time: "4–6 hours", from: "$249", includes: ["Inside oven and fridge", "Baseboards and doors", "Grout scrub"] },
      { name: "Move-in / move-out", summary: "Empty-home clean that helps get your deposit back.", time: "5–7 hours", from: "$299", includes: ["Inside cabinets", "Walls spot-cleaned", "Windows and tracks"] },
      { name: "Recurring cleaning", summary: "Weekly, every two weeks or monthly with your own team.", time: "2–3 hours", from: "$109", includes: ["Same cleaners each time", "Flexible scheduling", "Lower per-visit price"] }
    ],
    trust: ["Background-checked staff", "Insured and bonded", "Eco-friendly products", "Free re-clean guarantee"],
    reviews: [
      { quote: "Same two cleaners every other Friday for a year now. They know exactly how we like things.", name: "Jess K.", detail: "Recurring cleaning" },
      { quote: "Got our full deposit back. The landlord said it was cleaner than when we moved in.", name: "Omar F.", detail: "Move-out clean" },
      { quote: "Booked online in two minutes and they showed up right on time.", name: "Lena W.", detail: "Deep clean" }
    ],
    areas: ["Austin", "Round Rock", "Cedar Park", "Pflugerville", "Georgetown", "Lakeway"],
    hours: [{ label: "Monday–Friday", days: [1, 2, 3, 4, 5], open: 8, close: 18 }, { label: "Saturday", days: [6], open: 9, close: 15 }, { label: "Sunday", days: [0], closed: true }]
  },

  landscaping: {
    name: "Fieldstone Landscapes",
    trade: "Landscaping",
    city: "the Denver metro",
    headline: "A yard you'll actually use.",
    intro: "Design, planting, patios and weekly care from one local crew that shows up on the same day every week.",
    phone: "(555) 012-4409",
    email: "grow@fieldstone.example",
    address: "51 Example Road, Littleton",
    emergency: "",
    brand: "#1d4d2c", brandText: "#ffffff", ticket: "#efe39a",
    stats: [{ value: "4.8", label: "average rating" }, { value: "22 yrs", label: "in business" }, { value: "600+", label: "weekly clients" }],
    rating: { score: "4.8", count: "164", source: "Google" },
    services: [
      { name: "Weekly lawn care", summary: "Mowing, edging, blowing and a quick weed check.", time: "45 minutes", from: "$45", includes: ["Mow and edge", "Clippings cleared", "Seasonal fertilizing"] },
      { name: "Garden design & planting", summary: "Beds, shrubs and trees chosen for your soil and sun.", time: "1–3 days", from: "Free quote", includes: ["Design sketch", "Soil prep", "Planting and mulch"] },
      { name: "Patios & hardscape", summary: "Paver patios, retaining walls and stone paths.", time: "3–10 days", from: "Free quote", includes: ["3D layout", "Base and drainage", "Sealing"] },
      { name: "Spring & fall cleanup", summary: "Leaves, pruning, bed cleanup and aeration.", time: "Half day", from: "$249", includes: ["Leaf removal", "Shrub pruning", "Core aeration"] },
      { name: "Sprinkler service", summary: "Startups, winterizing and repairs for irrigation.", time: "1 hour", from: "$89", includes: ["Zone check", "Head repair", "Winter blowout"] }
    ],
    trust: ["Licensed & insured", "Same-day weekly schedule", "Plant warranty", "Text before we arrive"],
    reviews: [
      { quote: "They turned a slope of dirt into a terraced garden we eat dinner in every night.", name: "Chris B.", detail: "Patio and garden design" },
      { quote: "Same crew every Tuesday for three summers. Never missed one.", name: "Alana M.", detail: "Weekly lawn care" },
      { quote: "Honest about what would and wouldn't grow in our shade. Saved us money.", name: "Ted P.", detail: "Planting" }
    ],
    areas: ["Denver", "Littleton", "Englewood", "Highlands Ranch", "Centennial", "Lakewood", "Golden"],
    hours: [{ label: "Monday–Friday", days: [1, 2, 3, 4, 5], open: 7, close: 17 }, { label: "Saturday", days: [6], open: 8, close: 12 }, { label: "Sunday", days: [0], closed: true }]
  },

  electrical: {
    name: "Volt & Main Electric",
    trade: "Electrical",
    city: "the Phoenix valley",
    headline: "Power problems, solved safely.",
    intro: "Master electricians for panels, EV chargers, lighting and repairs. Code-compliant work, permits handled.",
    phone: "(555) 016-3388",
    email: "service@voltmain.example",
    address: "300 Example Ave, Tempe",
    emergency: "Same-day emergency service",
    brand: "#16181d", brandText: "#ffffff", ticket: "#ffd23f",
    stats: [{ value: "4.9", label: "average rating" }, { value: "Master", label: "licensed electricians" }, { value: "Same day", label: "most repairs" }],
    rating: { score: "4.9", count: "331", source: "Google" },
    services: [
      { name: "Panel upgrades", summary: "100 to 200 amp upgrades and breaker replacements.", time: "1 day", from: "Free quote", includes: ["Load calculation", "Permit and inspection", "Utility coordination"] },
      { name: "EV charger install", summary: "Level 2 chargers for any make, in garages or driveways.", time: "3–5 hours", from: "$599", includes: ["Dedicated circuit", "Charger mounting", "Rebate paperwork"] },
      { name: "Lighting", summary: "Recessed, landscape and fixture installs, indoors or out.", time: "2–6 hours", from: "$179", includes: ["Layout advice", "Dimmer setup", "Fixture install"] },
      { name: "Troubleshooting & repair", summary: "Dead outlets, flickering lights and tripping breakers.", time: "1–2 hours", from: "$129", includes: ["Full diagnosis", "Repair on the spot", "Safety check"] }
    ],
    trust: ["Master licensed", "Permits handled", "Upfront pricing", "2-year warranty"],
    reviews: [
      { quote: "Panel upgrade, permit and inspection done in a single day. Zero surprises on the bill.", name: "Ray G.", detail: "Panel upgrade" },
      { quote: "Explained exactly why my breaker kept tripping and fixed it in under an hour.", name: "Sofia N.", detail: "Troubleshooting" },
      { quote: "Clean install on our EV charger, and they handled the rebate forms too.", name: "Ben A.", detail: "EV charger" }
    ],
    areas: ["Phoenix", "Tempe", "Scottsdale", "Mesa", "Chandler", "Gilbert", "Glendale"],
    hours: [{ label: "Monday–Friday", days: [1, 2, 3, 4, 5], open: 7, close: 19 }, { label: "Saturday", days: [6], open: 8, close: 16 }, { label: "Sunday", days: [0], closed: true }]
  },

  drywall: {
    name: "Ridgeline Drywall",
    trade: "Drywall",
    city: "the metro area",
    headline: "Smooth walls, clean job sites.",
    intro: "Hanging, taping, finishing and repair for homes and businesses, with fixed-price quotes and dust control on every job.",
    phone: "(555) 018-4422",
    email: "hello@ridgeline.example",
    address: "1200 Example Ave, Anytown",
    emergency: "",
    brand: "#b4471c", brandText: "#ffffff", ticket: "#f3efe6",
    stats: [{ value: "4.9", label: "average rating" }, { value: "18 yrs", label: "in business" }, { value: "48 hrs", label: "quote turnaround" }],
    rating: { score: "4.9", count: "300+", source: "Google" },
    services: [
      { name: "Repair & patching", summary: "Holes, cracks, water damage and nail pops, blended invisibly.", time: "1–2 visits", from: "$175", includes: ["Cut-out and patch", "Texture matching", "Primed and paint-ready"] },
      { name: "Installation", summary: "New construction, additions and remodels, walls and ceilings.", time: "Quoted per project", from: "Free quote", includes: ["Hang and screw", "Corner bead", "Cleanup"] },
      { name: "Taping & finishing", summary: "Level 3 to level 5 finishes for any lighting.", time: "3–4 days per room", from: "Free quote", includes: ["Tape and mud", "Dustless sanding", "Skim coat options"] },
      { name: "Texture & ceilings", summary: "Knockdown, orange peel, and popcorn ceiling removal.", time: "1–2 days", from: "$450", includes: ["Room protection", "Texture match", "Popcorn removal"] }
    ],
    trust: ["Licensed & insured", "Fixed-price quotes", "Dust-controlled sites", "2-year warranty"],
    reviews: [
      { quote: "Finished our whole basement in six days and the walls are smoother than upstairs.", name: "Jordan M.", detail: "Basement finishing" },
      { quote: "Matched our knockdown texture perfectly. I can't find where the repair is.", name: "Sam K.", detail: "Ceiling repair" },
      { quote: "The quote was exactly the final bill. They showed up when they said, every day.", name: "Alex R.", detail: "Kitchen remodel" }
    ],
    areas: ["Downtown", "Northside", "Riverside", "Oak Hills", "Westfield", "Cedar Park"],
    hours: [{ label: "Monday–Friday", days: [1, 2, 3, 4, 5], open: 7, close: 17 }, { label: "Saturday", days: [6], open: 8, close: 12 }, { label: "Sunday", days: [0], closed: true }]
  }
};
