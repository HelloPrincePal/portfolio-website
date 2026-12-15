"use client";

import { motion, useMotionValue } from "motion/react";
import { Fragment } from "react";
import { profile } from "@/lib/content";
import { Pill } from "@/components/ui/Pill";
import { Sparkle } from "@/components/ui/Sparkle";
import { FloatingObject, type ObjectSpec } from "./FloatingObject";

// Positions are % of the hero box. m = mobile layout, d = desktop (md+).
// Sprite sheets live in /public/objects. Rebuild them with `python3 scripts/build-sprites.py`.
// The sprite plays once on hover, tap and focus; the click `fx` is just a small extra nudge.
const objects: ObjectSpec[] = [
  { id: "folder", sprite: "/objects/folder-sprite.webp", frames: 24, label: "My work", target: "work", depth: 0.8, rotate: -4, floatSeconds: 5.2,
    m: { x: "6%", y: "15%", w: "min(24vw,120px)" }, d: { x: "17%", y: "16%", w: "clamp(121px,12.1vw,209px)" },
    fx: { y: [0, -10, 0] } },
  { id: "cube", sprite: "/objects/cube-sprite.webp", frames: 24, label: "Solve me", depth: 1.2, rotate: 6, floatSeconds: 4.8,
    m: { x: "38%", y: "13%", w: "min(24vw,120px)" }, d: { x: "12%", y: "44%", w: "clamp(99px,9.9vw,176px)" },
    fx: { scale: [1, 1.08, 1] } },
  { id: "plane", sprite: "/objects/plane-sprite.webp", frames: 24, label: "Say hello", target: "contact", depth: 0.7, rotate: -8, floatSeconds: 5.8,
    m: { x: "41%", y: "73%", w: "min(18vw,90px)" }, d: { x: "76%", y: "46%", w: "clamp(77px,7.7vw,143px)" },
    fx: { x: [0, 40, 0], y: [0, -40, 0] } },
  { id: "laptop", sprite: "/objects/laptop-sprite.webp", frames: 24, label: "Projects", target: "projects", depth: 1.1, rotate: 5, floatSeconds: 6.1,
    m: { x: "5%", y: "78%", w: "min(30vw,150px)" }, d: { x: "68%", y: "9%", w: "clamp(143px,14.3vw,253px)" },
    fx: { scale: [1, 1.06, 1] } },
  { id: "brain", sprite: "/objects/brain-sprite.webp", frames: 24, label: "Thinking", target: "thinking", depth: 0.9, rotate: -3, floatSeconds: 5.5,
    m: { x: "62%", y: "75%", w: "min(28vw,140px)" }, d: { x: "63%", y: "66%", w: "clamp(121px,12.1vw,209px)" },
    fx: { scale: [1, 1.08, 1] } },
  { id: "slide", sprite: "/objects/slide-sprite.webp", frames: 24, label: "Wheee", depth: 0.6, rotate: 3, floatSeconds: 6.4,
    m: { x: "68%", y: "16%", w: "min(24vw,120px)" }, d: { x: "15%", y: "68%", w: "clamp(143px,14.3vw,253px)" },
    fx: { y: [0, -8, 0] } },
];

/** "*bold italic*" markers → <em> */
function RichLine({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") ? (
      <em key={i} className="font-semibold">{part.slice(1, -1)}</em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function Hero() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const { now } = profile;

  return (
    <section
      id="home"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      className="bg-grid relative min-h-svh overflow-hidden"
    >
      {objects.map((o, i) => (
        <FloatingObject key={o.id} spec={o} index={i} px={px} py={py} />
      ))}

      <div className="pointer-events-none relative z-10 flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: -4 }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.1 }}
          className="display text-xl text-ink/80 md:text-3xl"
        >
          {profile.greeting}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 18, delay: 0.2 }}
          className="display -mt-1 text-[clamp(3.2rem,10vw,7.5rem)] font-black leading-[0.95] tracking-[-0.035em]"
        >
          {profile.name}
          <span className="sr-only">, Design Engineer</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="display mt-5 max-w-[22rem] text-[1.05rem] leading-snug text-ink/90 md:mt-6 md:max-w-xl md:text-[1.35rem]"
        >
          <h2 className="font-normal"><RichLine text={profile.intro} /></h2>
          <p className="mt-3 text-[0.95rem] text-ink-soft md:text-[1.1rem]">
            {now.before}{" "}
            <a
              href={now.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="pointer-events-auto underline decoration-ink/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              {now.company}
            </a>
            , {now.after}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Pill href="#work">My work</Pill>
          <Pill href="#thinking" variant="soft" className="gap-2">My thoughts <Sparkle className="size-[1.1em]" /></Pill>
        </motion.div>
      </div>
    </section>
  );
}
