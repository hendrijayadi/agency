// All V2 copy. Lines marked DRAFT are placeholders to replace before launch.

export const studio = {
  name: "Lumen", // DRAFT: working name, replace with the real studio name
  email: "hello@lumen.studio", // DRAFT
  timeZone: "Asia/Makassar", // DRAFT: the studio's own time zone
  timeZoneLabel: "GMT+8",
  socials: ["Instagram", "LinkedIn", "Dribbble", "GitHub"],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
];

export const hero = {
  title: "We take products from first sketch to launch.",
  sub: "A design and engineering studio for founders and product teams worldwide.",
  cta: "Start a project",
  chips: ["Creative", "Experience", "Solutions"],
  tag: "Design & engineering studio",
  bpTitle: "Design and code for founders who need their product to work",
  bpSub: "Lumen is a small studio of designers and engineers. We shape the brand, draw the screens and write the code ourselves, so nothing gets lost between hand-offs.",
  // The centred orbit hero: a headline in two halves, one above the orbit and one below it.
  centerKicker: "Lumen · design + engineering",
  centerTitle: ["From first sketch", "to shipped product."],
  // Hero "sheet": the product drawn as an exploded technical drawing.
  sheet: {
    fig: "Fig. 1 — One product, four layers, one team",
    plates: [
      { n: "01", name: "Brand", note: "Identity and system" },
      { n: "02", name: "Interface", note: "Flows and screens" },
      { n: "03", name: "Code", note: "Built by the same team" },
      { n: "04", name: "Launch", note: "Shipped and measured" },
    ],
    drawing: "Product, exploded",
    disciplines: "Brand · Product design · Engineering",
    reply: "Within two working days",
  },
  // Hero "hours": the visitor's day laid against the studio's.
  hours: {
    label: "Studio hours",
    overlap: (h: number) => `Your working day and ours overlap for ${h} ${h === 1 ? "hour" : "hours"}. That is when we call; the rest happens in writing.`,
    noOverlap: "Our working days do not overlap, so we work in writing and meet at the edges of the day.",
  },
  sub2: "Product design, brand identity, and scalable digital solutions all crafted for seamless user experiences.",
  stages: [
    { name: "Sketch", text: "We map the problem and the flows before anything gets pretty." },
    { name: "Design", text: "The interface and the brand take shape, reviewed with you every week." },
    { name: "Build", text: "The same team writes the code, so nothing is lost in handover." },
    { name: "Launch", text: "We ship it, watch it closely and keep improving it with you." },
  ],
};

export const intro =
  "Lumen is a small studio for brand, product design and engineering. We work with founders and product teams in Europe, the US and Asia, with one team from the first conversation to the launch.";

export const projects = [
  { name: "Northwind Pay", what: "Brand and web app", year: "2026", hue: "#EDEDED", ink: "#050505" },
  { name: "Harbour Clinics", what: "Booking app, iOS and Android", year: "2026", hue: "#E2E2E2", ink: "#050505" },
  { name: "Field Notes", what: "Identity and e-commerce", year: "2025", hue: "#D8D8D8", ink: "#050505" },
  { name: "Orbit Analytics", what: "Product design and dashboard", year: "2025", hue: "#CECECE", ink: "#050505" },
];

export const services = [
  {
    name: "Brand identity",
    text: "Naming, logo, type, colour and the system that holds them together.",
    items: ["Strategy and positioning", "Logo and visual identity", "Brand guidelines", "Templates for your team"],
    time: "3 to 5 weeks",
  },
  {
    name: "Product design",
    text: "Research, flows and interfaces for web and mobile products.",
    items: ["User research", "Flows and wireframes", "Interface design", "Design system in Figma"],
    time: "4 to 8 weeks",
  },
  {
    name: "Engineering",
    text: "Websites, web apps and mobile apps, built to last and easy to hand over.",
    items: ["Marketing websites", "Web apps (React, Next.js)", "Mobile apps (React Native)", "CMS and integrations"],
    time: "6 to 12 weeks",
  },
  {
    name: "Ongoing partnership",
    text: "A monthly block of design and engineering time after launch.",
    items: ["New features", "Experiments and testing", "Maintenance", "Monthly report of what shipped"],
    time: "Month to month",
  },
];

export const process = [
  { when: "Week 1", name: "Discover", text: "A call, a look at what exists and a fixed scope, timeline and price." },
  { when: "Weeks 2 to 5", name: "Design", text: "Weekly reviews on real screens. You see progress every Friday." },
  { when: "Weeks 4 to 10", name: "Build", text: "Engineering starts while design is still moving, because it is one team." },
  { when: "Week 11 onwards", name: "Launch", text: "We ship, watch the first weeks closely and hand over everything." },
];

export const principles = [
  { name: "One team, start to finish", text: "The people who design your product also build it." },
  { name: "Weekly demos, not big reveals", text: "You see real progress every week and can change course early." },
  { name: "You own everything", text: "Files, code and accounts are yours from the first week." },
];

export const faq = [
  { q: "How do you work across time zones?", a: "We keep a fixed daily overlap for calls and run everything else on written updates and recorded demos." },
  { q: "How do you price projects?", a: "Fixed price for a fixed scope, agreed before we start. Partnerships are a monthly fee." },
  { q: "Can you work with our in-house team?", a: "Yes. We can design for your developers or build alongside them in your repository." },
  { q: "How soon can we start?", a: "Usually two to four weeks after the first call." },
  { q: "What do you need from us?", a: "One person who can make decisions, an hour a week for reviews and access to what already exists." },
];

export const closing = {
  title: "Let's build something worth using.",
  text: "Tell us what you're working on. You'll get an honest view of scope and timing within two working days.",
  cta: "Start a project",
};

// Services in the Figma "ecosystem" layout: tab label, tag pill and one-line promise.
export const servicesHead = { count: "(04)", word: "services", rightCount: "(01)", rightWord: "team" };

export const tools = ["Figma", "Framer", "Webflow", "React", "Next.js", "Shopify"];

export const serviceCards = [
  { tab: "Where it starts", name: "Branding", tag: "3 to 5 weeks", line: "Brands remembered at first glance" },
  { tab: "Second step", name: "Product design", tag: "4 to 8 weeks", line: "Screens that feel obvious to use" },
  { tab: "Third step", name: "Development", tag: "6 to 12 weeks", line: "Built fast, built to last" },
  { tab: "After launch", name: "Partnership", tag: "Month to month", line: "A team that stays after launch" },
];
