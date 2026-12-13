# SEO and AI visibility

## What's in place

| Item | Where |
|---|---|
| Title, description, canonical, Open Graph, Twitter cards | `app/layout.tsx` |
| One `<h1>` ("Prince Pal, Design Engineer") and `<h2>` for the tagline and each section | `Hero.tsx`, `Contact.tsx` |
| schema.org `Person` + `WebSite` JSON-LD (server-rendered) | `components/JsonLd.tsx` |
| `robots.txt` that allows search, AI-answer and AI-training bots | `app/robots.ts` |
| `sitemap.xml` generated from `lib/site.ts` `pages` | `app/sitemap.ts` |
| `/llms.txt`: a plain-markdown summary for AI assistants | `app/llms.txt/route.ts` |
| Social preview image | `app/opengraph-image.tsx` |
| `/fonts` is `noindex` and disallowed | temporary page, delete once the font is chosen |

Everything important is in the server-rendered HTML. Most AI crawlers do not run JavaScript, so nothing critical may depend on client-side rendering.

## Before launch

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain (canonical, sitemap and previews depend on it).
2. Add real profile URLs (LinkedIn, GitHub, Dribbble, etc.) to `sameAs` in `lib/site.ts`. This is the strongest signal that links the person to the site.
3. Register the site in Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml`. Bing matters because ChatGPT search draws on it.
4. Delete `app/fonts/` once a font is chosen.

## What actually makes an AI say "good fit"

Crawler access only gets the page read. What gets you a positive summary is **substance that can be quoted**. Plan the remaining sections with that in mind:

- **Work:** each case study as its own page with a clear role, the problem, what was built, the tech and a measurable outcome. Vague "designed a dashboard" gets a vague summary.
- **About:** plain-text facts: current role, years of experience, skills (design and code), tools, education, location, availability.
- **Projects:** a short description of each, with links to live demos and source code. Links to real code are the best evidence for a design engineer.
- **Each page:** a unique `<title>`, `<h1>` and description, plus an entry in the `pages` list in `lib/site.ts`, which updates the sitemap and `llms.txt`.
- Keep claims specific and true. AI tools cross-check them against LinkedIn and GitHub.

## Test it

Paste your live URL into ChatGPT, Claude and Perplexity and ask: "Is this person a good fit for a design engineer role? What evidence is on the site?" Where the answer is thin, add that fact to the page.
