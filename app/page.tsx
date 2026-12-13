import { Hero } from "@/components/hero/Hero";
import { LogoStrip } from "@/components/LogoStrip";
import { Work } from "@/components/Work";
import { Projects } from "@/components/Projects";
import { projects } from "@/lib/projects";
import { Thinking } from "@/components/Thinking";
import { TheEnd } from "@/components/TheEnd";
import { thoughts } from "@/lib/thinking";
import { Nav } from "@/components/Nav";
import { CursorBlob } from "@/components/CursorBlob";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Work />
        <Projects projects={projects} />
        <Thinking thoughts={thoughts} />
        {/* About Me goes here once its layout is chosen */}
        <TheEnd />
      </main>
      <CursorBlob />
    </>
  );
}
