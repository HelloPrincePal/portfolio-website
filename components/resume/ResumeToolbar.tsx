"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { tagSession, track } from "@/lib/analytics";

const TAG = /^[a-z0-9_-]{1,32}$/i;
const tidy = (v: string | null) => (v && TAG.test(v) ? v.toLowerCase() : undefined);

type Tags = { src?: string; from?: string };

/**
 * Top bar for the resume page: Copy link · Print · Download.
 *
 * Link tagging:  /resume?src=linkedin             a link I send (src = where I sent it)
 *                /resume?src=share&from=linkedin  made by "Copy link" when someone forwards it
 * Tags are read once, recorded, then removed from the address bar so a link copied from the URL bar isn't mislabelled.
 */
export function ResumeToolbar({ onPrint }: { onPrint: () => void }) {
  const [tags, setTags] = useState<Tags>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const stored = sessionStorage.getItem("resume_tags");
    const t: Tags = stored ? JSON.parse(stored) : { src: tidy(sp.get("src")), from: tidy(sp.get("from")) };
    sessionStorage.setItem("resume_tags", JSON.stringify(t));
    setTags(t);
    tagSession(t);
    if (!stored) track("view", t); // once per visit
    if (sp.has("src") || sp.has("from")) window.history.replaceState(null, "", window.location.pathname);

  }, []);

  const qs = new URLSearchParams(Object.entries(tags).filter(([, v]) => v) as [string, string][]).toString();

  const copy = async () => {
    const p = new URLSearchParams({ src: "share" });
    const origin = tags.src && tags.src !== "share" ? tags.src : tags.from;
    if (origin) p.set("from", origin);
    const url = `${window.location.origin}/resume?${p}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: url });
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
    track("copy_link", tags);
  };

  const btn =
    "inline-flex items-center gap-2 rounded-pill border border-white/20 px-3.5 py-2 text-xs font-semibold text-white/90 transition hover:border-white/50 hover:bg-white/10 sm:px-4 sm:text-sm";
  const icon = "size-4 shrink-0 fill-none stroke-current";

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#161312]/90 px-4 py-3 backdrop-blur print:hidden sm:px-6">
      <Link href="/" className="display text-base font-semibold text-white/90 hover:text-white">← Prince Pal</Link>

      <div className="flex items-center gap-2">
        <button type="button" onClick={copy} className={btn} aria-live="polite">
          <svg viewBox="0 0 24 24" className={icon} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" /></svg>
          <span className="hidden sm:inline">{copied ? "Copied ✓" : "Copy link"}</span>
          <span className="sm:hidden">{copied ? "✓" : "Link"}</span>
        </button>

        <button type="button" onClick={onPrint} className={btn}>
          <svg viewBox="0 0 24 24" className={icon} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2" /><rect x="7" y="14" width="10" height="6" rx="1" /></svg>
          <span className="hidden sm:inline">Print</span>
        </button>

        <a
          href={`/resume/download${qs ? `?${qs}` : ""}`}
          onClick={() => track("download_click", tags)}
          className="inline-flex items-center gap-2 rounded-pill bg-white px-4 py-2 text-xs font-bold text-[#161312] transition hover:bg-[#f0ede6] sm:text-sm"
        >
          <svg viewBox="0 0 24 24" className={icon} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>
          Download
        </a>
      </div>
    </header>
  );
}
