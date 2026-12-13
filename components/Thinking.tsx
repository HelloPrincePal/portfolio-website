"use client";

import { motion } from "motion/react";
import { lead } from "@/lib/thinking";

/** Thinking:  Closest to the reference: an eyebrow, then one bold line per thought. Hover one and the rest fade back. */
export function Thinking({ thoughts }: { thoughts: string[] }) {
  return (
    <section id="thinking" aria-labelledby="thinking-a" className="bg-white px-6 py-20 md:px-[8vw] md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="thinking-a" className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
          {lead}…
        </h2>
        <ul className="group/list mt-8 space-y-4 md:space-y-5">
          {thoughts.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 140, damping: 20 }}
            >
              <p className="display w-fit cursor-default text-[clamp(1.5rem,3.4vw,2.6rem)] font-semibold leading-tight tracking-[-0.02em] transition-opacity duration-300 group-hover/list:opacity-30 hover:!opacity-100">
                {t}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
