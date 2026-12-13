import type { Story } from "@/lib/stories";
import { AboutHeader } from "./AboutHeader";
import { StoryCard } from "./StoryCard";

const tilts = [-2.2, 1.6, -1.2, 2, -1.8, 1.2, -1, 1.8];

/** A · Scatter. Three loose columns; cards tilt, float and sit at different heights like things pinned to a board. */
export function AboutScatter({ stories }: { stories: Story[] }) {
  return (
    <section id="about" aria-label="About me" className="bg-grid px-6 pb-32 pt-20 md:px-[8vw] md:pt-28">
      <div className="mx-auto max-w-6xl">
        <AboutHeader />
        <ul className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s, i) => (
            <li key={s.id} className="lg:[&:nth-child(3n+2)]:translate-y-14 lg:[&:nth-child(3n)]:translate-y-5">
              <StoryCard story={s} index={i} tilt={tilts[i % tilts.length]} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
