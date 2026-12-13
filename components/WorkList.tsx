"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type Item = {
  title: string;
  summary: string;
  image?: string;
  metric?: { value: string; label: string };
  href?: string;
};

/**
 * Numbered case-study rows. On desktop, hovering a row darkens its background and shows a 16:9 cover image
 * that trails the cursor (placeholder until the case study has an `image`). On phones the cover sits above the row.
 */
export function WorkList({ items }: { items: Item[] }) {
  const hasMetric = items.some((i) => i.metric);
  const [active, setActive] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.5 });

  useEffect(() => setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  const current = active !== null ? items[active] : null;

  return (
    <>
      <ol
        className="mt-12 border-t-2 border-ink md:mt-16"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {items.map((c, i) => {
          const row = (
            <>
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt={c.title} className="aspect-video w-full rounded-xl object-cover md:hidden" />
              )}
              <span className="text-xs font-medium tracking-widest text-ink-soft md:pt-2">{String(i + 1).padStart(2, "0")}</span>

              <div>
                <h3 className="display max-w-[28ch] text-balance text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.15] tracking-[-0.02em]">
                  {c.title}
                </h3>
              </div>

              <p className="max-w-md text-base leading-relaxed text-ink-soft md:text-[1.05rem]">{c.summary}</p>

              {hasMetric && (
                <div className="md:text-right">
                  {c.metric && (
                    <>
                      <p className="display text-3xl md:text-4xl">{c.metric.value}</p>
                      <p className="mt-1 text-xs text-ink-soft">{c.metric.label}</p>
                    </>
                  )}
                </div>
              )}
            </>
          );
          const cls =
            "grid gap-x-8 gap-y-4 border-b border-ink/10 py-8 transition-colors duration-300 hover:bg-[#efece4] " +
            `${hasMetric ? "md:grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)_8rem]" : "md:grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)]"} md:items-start md:px-6 md:py-10`;
          return (
            <li key={c.title} onPointerEnter={() => setActive(i)}>
              {c.href ? (
                <a href={c.href} data-cursor className={cls}>{row}</a>
              ) : (
                <div className={cls}>{row}</div>
              )}
            </li>
          );
        })}
      </ol>

      {fine && (
        <AnimatePresence>
          {current && (
            <motion.div
              key="preview"
              aria-hidden
              style={{ x: sx, y: sy }}
              className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <motion.div
                key={active}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="aspect-video w-[clamp(166px,15.4vw,256px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-20px_rgb(43_27_23/0.45)] ring-1 ring-ink/10"
              >
                {current.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={current.image} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="bg-grid grid h-full w-full place-items-center bg-paper text-center">
                    <div>
                      <p className="display px-4 text-lg font-semibold leading-tight">{current.title}</p>
                      <p className="mt-1 text-[0.65rem] font-medium uppercase tracking-widest text-ink-soft">16:9 cover image</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
