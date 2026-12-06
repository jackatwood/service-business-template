/*
  ============================================================
  YOUR BUSINESS DETAILS
  ============================================================
  This is the only file you need to edit. Every page of the site
  reads from it. Change the text between the quotes, save, and
  refresh the page.

  Tips
  - Keep the quotes "like this" around every piece of text.
  - Keep the commas at the end of each line.
  - Colors are hex codes. Pick one at https://htmlcolorcodes.com
  ============================================================
*/

window.BUSINESS = {

  // ---- Basics ----
  name: "Harbor & Pine Plumbing",
  trade: "Plumbing",                 // what you do, in a word or two
  city: "Greater Portland",          // the area you serve
  headline: "Leaks fixed today. Not someday.",
  intro: "Licensed plumbers for repairs, water heaters, drains and remodels. You get a fixed price before we pick up a wrench.",

  // ---- Contact ----
  phone: "(555) 014-2290",
  email: "hello@harborpine.example",
  address: "2140 Example Street, Portland",
  emergency: "24/7 emergency line",  // leave as "" if you don't offer one

  // ---- Colors ----
  brand: "#1f3bd6",       // main color (big hero area, buttons)
  brandText: "#ffffff",   // text that sits on the main color
  ticket: "#ffd94a",      // the "work order" card color

  // ---- Numbers that build trust (3 or 4 work best) ----
  stats: [
    { value: "4.9", label: "average rating" },
    { value: "16 yrs", label: "in business" },
    { value: "90 min", label: "typical arrival" }
  ],

  rating: { score: "4.9", count: "212", source: "Google" },

  // ---- Services ----
  // name, short summary, typical time, starting price, and what's included
  services: [
    {
      name: "Leak & pipe repair",
      summary: "Dripping faucets, burst pipes, hidden leaks behind walls.",
      time: "1–2 hours",
      from: "$149",
      includes: ["Leak detection", "Pipe and fitting repair", "Water damage check"]
    },
    {
      name: "Water heater service",
      summary: "Repair or replace tank and tankless heaters, same-day in most cases.",
      time: "2–4 hours",
      from: "$189",
      includes: ["Diagnosis and flush", "Tank or tankless install", "Haul-away of old unit"]
    },
    {
      name: "Drain cleaning",
      summary: "Slow sinks, backed-up showers and main sewer lines cleared.",
      time: "1 hour",
      from: "$129",
      includes: ["Snaking or hydro-jetting", "Camera inspection", "Prevention tips"]
    },
    {
      name: "Toilet repair & install",
      summary: "Running, clogged or cracked toilets fixed or swapped out.",
      time: "1–2 hours",
      from: "$119",
      includes: ["Flapper and valve repair", "New toilet install", "Wax seal and leak test"]
    },
    {
      name: "Remodel plumbing",
      summary: "New lines and fixtures for kitchen and bathroom remodels.",
      time: "Quoted per project",
      from: "Free quote",
      includes: ["Rough-in and finish", "Fixture install", "Permits and inspection"]
    }
  ],

  // ---- Why choose you (short phrases) ----
  trust: ["Licensed & insured", "Fixed written quotes", "Clean, respectful crews", "1-year workmanship warranty"],

  // ---- Reviews (replace with real ones before launch) ----
  reviews: [
    { quote: "Water heater died on a Sunday night. They had a new one in by noon Monday, and the price was exactly what they quoted on the phone.", name: "Dana R.", detail: "Water heater replacement" },
    { quote: "Found a leak two other companies missed. Showed me photos of everything before fixing it.", name: "Marcus T.", detail: "Leak repair" },
    { quote: "On time, wore shoe covers, cleaned up after. That's rarer than it should be.", name: "Priya S.", detail: "Drain cleaning" }
  ],

  // ---- Where you work ----
  areas: ["Portland", "Beaverton", "Lake Oswego", "Tigard", "Gresham", "Hillsboro", "Milwaukie", "Happy Valley"],

  // ---- Hours (24-hour clock: 7 = 7am, 18 = 6pm) ----
  // days: 0 = Sunday, 1 = Monday ... 6 = Saturday
  hours: [
    { label: "Monday–Friday", days: [1, 2, 3, 4, 5], open: 7, close: 18 },
    { label: "Saturday", days: [6], open: 8, close: 14 },
    { label: "Sunday", days: [0], closed: true }
  ],

  // ---- About page ----
  // Anything you leave out here gets sensible default wording.
  about: {
    founded: "2010",
    story: [
      "Harbor & Pine started with one van and a simple idea: tell people the price before the work starts, and stick to it.",
      "Sixteen years later we're a team of twelve licensed plumbers, and most of our work still comes from neighbors recommending us to neighbors.",
      "We're local, we answer our own phone, and we treat your home like it's ours."
    ],
    values: [
      { title: "On time, every time", text: "You get a two-hour arrival window and a text when we're on the way." },
      { title: "Price first, work second", text: "A written, fixed quote before we start. No surprise charges, ever." },
      { title: "Leave it cleaner", text: "Shoe covers, drop cloths and a full cleanup before we leave." }
    ],
    team: [
      { name: "Mike Harbor", role: "Owner and master plumber" },
      { name: "Elena Pine", role: "Operations and scheduling" },
      { name: "Devon Brooks", role: "Lead service plumber" },
      { name: "Sam Okafor", role: "Water heater specialist" }
    ]
  },

  // ---- Common questions (Services page) ----
  // Leave the list empty [] to use the default questions.
  faqs: [
    { q: "How soon can you come out?", a: "Most repairs are same day or next day. For emergencies, call our 24/7 line and we'll send the next available plumber." },
    { q: "Do you charge for estimates?", a: "No. We'll look at the job and give you a written, fixed price for free." },
    { q: "Are you licensed and insured?", a: "Yes. Every plumber on our team is state licensed, and we carry full liability and workers' comp insurance." },
    { q: "Do you guarantee your work?", a: "Every job comes with a 1-year workmanship warranty. Parts carry the manufacturer's warranty on top of that." }
  ],

  // ---- Contact form ----
  // To receive form messages by email, make a free form at https://formspree.io
  // and paste its address here, like "https://formspree.io/f/abcdwxyz".
  // Until then the form shows a thank-you but doesn't send anything.
  formEndpoint: "",

  // ---- Template demo ----
  // Shows a "Preview as" menu so you can see the template with other
  // kinds of businesses. Set to false before you publish.
  demoSwitcher: true
};
