# Portfolio: Design System and Plan

## Stack

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + Motion 15 (`motion/react`).

Why React instead of vanilla: six sections that share components (pills, cards, section headings), plus a lot of interaction state (hover, drag, click). Next also gives free font optimisation and an easy Vercel deploy. Everything stays a static page.

## Principles

1. **Simple and playful.** Lots of paper-white space, a few warm objects, one dark ink colour.
2. **Everything responds.** Hover, drag, tap and keyboard focus each get a reaction.
3. **Content lives in `lib/content.ts`.** Components never hard-code copy.
4. **Mobile first.** The base styles are the phone layout, and `md:` adds the desktop one.
5. **Respect `prefers-reduced-motion`.** No floating or parallax when it's set.

## Tokens (`app/globals.css`, `@theme`)

| Token | Value | Use |
|---|---|---|
| `paper` | #F6F3EC | page background |
| `paper-2` | #EDE8DC | cards, alt sections |
| `ink` | #2B1B17 | text, dark buttons, cursor |
| `ink-soft` | #7A6C66 | secondary text |
| `sky` / `sky-deep` | #DCE8F7 / #9CC7F0 | accent buttons, highlights |
| `font-display` | Bricolage Grotesque | headings |
| `font-sans` | Geist | body, UI labels |
| `font-hand` | Caveat | handwritten touches on objects |
| `rounded-pill` | 999px | all buttons and chips |

Type: UI labels are uppercase, 0.08em tracking and semibold. Headings are display font with -0.03em tracking and tight leading.

## Components

- `ui/Pill`: the only button style (`dark`, `soft`, `nav`). Add new variants here, not inline.
- `Nav`: fixed pill nav with a scroll-spy dot (`layoutId` animation).
- `CursorBlob`: ink dot that trails the cursor and shrinks over interactive things. Hidden on touch.
- `hero/FloatingObject`: reusable "toy". It handles entrance, idle float, pointer parallax, drag-and-snap-back, hover and tap states, and scroll-to-section on click.
- `hero/objects.tsx`: the SVG objects. Parts named `t-*` animate in `globals.css` via `data-active`.
- `.bg-grid`: the graph-paper background.

To add a new object, add an SVG to `objects.tsx`, add its states to `globals.css`, and add an entry to the `objects` array in `Hero.tsx`.

## Page map

| Section | id | Status | Notes |
|---|---|---|---|
| Hero | `#home` | built | Name, role, 2 CTAs, 6 interactive objects |
| Work | `#work` | next | 3-4 client/company case studies. Large cards, reference image coming. |
| Projects | `#projects` | planned | Own work: AI experiments, open-source tools. Grid of smaller cards, tags, links. This is where the "experimental" ideas from `first-iteration.md` land. |
| Thinking | `#thinking` | planned | Short writing on topics being explored or researched. Reading list or essay cards. |
| About | `#about` | planned | Photo, short bio, tools, contact links. |
| Footer | `#contact` | planned | Big CTA, email, socials, small playful touch (the mailbox). |

Object-to-section mapping in the hero: folder → Work, laptop → Projects, book → Thinking, coffee → About, mailbox → Contact. The slide is a toy that just plays an animation.

## Interaction rules

- Hover: scale ~1.07 plus a small object-specific change (folder opens, flag rises, ice jiggles).
- Click: a one-shot "fired" animation, then smooth-scroll to the target section.
- Drag (mouse only): elastic, snaps back to its origin. On touch, drag is off so the page stays scrollable.
- Spring physics everywhere (`stiffness` 120-260, `damping` 14-24) so motion feels consistent.

## Open items

- Replace the placeholder name, role and tagline in `lib/content.ts`.
- Optionally swap the SVG objects for real 3D renders (PNG/WebP) later. `FloatingObject` only needs a different `node`.
- Pick the deployment target (Vercel is the default).
