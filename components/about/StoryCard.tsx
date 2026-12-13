"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Story } from "@/lib/stories";

const tints = ["#dce8f7", "#fde3d3", "#e4efd8", "#ece3f7", "#f7efcf", "#dfe8e9"];

/** Cycles an index every `ms` (off for reduced motion or when paused). */
function useCycle(length: number, ms: number, paused = false) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (length < 2 || paused || reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms, paused, reduce]);
  return [i, setI] as const;
}

function Images({ images, alt }: { images: string[]; alt: string }) {
  const [i] = useCycle(images.length, 3200);
  return (
    <div className="absolute inset-0">
      {images.map((src, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt={n === 0 ? alt : ""} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      {images.length > 1 && (
        <div aria-hidden className="absolute left-4 top-4 flex gap-1.5">
          {images.map((_, n) => <span key={n} className={`h-1 rounded-full bg-white transition-all duration-500 ${n === i ? "w-5 opacity-100" : "w-1.5 opacity-60"}`} />)}
        </div>
      )}
    </div>
  );
}

function Music({ tracks, tint }: { tracks: Extract<Story, { kind: "music" }>["tracks"]; tint: string }) {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const track = tracks[t];

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    if (playing && track.src) a.play().catch(() => setPlaying(false));
    else a.pause();
  }, [playing, t, track.src]);

  const next = () => setT((n) => (n + 1) % tracks.length);

  return (
    <div className="absolute inset-0 grid place-items-center" style={{ background: tint }}>
      {/* vinyl */}
      <div
        aria-hidden
        className="grid size-[58%] place-items-center rounded-full bg-[conic-gradient(from_0deg,#2b1b17,#4a3630,#2b1b17,#4a3630,#2b1b17)] shadow-[0_20px_40px_-18px_rgb(43_27_23/0.6)]"
        style={{ animation: playing ? "spin 6s linear infinite" : "none" }}
      >
        <div className="size-[30%] rounded-full bg-paper" />
      </div>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause" : "Play"}
        data-cursor
        className="absolute left-1/2 top-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-lg transition-transform hover:scale-110 active:scale-95"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="size-5 fill-current"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z" /></svg>
        )}
      </button>
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3 text-xs font-semibold text-ink">
        <span className="rounded-pill bg-paper/80 px-3 py-1.5 backdrop-blur">{track.title} · {track.artist}</span>
        <button type="button" onClick={next} aria-label="Next track" data-cursor className="rounded-pill bg-paper/80 px-3 py-1.5 backdrop-blur transition hover:bg-paper">Next ›</button>
      </div>
      {playing && (
        <div aria-hidden className="absolute bottom-4 left-4 flex h-5 items-end gap-1">
          {[0, 1, 2, 3].map((b) => <span key={b} className="w-1 rounded-full bg-ink" style={{ height: "100%", animation: `eq 0.9s ease-in-out ${b * 0.15}s infinite alternate` }} />)}
        </div>
      )}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      {track.src && <audio ref={audio} src={track.src} onEnded={next} preload="none" />}
    </div>
  );
}

function Books({ books }: { books: Extract<Story, { kind: "books" }>["books"] }) {
  const [i] = useCycle(books.length, 2800);
  const b = books[i];
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden" style={{ background: "#f3efe6" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={b.title}
          initial={{ x: 60, opacity: 0, rotate: 4 }}
          animate={{ x: 0, opacity: 1, rotate: -2 }}
          exit={{ x: -60, opacity: 0, rotate: -6 }}
          transition={{ type: "spring", stiffness: 160, damping: 20 }}
          className="relative aspect-[2/3] h-[68%] overflow-hidden rounded-r-lg rounded-l-sm shadow-[0_24px_40px_-16px_rgb(43_27_23/0.5)]"
          style={{ background: b.color }}
        >
          {b.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={b.cover} alt={b.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col justify-between p-4">
              <p className="display text-xl font-black leading-tight tracking-tight">{b.title}</p>
              <p className="text-xs font-medium uppercase tracking-widest text-ink/60">{b.author}</p>
            </div>
          )}
          <span aria-hidden className="absolute inset-y-0 left-0 w-2 bg-ink/15" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Video({ video, poster, hovered }: { video: string; poster?: string; hovered: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (hovered) v.play().catch(() => {});
    else v.pause();
  }, [hovered]);
  return <video ref={ref} src={video} poster={poster} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />;
}

const ratioClass = { landscape: "aspect-[4/3]", square: "aspect-square", portrait: "aspect-[4/5]" } as const;

/**
 * A story: just the media until you hover, then the heading and description slide up.
 * On touch screens (no hover) the caption is always visible.
 */
export function StoryCard({
  story, index = 0, tilt = 0, fixedRatio = true,
}: { story: Story; index?: number; tilt?: number; fixedRatio?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const tint = tints[index % tints.length];

  return (
    <motion.article
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 30, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className="group/story"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
        className={`relative overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_50px_-24px_rgb(43_27_23/0.45)] ring-1 ring-ink/10 ${fixedRatio ? ratioClass[story.ratio ?? "landscape"] : ""}`}
      >
        {story.kind === "images" && <Images images={story.images} alt={story.title} />}
        {story.kind === "music" && <Music tracks={story.tracks} tint={tint} />}
        {story.kind === "books" && <Books books={story.books} />}
        {story.kind === "video" && <Video video={story.video} poster={story.poster} hovered={hovered} />}
        {story.kind === "soon" && (
          <div className="absolute inset-0 grid place-items-center px-6 text-center" style={{ background: tint }}>
            <span className="display text-3xl font-black leading-tight tracking-[-0.03em] text-ink/70">{story.title}</span>
          </div>
        )}

        {story.kind !== "soon" && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/55 to-transparent px-5 pb-5 pt-20 text-paper opacity-0 transition-all duration-300 group-hover/story:opacity-100 [@media(hover:none)]:opacity-100">
            <h3 className="display translate-y-2 text-lg font-semibold leading-tight transition-transform duration-300 group-hover/story:translate-y-0 [@media(hover:none)]:translate-y-0 md:text-xl">{story.title}</h3>
            <p className="mt-1.5 translate-y-2 text-sm leading-snug text-paper/85 transition-transform delay-75 duration-300 group-hover/story:translate-y-0 [@media(hover:none)]:translate-y-0">{story.description}</p>
          </div>
        )}
        {story.kind === "soon" && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 text-center text-sm text-ink/60 opacity-0 transition-opacity duration-300 group-hover/story:opacity-100 [@media(hover:none)]:opacity-100">{story.description}</div>
        )}
      </motion.div>
    </motion.article>
  );
}
