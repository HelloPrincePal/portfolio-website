import { clients } from "@/lib/content";

type Client = (typeof clients)[number];

/** One logo: always the same ink colour; hover only deepens it. Links to the company site. */
function Logo({ c, hidden = false }: { c: Client; hidden?: boolean }) {
  return (
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.name}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      data-cursor
      className="flex shrink-0 justify-center opacity-45 transition-opacity duration-300 hover:opacity-90 focus-visible:opacity-90"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/logos/${c.file}`} alt={hidden ? "" : c.name} className="h-7 w-32 object-contain md:h-8" />
    </a>
  );
}

/**
 * Desktop (lg+): all logos on a single static row.
 * Smaller screens: the same single row scrolls slowly as a marquee (second copy is hidden from screen readers).
 */
export function LogoStrip() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="bg-white py-16 md:py-20">
      <h2 id="clients-title" className="px-6 text-center text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
        Companies I’ve worked with
      </h2>

      <ul className="mx-auto mt-10 hidden max-w-7xl items-center justify-center gap-x-14 px-6 lg:flex">
        {clients.map((c) => (
          <li key={c.name}><Logo c={c} /></li>
        ))}
      </ul>

      <div className="marquee-mask mt-10 overflow-hidden lg:hidden">
        <ul className="marquee flex w-max items-center gap-x-12 pr-12">
          {clients.map((c) => (
            <li key={c.name}><Logo c={c} /></li>
          ))}
          {clients.map((c) => (
            <li key={`${c.name}-dup`} aria-hidden><Logo c={c} hidden /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
