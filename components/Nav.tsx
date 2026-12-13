"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/content";

/** Highlights the link of whichever section is currently in view. */
function useActiveSection() {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const els = nav.filter((n) => !n.href).map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/* Frosted-glass surface: translucent fill, blur + saturation, bright rim, soft shadow. */
const glass =
  "bg-white/35 backdrop-blur-xl backdrop-saturate-150 border border-white/60 " +
  "shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_10px_30px_-10px_rgb(43_27_23/0.25)]";

export function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
      className="fixed inset-x-3 top-3 z-40 mx-auto max-w-2xl md:top-5"
    >
      <div className={`flex items-center justify-between rounded-pill py-1.5 pl-5 pr-1.5 md:pr-2 ${glass}`}>
        <a href="#home" data-cursor className="display text-lg font-semibold tracking-tight">
          {profile.name}
        </a>

        {/* desktop links */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href ?? `#${item.id}`}
              {...(item.href ? { target: "_blank", rel: "noopener" } : {})}
              data-cursor
              aria-current={active === item.id ? "page" : undefined}
              className="group/link relative isolate rounded-pill px-4 py-2 text-[0.8rem] font-medium text-ink/70 transition-colors hover:text-ink aria-[current=page]:text-ink"
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-glass"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-pill bg-white/70 shadow-[inset_0_1px_0_#fff,0_2px_8px_rgb(43_27_23/0.12)]"
                />
              )}
              <span className="roll relative block overflow-hidden">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover/link:-translate-y-full">{item.label}{item.href && " ↗"}</span>
                <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover/link:translate-y-0">{item.label}{item.href && " ↗"}</span>
              </span>
            </a>
          ))}
        </nav>

        {/* mobile menu button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid size-10 place-items-center rounded-full bg-ink text-paper transition-transform active:scale-90 md:hidden"
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className={`mt-2 flex flex-col gap-1 rounded-[2rem] p-2.5 md:hidden ${glass}`}
          >
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href ?? `#${item.id}`}
                  {...(item.href ? { target: "_blank", rel: "noopener" } : {})}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? "page" : undefined}
                  className="flex items-center justify-between rounded-full px-4 py-3 text-sm font-medium aria-[current=page]:bg-white/70"
                >
                  {item.label}{item.href && " ↗"}
                  {active === item.id && <span className="size-1.5 rounded-full bg-ink" />}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
