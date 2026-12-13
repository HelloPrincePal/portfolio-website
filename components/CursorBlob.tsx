"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** A soft ink dot that trails the pointer and swells over anything with data-cursor. Hidden on touch. */
export function CursorBlob() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setBig(!!(e.target as HTMLElement | null)?.closest?.("[data-cursor], a, button"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="cursor-blob pointer-events-none fixed left-0 top-0 z-50 -ml-2.5 -mt-2.5 size-5 rounded-full bg-ink"
      style={{ x: sx, y: sy }}
      animate={{ scale: big ? 0.35 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    />
  );
}
