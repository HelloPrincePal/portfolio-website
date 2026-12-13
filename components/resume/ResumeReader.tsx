"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { ResumeToolbar } from "./ResumeToolbar";

/**
 * The real PDF, shown by the browser's own viewer (selectable text, search, zoom, print) on a dark page.
 * Phones can't show a PDF inside a page properly, so there a button opens the real PDF in the phone's own viewer.
 */
export function ResumeReader() {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const tags = useRef("");

  useEffect(() => {
    setDesktop(window.matchMedia("(min-width: 768px) and (hover: hover)").matches);
    // the toolbar clears ?src/?from from the URL after recording them, so grab them first
    const t = JSON.parse(sessionStorage.getItem("resume_tags") ?? "{}") as Record<string, string>;
    tags.current = new URLSearchParams(Object.entries(t).filter(([, v]) => v)).toString();
  }, []);

  // Print the PDF itself (not the page). If the browser blocks printing inside the frame, open the PDF so they can print it there.
  const print = () => {
    track("print");
    try {
      frame.current?.contentWindow?.focus();
      frame.current?.contentWindow?.print();
    } catch {
      window.open("/resume/file", "_blank", "noopener");
    }
  };

  return (
    <div className="flex h-svh flex-col bg-[#161312]">
      <ResumeToolbar onPrint={print} />

      {desktop === true && (
        <iframe
          ref={frame}
          src={`/resume/file${tags.current ? `?${tags.current}` : ""}#toolbar=0&navpanes=0&view=FitH`}
          title="Prince Pal's resume (PDF)"
          className="mx-auto w-full max-w-[880px] flex-1 border-0 bg-[#161312]"
        />
      )}

      {desktop === false && (
        <main className="grid flex-1 place-items-center px-6 text-center">
          <div className="max-w-xs">
            <h2 className="display text-3xl font-semibold text-white">Prince Pal’s resume</h2>
            <p className="mt-3 text-sm text-white/65">
              Phones can’t show a PDF inside a page, so it opens in your phone’s own PDF viewer, where you can read, zoom, search and copy the text.
            </p>
            <a
              href={`/resume/file${tags.current ? `?${tags.current}` : ""}`}
              onClick={() => track("open_new_tab")}
              className="mt-6 block rounded-pill bg-white py-3.5 text-sm font-bold text-[#161312]"
            >
              Open the PDF
            </a>
          </div>
        </main>
      )}
    </div>
  );
}
