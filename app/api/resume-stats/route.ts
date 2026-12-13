import { timingSafeEqual } from "node:crypto";

export const dynamic = "force-dynamic";

/** Private stats: GET /api/resume-stats?key=<STATS_KEY>. Returns counts grouped by event, source, country, device and day. */
export async function GET(req: Request) {
  const key = process.env.STATS_KEY;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!key || !url || !token) {
    return Response.json({ error: "Stats are not configured (set STATS_KEY, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN)." }, { status: 503 });
  }
  const given = Buffer.from(new URL(req.url).searchParams.get("key") ?? "");
  const want = Buffer.from(key);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    return Response.json({ error: "Not found." }, { status: 404 });
  }

  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([["HGETALL", "resume:counts"], ["LRANGE", "resume:recent", "0", "49"]]),
    cache: "no-store",
  });
  const [{ result: flat }, { result: recent }] = (await res.json()) as { result: string[] }[];

  const totals: Record<string, number> = {};
  const breakdown: Record<string, Record<string, Record<string, number>>> = {};
  for (let i = 0; i < flat.length; i += 2) {
    const [event, dim] = flat[i].split("|");
    const n = Number(flat[i + 1]);
    if (!dim) { totals[event] = n; continue; }
    const [kind, value] = [dim.slice(0, dim.indexOf(":")), dim.slice(dim.indexOf(":") + 1)];
    ((breakdown[event] ??= {})[kind] ??= {})[value] = n;
  }
  return Response.json({ totals, breakdown, recent: recent.map((r) => JSON.parse(r)) });
}
