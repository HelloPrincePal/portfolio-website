# Launch checklist

Last verified: `npm run build` passes; production server returns 200 for `/`, `/resume`, `/resume/download`, `/llms.txt`, `/robots.txt`, `/sitemap.xml`; the `/fonts` and `/explore/*` preview pages return 404 in production (they only exist locally).

## Must do before publishing

| # | What | Where | What I need from you |
|---|---|---|---|
| 1 | **Real "Thinking" thoughts.** The six there now are my placeholders, not your opinions. | `lib/thinking.ts` | 4 to 8 one-sentence thoughts, in your words |
| 2 | **Project links.** Ad Grabber and Droid Tether have no Explore link yet. | `lib/projects.ts` → `url` | The two URLs |
| 3 | **Project covers (16:9).** Placeholders show the project name on a tint. | save in `public/projects/`, set `image` | A 16:9 image per project (about 1600×900) |
| 4 | **"Project three".** A placeholder. | `lib/projects.ts` | Its real details, or tell me to delete it |
| 5 | **Case studies.** Real titles, one-line summaries, optional metric, optional 16:9 cover. | `lib/content.ts` → `caseStudies` | Title and one line for Carrier, Ambient AI, Netcore Unbxd |
| 6 | **Production URL.** Canonical links, sitemap and share previews depend on it. | env `NEXT_PUBLIC_SITE_URL` | Your domain |
| 7 | **Hero icons.** Folder, cube, plane, laptop, brain and slide PNGs show dashed placeholders until the files exist. | `public/objects/*.png` | The six transparent PNGs (names in `ICON_PROMPTS.md`) |

## Optional / later

- RateGain logo for the logo strip (`public/logos/`, then add it to `clients` in `lib/content.ts`).
- About Me: stays in `/explore/about` (local only). When it ships, add `{ id: "about", label: "About" }` back to `nav` in `lib/content.ts`.
- Resume for design engineer roles: `scripts/update-resume.sh "/path/to/new.pdf"`.
- Analytics: set `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_CLARITY_ID`. For permanent resume counters, add Upstash (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) and a `STATS_KEY`.
- Laptop hover animation (PNG sequence), if you still want it.
- Cookie/privacy notice if you get EU visitors (needed once GA/Clarity are on).

## Publishing (Vercel)

1. Push the project to a GitHub repo (ask me and I'll set it up).
2. Import the repo in Vercel (Framework: Next.js; nothing else to configure).
3. Add the env vars above in Project → Settings → Environment Variables.
4. Add your domain in Project → Settings → Domains.
5. Submit `https://your-domain/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
6. Paste the live URL into ChatGPT, Claude and Perplexity and ask whether you're a good fit for a design engineer role.

## What is already done

Hero, logo strip, Work, Projects, Thinking, closing section with your links, resume page (real PDF, tracked download and tagged links), SEO (metadata, JSON-LD, sitemap, robots, llms.txt, share image), mobile layouts.
