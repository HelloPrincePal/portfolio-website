// Single source of truth for copy + navigation. Edit here, not in components.
// ⚠ Placeholders: confirm role / company / dates before publishing.
export const profile = {
  name: "Prince Pal",
  greeting: "Hi, I’m",
  // Words wrapped in *asterisks* render as bold italic in the intro line.
  intro:
    "I *design and build products*, *prototype ideas in code*, *craft interfaces with care*, and *bridge design with engineering*.",
  // Rendered as: "<before> <company link> <after>"
  now: {
    before: "Currently at",
    company: "Carrier",
    url: "https://www.carrier.com",
    after: "fixing the office’s eternal “too cold / too hot” debate 🥵🥶 (wish me luck).",
  },
};

// Companies for the logo strip. Drop an SVG at public/logos/<file> and it replaces the text fallback automatically.
export const clients = [
  { name: "Carrier", file: "carrier.svg", url: "https://www.carrier.com/" },
  { name: "KPMG", file: "kpmg-mono.svg", url: "https://kpmg.com/" },
  { name: "AI Square", file: "aisquare.svg", url: "https://aisquare.studio/" },
  { name: "Ambient AI", file: "ambient-ai.svg", url: "https://www.ambient.ai/" },
  { name: "Netcore Unbxd", file: "netcore-unbxd.svg", url: "https://netcorecloud.com/" },
  { name: "Monsoon Fish", file: "monsoonfish.svg", url: "https://monsoonfish.com/" },
];

// Case studies for the Work section. Add `href` (e.g. "/work/carrier") once a case-study page exists;
// rows without one are not clickable yet. Add an optional `metric: { value: "+28%", label: "…" }` to show a number on the right.
export const caseStudies = [
  {
    image: undefined as string | undefined, // 16:9 cover, e.g. "/work/carrier.jpg"
    title: "Carrier HVAC systems for global residential and commercial buildings", // example title; replace with the real one
    summary: "Reimagining how people experience their air conditioning, in homes, offices and beyond.",
    href: undefined as string | undefined,
  },
  {
    image: undefined as string | undefined,
    title: "Redesigning the onboarding flow for Ambient AI", // example title; replace with the real one
    summary: "Case study coming soon.",
    href: undefined as string | undefined,
  },
  {
    image: undefined as string | undefined,
    title: "Netcore Unbxd case study title coming soon",
    summary: "Case study coming soon.",
    href: undefined as string | undefined,
  },
];

export type NavItem = {
  id: string;
  label: string;
  /** Set for links that leave the page. They open in a new tab and have no scroll-spy. */
  href?: string;
};

// "Home" is the name on the left, so it isn't repeated here.
export const nav: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "thinking", label: "Thinking" },
  // { id: "about", label: "About" }, // add back when the About section ships (see /explore/about)
  { id: "resume", label: "Resume", href: "/resume?src=nav" },
];

export type SectionId = "home" | "work" | "projects" | "thinking" | "about" | "contact";
