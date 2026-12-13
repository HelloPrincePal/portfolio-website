import type { Project, ProjectStatus } from "@/lib/projects";
import { statusLabel } from "@/lib/projects";
import { Sparkle } from "@/components/ui/Sparkle";

const pillStyle: Record<ProjectStatus, string> = {
  live: "bg-sky text-ink",
  "in-progress": "bg-[#fdebc8] text-ink",
  "coming-soon": "bg-paper-2 text-ink-soft",
};

export function StatusPill({ status, className = "" }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-pill px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] ${pillStyle[status]} ${className}`}
    >
      {statusLabel[status]}
    </span>
  );
}

const tints = ["#dce8f7", "#fde3d3", "#e4efd8", "#ece3f7", "#f7efcf", "#dfe8e9"];

/** 16:9 cover. Shows the image when there is one, otherwise a tinted placeholder with the project name. */
export function Cover({
  project, index = 0, size = "md", className = "",
}: { project: Project; index?: number; size?: "xs" | "sm" | "md" | "lg"; className?: string }) {
  const text = { xs: "text-[0.7rem]", sm: "text-lg", md: "text-2xl md:text-3xl", lg: "text-3xl md:text-5xl" }[size];
  return (
    <div className={`relative aspect-video w-full overflow-hidden ${className}`} style={{ background: tints[index % tints.length] }}>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full w-full place-items-center px-3 text-center">
          <span className={`display font-black leading-none tracking-[-0.03em] text-ink/80 ${text}`}>{project.name}</span>
        </div>
      )}
    </div>
  );
}

/** "Explore →" pill when the project has a link; a quiet label when it doesn't. */
export function ExploreLink({ project, className = "" }: { project: Project; className?: string }) {
  if (!project.url) {
    return (
      <span className={`inline-flex items-center rounded-pill bg-paper-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft ${className}`}>
        {project.status === "live" ? "Link soon" : "Not public yet"}
      </span>
    );
  }
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor
      className={`group inline-flex items-center gap-2 rounded-pill bg-ink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-black ${className}`}
    >
      Explore
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </a>
  );
}

export function ProjectsHeader({ align = "center" }: { align?: "center" | "left" }) {
  return (
    <header className={align === "center" ? "text-center" : ""}>
      <h2 className="display inline-flex items-center gap-3 text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
        Projects <Sparkle className="size-[0.55em]" />
      </h2>
      <p className={`mt-4 text-lg text-ink-soft md:text-xl ${align === "center" ? "mx-auto" : ""} max-w-xl`}>
        A growing collection of things that now exist.
      </p>
    </header>
  );
}

export const cardShadow = "shadow-[0_18px_40px_-24px_rgb(43_27_23/0.35)]";
