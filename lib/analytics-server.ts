import "server-only";

/**
 * Server-side resume analytics. Always logs one JSON line (visible in Vercel Logs). If Upstash Redis is configured
 * (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) it also keeps running counters, so totals survive log retention.
 * No IP addresses, names or emails are stored: only the event, a tag, country, city and device class.
 */

export type ResumeEvent = {
  event: string;
  src?: string;   // where the link was shared (set by me), e.g. "linkedin"
  from?: string;  // set when someone copies the link: the src they arrived with
  country?: string;
  city?: string;
  device?: "mobile" | "desktop";
};

const TAG = /^[a-z0-9_-]{1,32}$/i;
export const cleanTag = (v: unknown) => (typeof v === "string" && TAG.test(v) ? v.toLowerCase() : undefined);

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|slack|discord|headless|lighthouse|curl|wget|python-requests/i;

/** Pull non-identifying context from a request (Vercel adds the geo headers in production). */
export function contextFromRequest(req: Request): { ctx: Omit<ResumeEvent, "event" | "src" | "from">; bot: boolean } {
  const h = req.headers;
  const ua = h.get("user-agent") ?? "";
  const country = h.get("x-vercel-ip-country") ?? undefined;
  let city = h.get("x-vercel-ip-city") ?? undefined;
  if (city) {
    try { city = decodeURIComponent(city).slice(0, 48); } catch { city = undefined; }
  }
  return {
    ctx: { country: country && /^[A-Z]{2}$/.test(country) ? country : undefined, city, device: /Mobi|Android|iPhone|iPad/i.test(ua) ? "mobile" : "desktop" },
    bot: BOT.test(ua),
  };
}

export async function recordEvent(e: ResumeEvent) {
  console.log(JSON.stringify({ type: "resume_event", ts: new Date().toISOString(), ...e }));

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return;

  const day = new Date().toISOString().slice(0, 10);
  const fields = [
    e.event,
    e.src && `${e.event}|src:${e.src}`,
    e.from && `${e.event}|from:${e.from}`,
    e.country && `${e.event}|cc:${e.country}`,
    e.device && `${e.event}|device:${e.device}`,
    `${e.event}|day:${day}`,
  ].filter(Boolean) as string[];

  try {
    await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ...fields.map((f) => ["HINCRBY", "resume:counts", f, "1"]),
        ["LPUSH", "resume:recent", JSON.stringify({ ts: Date.now(), ...e })],
        ["LTRIM", "resume:recent", "0", "199"],
      ]),
      cache: "no-store",
    });
  } catch (err) {
    console.error("[analytics] store failed", err);
  }
}
