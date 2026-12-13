"use client";

import { useState } from "react";

const presets = ["linkedin", "email", "whatsapp", "instagram", "twitter", "referral"];

/** Builds tagged resume links to send to people, e.g. /resume?src=linkedin, so each visit can be traced to where I shared it. */
export function LinkBuilder() {
  const [custom, setCustom] = useState("");
  const [copied, setCopied] = useState("");

  const make = (tag: string) => `${typeof window === "undefined" ? "" : window.location.origin}/resume?src=${encodeURIComponent(tag)}`;
  const copy = async (tag: string) => {
    await navigator.clipboard.writeText(make(tag));
    setCopied(tag);
    window.setTimeout(() => setCopied(""), 1800);
  };
  const safe = custom.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 32);

  return (
    <div className="space-y-8">
      <ul className="space-y-2">
        {presets.map((p) => (
          <li key={p} className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white px-4 py-3">
            <code className="truncate text-sm text-ink-soft">/resume?src={p}</code>
            <button onClick={() => copy(p)} className="shrink-0 rounded-pill bg-ink px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-paper">{copied === p ? "Copied ✓" : "Copy"}</button>
          </li>
        ))}
      </ul>
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest" htmlFor="tag">Custom tag (e.g. a company name)</label>
        <div className="mt-2 flex gap-3">
          <input id="tag" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="acme-application" className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none focus:border-ink/40" />
          <button disabled={!safe} onClick={() => copy(safe)} className="shrink-0 rounded-pill bg-ink px-5 py-3 text-xs font-bold uppercase tracking-wider text-paper disabled:opacity-40">{copied === safe && safe ? "Copied ✓" : "Copy link"}</button>
        </div>
        {safe && <p className="mt-2 text-sm text-ink-soft"><code>/resume?src={safe}</code></p>}
      </div>
    </div>
  );
}
