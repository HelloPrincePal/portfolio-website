import { cleanTag, contextFromRequest, recordEvent } from "@/lib/analytics-server";
import { readResume, resumeDownloadName } from "@/lib/resume-file";

export const dynamic = "force-dynamic";

/** Serves the PDF as a download and counts it. This is the number that matters: real downloads, not button clicks. */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const { ctx, bot } = contextFromRequest(req);
  if (!bot) await recordEvent({ event: "download", src: cleanTag(sp.get("src")), from: cleanTag(sp.get("from")), ...ctx });

  return new Response(new Uint8Array(await readResume()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${resumeDownloadName}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
