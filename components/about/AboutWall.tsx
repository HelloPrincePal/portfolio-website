import type { Story } from "@/lib/stories";
import { AboutHeader } from "./AboutHeader";
import { StoryCard } from "./StoryCard";

/** B · Wall. Tidy masonry: cards keep their own shapes (wide, square, tall) and pack into columns. Calmer, no tilt. */
export function AboutWall({ stories }: { stories: Story[] }) {
  return (
    <section id="about" aria-label="About me" className="bg-grid px-6 pb-28 pt-20 md:px-[8vw] md:pt-28">
      <div className="mx-auto max-w-6xl">
        <AboutHeader align="left" />
        <ul className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {stories.map((s, i) => (
            <li key={s.id} className="mb-6 break-inside-avoid">
              <StoryCard story={s} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
