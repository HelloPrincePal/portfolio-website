"use client";

import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Fx = { x?: number[]; y?: number[]; rotate?: number[]; scale?: number[] };

export type ObjectSpec = {
  id: string;
  label: string;
  /** One-row WebP sprite sheet in /public/objects (made by scripts/build-sprites.py). Frame 1 is the resting pose. */
  sprite: string;
  /** Number of frames in the sprite sheet. */
  frames: number;
  /** Play the frames forward then backward, with a zoom in/out, and always finish the whole cycle (e.g. laptop opens then closes). */
  pingpong?: boolean;
  /** Section to scroll to on click. Omit for toys that only play an animation. */
  target?: string;
  /** Parallax strength: bigger = moves more with the pointer. */
  depth: number;
  /** Mobile (m) and desktop (d) position as % of the hero, and width. */
  m: { x: string; y: string; w: string };
  d: { x: string; y: string; w: string };
  rotate: number;
  floatSeconds: number;
  /** One-shot animation played on click. */
  fx: Fx;
};

export function FloatingObject({
  spec, index, px, py,
}: {
  spec: ObjectSpec;
  index: number;
  /** Pointer position over the hero, normalised to -1…1 */
  px: MotionValue<number>;
  py: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [fired, setFired] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const [playing, setPlaying] = useState(false);
  const dragged = useRef(false);

  useEffect(() => setCanDrag(window.matchMedia("(pointer: fine)").matches), []);
  // Ping-pong objects start their cycle on hover/tap and finish it even if the pointer leaves early.
  const active = hovered || fired;
  useEffect(() => {
    if (spec.pingpong && active) setPlaying(true);
  }, [active, spec.pingpong]);

  const x = useSpring(useTransform(px, [-1, 1], [-spec.depth * 18, spec.depth * 18]), { stiffness: 80, damping: 18 });
  const y = useSpring(useTransform(py, [-1, 1], [-spec.depth * 18, spec.depth * 18]), { stiffness: 80, damping: 18 });

  const activate = () => {
    if (dragged.current) return;
    setFired(true);
    window.setTimeout(() => setFired(false), 900);
    if (spec.target) {
      window.setTimeout(() => document.getElementById(spec.target!)?.scrollIntoView({ behavior: "smooth" }), 450);
    }
  };

  return (
    <motion.div
      style={
        {
          x: reduce ? 0 : x, y: reduce ? 0 : y,
          "--mx": spec.m.x, "--my": spec.m.y, "--mw": spec.m.w,
          "--dx": spec.d.x, "--dy": spec.d.y, "--dw": spec.d.w,
        } as React.CSSProperties
      }
      className="absolute z-0 hover:z-20 focus-within:z-20 left-(--mx) top-(--my) w-(--mw) md:left-(--dx) md:top-(--dy) md:w-(--dw)"
    >
      <motion.button
        type="button"
        data-cursor
        aria-label={spec.target ? `${spec.label} — go to section` : spec.label}
        data-active={hovered || fired}
        className="obj group relative block w-full cursor-grab touch-manipulation select-none active:cursor-grabbing"
        initial={{ opacity: 0, scale: 0.5, rotate: spec.rotate - 12 }}
        animate={{ opacity: 1, scale: 1, rotate: spec.rotate }}
        transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.25 + index * 0.09 }}
        whileHover={{ scale: 1.08, rotate: spec.rotate + 4 }}
        whileTap={{ scale: 0.94 }}
        drag={canDrag}
        dragSnapToOrigin
        dragElastic={0.55}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={() => window.setTimeout(() => (dragged.current = false), 60)}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={activate}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0], rotate: [0, 1.2, 0] }}
          transition={{ duration: spec.floatSeconds, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div animate={fired ? spec.fx : { x: 0, y: 0, rotate: 0, scale: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }}>
            <div
              role="img"
              aria-label={spec.label}
              className="sprite aspect-square w-full"
              data-pp={spec.pingpong ? "" : undefined}
              data-play={spec.pingpong ? playing : undefined}
              onAnimationEnd={(e) => e.animationName === "sprite-pingpong" && setPlaying(false)}
              style={{ backgroundImage: `url(${spec.sprite})`, "--frames": spec.frames, "--steps": spec.frames - 1 } as React.CSSProperties}
            />
          </motion.div>
        </motion.div>
        <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-pill bg-ink px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-paper opacity-0 transition-opacity duration-200 group-data-[active=true]:opacity-100 max-md:hidden">
          {spec.label}
        </span>
      </motion.button>
    </motion.div>
  );
}
