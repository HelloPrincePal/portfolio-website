import { notFound } from "next/navigation";
import {
  Fraunces, Instrument_Serif, DM_Serif_Display, Young_Serif, Gloock, Playfair_Display,
  Bricolage_Grotesque, Syne, Unbounded, Familjen_Grotesk, Caprasimo, Space_Grotesk,
} from "next/font/google";

export const metadata = { robots: { index: false, follow: false } };

// Temporary comparison page: pick a display font for the name, then delete this route.
const fraunces = Fraunces({ subsets: ["latin"], weight: "900" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400" });
const young = Young_Serif({ subsets: ["latin"], weight: "400" });
const gloock = Gloock({ subsets: ["latin"], weight: "400" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: "900" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: "800" });
const syne = Syne({ subsets: ["latin"], weight: "800" });
const unbounded = Unbounded({ subsets: ["latin"], weight: "700" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], weight: "700" });
const caprasimo = Caprasimo({ subsets: ["latin"], weight: "400" });
const space = Space_Grotesk({ subsets: ["latin"], weight: "700" });

const fonts = [
  { name: "Fraunces Black (current)", f: fraunces, note: "soft, quirky serif" },
  { name: "Instrument Serif", f: instrument, note: "elegant, editorial, lighter" },
  { name: "DM Serif Display", f: dmSerif, note: "high contrast, classic" },
  { name: "Young Serif", f: young, note: "warm, sturdy, friendly" },
  { name: "Gloock", f: gloock, note: "sharp, high-fashion serif" },
  { name: "Playfair Display Black", f: playfair, note: "dramatic, magazine" },
  { name: "Caprasimo", f: caprasimo, note: "chunky, retro, playful" },
  { name: "Bricolage Grotesque", f: bricolage, note: "quirky sans (close to your first version)" },
  { name: "Syne ExtraBold", f: syne, note: "wide, art-gallery, bold" },
  { name: "Unbounded", f: unbounded, note: "rounded, techy, futuristic" },
  { name: "Familjen Grotesk", f: familjen, note: "neutral, modern, calm" },
  { name: "Space Grotesk", f: space, note: "engineer-y, geometric" },
];

export default function FontsPage() {
  if (process.env.NODE_ENV === "production") notFound(); // preview only
  return (
    <main className="bg-grid min-h-svh px-6 py-12 md:px-12">
      <h1 className="mb-2 text-sm font-semibold uppercase tracking-widest">Font options for “Prince Pal”</h1>
      <p className="mb-10 text-sm text-ink-soft">Tell me the number you like. This page is temporary.</p>
      <div className="grid gap-6 md:grid-cols-2">
        {fonts.map(({ name, f, note }, i) => (
          <section key={name} className="rounded-3xl border border-ink/10 bg-white/60 p-6 backdrop-blur">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-ink-soft">{i + 1}. {name} · {note}</p>
            <p className={`${f.className} text-xl text-ink/70`}>Hi, I’m</p>
            <p className={`${f.className} text-6xl leading-none tracking-tight text-ink md:text-7xl`}>Prince Pal</p>
            <p className={`${f.className} mt-4 text-lg text-ink/80`}>Design engineer at Carrier Technologies</p>
          </section>
        ))}
      </div>
    </main>
  );
}
