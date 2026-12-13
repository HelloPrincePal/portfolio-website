import { caseStudies } from "@/lib/content";
import { WorkList } from "@/components/WorkList";

/**
 * Work section: a numbered list of case studies. Titles are sentence-length (they wrap to 2-3 lines),
 * so the title column gets the most room. Rows link out once a case-study page (`href`) exists.
 */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-white px-6 pb-24 pt-20 md:px-[8vw] md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="work-title" className="display text-[clamp(3.5rem,10vw,7rem)] font-semibold leading-none tracking-[-0.04em]">
          Work
        </h2>
        <p className="mt-5 max-w-xl text-lg text-ink-soft md:text-xl">
          Selected work: the problem, the decisions I made, and what changed.
        </p>

        <WorkList items={caseStudies} />
      </div>
    </section>
  );
}
