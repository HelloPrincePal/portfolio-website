import { cleanTag, contextFromRequest, recordEvent } from "@/lib/analytics-server";

// Only these client-side events are accepted. Everything else is ignored.
const ALLOWED = new Set(["view", "copy_link", "share", "print", "open_new_tab", "download_click"]);

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { return new Response(null, { status: 204 }); }

  const event = typeof body.event === "string" ? body.event : "";
  if (!ALLOWED.has(event)) return new Response(null, { status: 204 });

  const { ctx, bot } = contextFromRequest(req);
  if (!bot) await recordEvent({ event, src: cleanTag(body.src), from: cleanTag(body.from), ...ctx });
  return new Response(null, { status: 204 });
}
