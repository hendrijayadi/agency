// All copy for the site lives here. Lines marked DRAFT are placeholders to replace
// before launch (studio name, email, booking link, projects, location answers).

export const studio = {
  name: "Untitled Studio", // DRAFT: replace with the real studio name
  email: "hello@example.com", // DRAFT: use an address on your own domain
  bookingUrl: "#contact", // DRAFT: link to Cal.com / Calendly
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  drawn: "We design the product.",
  built: "Then we build it.",
  intro:
    "A small studio for founders and product teams. Brand, interface and engineering sit with the same people, so nothing gets lost between the drawing and the code.",
  primary: "Book an intro call",
  secondary: "See how a project runs",
};

export const services = [
  {
    name: "Brand identity",
    what: "Name check, logo, type, colour and the rules that hold them together.",
    length: "3–5 weeks",
    leave: "Brand guide, source files, templates for your team",
  },
  {
    name: "Product design",
    what: "Research, flows and interface design for web apps and mobile apps.",
    length: "4–8 weeks",
    leave: "Clickable prototype, Figma library, specs for every screen",
  },
  {
    name: "Engineering",
    what: "Marketing sites, web apps and mobile apps, built from our own designs or yours.",
    length: "6–12 weeks",
    leave: "Production code in your repository, deployed and documented",
  },
  {
    name: "Ongoing partnership",
    what: "A fixed monthly block of design and engineering time after launch.",
    length: "Month to month",
    leave: "New features, fixes and a monthly report of what shipped",
  },
];

export const work = [
  {
    kind: "browser",
    title: "Onboarding for a payments app",
    scope: "Product design, web app",
  },
  {
    kind: "phone",
    title: "Booking app for a clinic group",
    scope: "Product design, mobile app",
  },
  {
    kind: "mark",
    title: "Identity for a coffee roaster",
    scope: "Brand identity, packaging",
  },
] as const;

// Weeks are on one shared scale (0–12) so design and build visibly overlap.
export const timeline = {
  weeks: 12,
  steps: [
    {
      name: "Intro call",
      start: 0,
      end: 0.3,
      text: "Thirty minutes on video. You tell us the problem; we tell you honestly whether we are the right team.",
    },
    {
      name: "Discovery and proposal",
      start: 0.3,
      end: 1.5,
      text: "We read what exists, talk to your team and send a fixed scope, timeline and price.",
    },
    {
      name: "Design",
      start: 1.5,
      end: 6,
      text: "Weekly reviews on real screens. You see progress every Friday, never a big reveal at the end.",
    },
    {
      name: "Build",
      start: 4,
      end: 11,
      text: "Engineering starts while design is still moving, because the same people hold both.",
    },
    {
      name: "Launch and handover",
      start: 11,
      end: 12,
      text: "We ship, watch the first week closely and hand over code, files and documentation.",
    },
  ],
};

export const faq = [
  {
    q: "Where are you based, and how do time zones work?",
    a: "DRAFT: add your city and time zone. We keep a fixed daily overlap with your working hours for calls, and everything else runs on written updates you can read when you wake up.",
  },
  {
    q: "How do you price projects?",
    a: "Most work is a fixed price for a fixed scope, agreed before we start. Ongoing partnerships are a monthly fee for a set number of days.",
  },
  {
    q: "Who owns the designs and the code?",
    a: "You do. Source files and repositories are in your accounts from the first week.",
  },
  {
    q: "Can you work with our in-house developers?",
    a: "Yes. We can hand designs to your team with specs and a component library, or build alongside them in your repository.",
  },
  {
    q: "What do you need from us to start?",
    a: "One person who can make decisions, an hour a week for reviews, and access to anything that already exists.",
  },
  {
    q: "How soon can we start?",
    a: "Usually within two to four weeks of the intro call. Smaller fixes can often start sooner.",
  },
];

export const closing = {
  title: "Tell us what you're building.",
  text: "Book a 30-minute call. You'll leave with an honest view of scope and timing, even if we're not the right fit.",
};
