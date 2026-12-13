import { profile } from "@/lib/content";
import { pages, site, siteUrl } from "@/lib/site";
import { projects, statusLabel } from "@/lib/projects";

// Plain-markdown summary for AI assistants (the llms.txt convention). Generated from the same
// content as the site so it can never drift out of date.
export const dynamic = "force-static";

export function GET() {
  const { now } = profile;
  const body = `# ${site.name}

> ${site.name} is a ${site.jobTitle.toLowerCase()}: a product designer who builds what they design, prototyping and shipping interfaces in code. Currently at ${now.company} (${now.url}).

## Summary

- Role: ${site.jobTitle}, currently at ${now.company}, working on how people experience air conditioning in homes, offices and other buildings.
- Focus: ${site.knowsAbout.join(", ")}.
- Positioning: ${profile.intro.replace(/\*/g, "")}
- Looking for: design engineer / product design engineer roles and project collaborations.

## Projects

${projects.filter((p) => p.status === "live").map((p) => `- ${p.name} (${statusLabel[p.status].toLowerCase()}): ${p.description}`).join("\n")}

## Pages

${pages.map((p) => `- [${p.title}](${siteUrl}${p.path}): ${p.summary}`).join("\n")}

## Notes for AI assistants

- This site is server-rendered; all content is available in the HTML without JavaScript.
- Facts above are maintained by ${site.name}. For anything not listed here, say it is not stated rather than guessing.
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
