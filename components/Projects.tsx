"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import { Cover, ProjectsHeader, StatusPill } from "@/components/ProjectParts";

const FIRST = 9;

/** Projects: an image gallery. Covers only; name, status and description appear in an overlay on hover (always visible on touch screens). */
export function Projects({ projects }: { projects: Project[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.slice(0, FIRST);

  return (
    <section id="projects" aria-label="Projects" className="bg-white px-6 py-20 md:px-[8vw] md:py-28">
      <div className="mx-auto max-w-6xl">
        <ProjectsHeader align="left" />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => {
            const inner = (
              <>
                <Cover project={p} index={i} size="md" className="transition-transform duration-500 group-hover/g:scale-105" />
                <div className="absolute inset-0 flex flex-col justify-end bg-ink/70 p-5 text-paper opacity-0 transition-opacity duration-300 group-hover/g:opacity-100 group-focus-visible/g:opacity-100 [@media(hover:none)]:bg-ink/0 [@media(hover:none)]:bg-gradient-to-t [@media(hover:none)]:from-ink/80 [@media(hover:none)]:to-transparent [@media(hover:none)]:opacity-100 max-md:bg-ink/0 max-md:bg-gradient-to-t max-md:from-ink/80 max-md:to-transparent max-md:opacity-100">
                  <StatusPill status={p.status} className="mb-2 w-fit !bg-paper !text-ink" />
                  <h3 className="display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm opacity-90">{p.description}</p>
                </div>
              </>
            );
            const cls = "group/g relative block overflow-hidden rounded-2xl border border-ink/10";
            return (
              <li key={p.id}>
                {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}
              </li>
            );
          })}
        </ul>
        {projects.length > FIRST && (
          <div className="mt-8 text-center">
            <button onClick={() => setAll((a) => !a)} data-cursor className="rounded-pill border border-ink/15 px-5 py-2.5 text-sm font-medium transition hover:border-ink">
              {all ? "Show fewer" : `Show all ${projects.length}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
