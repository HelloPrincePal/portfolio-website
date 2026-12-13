import type { Metadata } from "next";
import { LinkBuilder } from "@/components/resume/LinkBuilder";

export const metadata: Metadata = { title: "Resume link builder", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main className="bg-grid min-h-svh px-6 pb-20 pt-28 md:px-[8vw]">
      <div className="mx-auto max-w-xl">
        <h1 className="display text-4xl font-semibold tracking-[-0.03em]">Resume link builder</h1>
        <p className="mt-3 text-ink-soft">Send these instead of the plain link. Each visit and download is then counted against its tag. Private to you; not indexed.</p>
        <div className="mt-8"><LinkBuilder /></div>
      </div>
    </main>
  );
}
