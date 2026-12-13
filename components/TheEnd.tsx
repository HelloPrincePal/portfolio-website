import { resumeHref, socials } from "@/lib/social";
import { socialIcons } from "@/components/ui/SocialIcons";
import { closing, ResumeButton } from "@/components/end/parts";

/** The end:  A taped photo on the right, text on the left, and a frosted-glass dock of links (matches the nav). */
export function TheEnd() {
  return (
    <section id="contact" aria-label="The end" className="bg-grid overflow-hidden px-6 py-24 md:px-[8vw] md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="order-2 md:order-1">
          <h2 className="display text-[clamp(2.6rem,6.5vw,5.25rem)] font-black leading-[0.95] tracking-[-0.04em]">
            {closing.line1}
            <span className="mt-2 block text-[0.55em] font-semibold italic tracking-[-0.02em] text-ink-soft">{closing.line2}</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ResumeButton />
            <ul className="flex items-center gap-1 rounded-pill border border-white/70 bg-white/45 p-1.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_10px_30px_-10px_rgb(43_27_23/0.25)] backdrop-blur-xl">
              {socials.map((s) => (
                <li key={s.id}>
                  <a href={s.href} aria-label={s.name} title={s.name} data-cursor className="grid size-11 place-items-center rounded-full text-ink/70 transition hover:bg-white hover:text-ink">
                    {socialIcons[s.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="sr-only"><a href={resumeHref}>Resume</a></p>
        </div>

        <figure className="relative order-1 mx-auto w-full max-w-xs rotate-3 bg-white p-3 pb-12 shadow-[0_30px_60px_-24px_rgb(43_27_23/0.5)] transition-transform duration-500 hover:rotate-0 md:order-2 md:max-w-sm">
          <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 bg-[#fdebc8]/80 shadow-sm" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about/me.jpg" alt="Prince Pal speaking with a microphone" className="aspect-square w-full object-cover" />
          <figcaption className="display absolute inset-x-0 bottom-3 text-center text-lg italic text-ink/70">me, mid-sentence</figcaption>
        </figure>
      </div>
    </section>
  );
}
