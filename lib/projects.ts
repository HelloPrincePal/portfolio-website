export type ProjectStatus = "live" | "in-progress" | "coming-soon";

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  /** Link for the Explore button. Omit until the project is public. */
  url?: string;
  /** 16:9 cover (e.g. "/projects/ad-grabber.jpg" saved in public/projects/). A tinted placeholder shows without one. */
  image?: string;
  /** Shown larger in the "featured" layouts. */
  featured?: boolean;
  tags?: string[];
};

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  "coming-soon": "Coming soon",
};

// Things I'm building and shipping. Add new ones at the top. Add `url`/`image` as they become available.
export const projects: Project[] = [
  {
    id: "ad-grabber",
    name: "Ad Grabber",
    description:
      "Copy the debug info from a YouTube ad, paste it into the site, and get the link to that ad.",
    status: "live",
    url: "https://www.adgrabber.in/",
    featured: true,
    tags: ["Web app", "YouTube"],
  },
  {
    id: "droid-tether",
    name: "Droid Tether",
    description:
      "Share your Android phone’s internet with your Mac over a USB-C cable. Install it with a single terminal command.",
    status: "live",
    url: "https://github.com/HelloPrincePal/DroidTether",
    featured: true,
    tags: ["macOS", "CLI", "Open source"],
  },
  {
    id: "snapmap",
    name: "SnapMap",
    description:
      "Generate, colour and export clean SVG maps of the world, any country or any state, right in the browser.",
    status: "live",
    url: "https://helloprincepal.github.io/SnapMap/",
    tags: ["Web app", "SVG", "Open source"],
  },
];
