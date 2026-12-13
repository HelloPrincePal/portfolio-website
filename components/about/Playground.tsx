"use client";

import { useState } from "react";
import { stories } from "@/lib/stories";
import { AboutScatter } from "./AboutScatter";
import { AboutWall } from "./AboutWall";

const about = [
  { key: "A", name: "Scatter", note: "Loose, tilted cards floating at different heights. Playful. Hover for the story.", C: AboutScatter },
  { key: "B", name: "Wall", note: "Tidy masonry. Cards keep their own shapes (wide, square, tall). Calmer, packs more stories.", C: AboutWall },
] as const;


/** Temporary preview of About Me layouts. Tell me which letter to keep. */
export function Playground() {
  const [count, setCount] = useState(5);
  const list = stories.slice(0, count);
  return (
    <div className="bg-paper">
      <div className="sticky top-0 z-40 flex flex-wrap items-center gap-3 border-b border-ink/10 bg-white/90 px-6 py-3 backdrop-blur">
        <span className="text-xs font-semibold uppercase tracking-widest">Stories:</span>
        {[3, 5, 8].map((n) => (
          <button key={n} onClick={() => setCount(n)} className={`rounded-pill border px-4 py-1.5 text-sm ${count === n ? "border-ink bg-ink text-paper" : "border-ink/20"}`}>{n}</button>
        ))}
        <span className="ml-auto text-xs text-ink-soft">Temporary page</span>
      </div>

      {about.map((v) => ({ ...v, group: "About Me" })).map(({ key, name, note, C, group }) => (
        <div key={group + key} className="border-b-8 border-paper">
          <div className="bg-white px-6 py-4 md:px-[8vw]">
            <p className="text-sm font-bold">{group} · Option {key}: {name}</p>
            <p className="text-sm text-ink-soft">{note}</p>
          </div>
          <C stories={list} />
        </div>
      ))}
    </div>
  );
}
