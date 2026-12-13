export const socials = [
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/theprincepal/" },
  { id: "github", name: "GitHub", href: "https://github.com/HelloPrincePal" },
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/princepal.me/" },
  { id: "x", name: "X (Twitter)", href: "https://x.com/princepal_me" },
  { id: "mail", name: "Email", href: "mailto:HelloPrincePal@gmail.com" },
] as const;

/** The resume page (viewer + download). The PDF itself lives in /private and is served by tracked routes. */
export const resumeHref = "/resume";
