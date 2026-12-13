import { cleanTag, contextFromRequest, recordEvent } from "@/lib/analytics-server";
import { readResume, resumeDownloadName } from "@/lib/resume-file";

export const dynamic = "force-dynamic";

/** The real PDF, served inline: the browser's own viewer shows it (selectable text, search, zoom). Counts a "pdf_open". */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const { ctx, bot } = contextFromRequest(req);
  if (!bot) await recordEvent({ event: "pdf_open", src: cleanTag(sp.get("src")), from: cleanTag(sp.get("from")), ...ctx });

  return new Response(new Uint8Array(await readResume()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${resumeDownloadName}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
