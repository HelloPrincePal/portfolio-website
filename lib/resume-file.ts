import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const resumeDownloadName = "Prince-Pal-Resume.pdf";

/** The PDF lives in /private (not /public) so it can only be reached through the tracked routes. */
export function readResume() {
  return readFile(path.join(process.cwd(), "private", "prince-pal-resume.pdf"));
}
