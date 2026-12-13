import { nav, profile } from "@/lib/content";

/** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yourname.dev). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: profile.name,
  jobTitle: "Design Engineer",
  title: `${profile.name} | Design Engineer`,
  description:
    "Prince Pal is a design engineer who designs products and builds them in code. Portfolio of product design work, projects and writing.",
  // Only what is true and stated: used for schema.org + llms.txt.
  knowsAbout: ["Product design", "Design engineering", "Interface design", "Front-end prototyping"],
  sameAs: [
    "https://www.linkedin.com/in/theprincepal/",
    "https://github.com/HelloPrincePal",
    "https://www.instagram.com/princepal.me/",
    "https://x.com/princepal_me",
  ] as string[],
  employer: { name: profile.now.company, url: profile.now.url },
};

/** Pages that exist today. Add to this list as sections/pages ship, and sitemap + llms.txt update themselves. */
export const pages = [{ path: "/", title: "Home", summary: "Introduction, current role and navigation to all sections." },
  { path: "/resume", title: "Resume", summary: "Resume (PDF) to read or download." },
];

export const sections = nav.map((n) => n.label);
