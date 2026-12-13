# Hero object images: generation guide

The hero shows 6 floating objects. They are PNGs with transparent backgrounds, saved in `public/objects/`. Until a file exists, the page shows a dashed placeholder labelled with the filename, so you can drop images in one at a time.

**Files expected:** `folder.png`, `cube.png`, `plane.png`, `laptop.png`, `brain.png`, `slide.png`

**Export spec:** 1024×1024, transparent background, object centred with about 10% padding, no baked-in shadow (the site adds one). Generate every object in the same session or with the same style block so lighting matches.

---

## Style block (paste at the start of every prompt)

> Soft 3D render, matte clay and glossy-plastic hybrid material, rounded chunky shapes with generous bevels, gentle studio lighting from top-left, soft subtle shadows, pastel palette of sky blue (#9CC7F0), warm off-white (#FAF8F3), peach (#FDE3D3) with deep chocolate-brown (#2B1B17) accents, high detail but minimal and clean, isolated single object, centred, transparent background, no text, no logos, no ground shadow, square 1:1.

## Per-object prompts

Append one of these after the style block.

| File | Object | Prompt |
|---|---|---|
| `folder.png` | Design-files folder | A slightly open manila-style file folder in sky blue with one white sheet peeking out the top, tilted 10 degrees. |
| `cube.png` | Rubik's cube | A Rubik's cube mid-solve, tilted at three-quarter angle, with pastel faces (sky blue, peach, off-white, mint, butter yellow, soft coral) and chocolate-brown gaps between tiles. |
| `plane.png` | Paper plane (contact) | A folded paper airplane in white with a sky-blue inner fold, flying upward at a 30 degree angle, crisp folds. |
| `laptop.png` | Laptop | A modern thin laptop, open about 100 degrees, in pale blue aluminium, screen showing a simple soft-gradient UI with a few rounded cards. No brand marks. |
| `brain.png` | Brain (thinking) | A friendly stylised brain, soft pink-peach, with smooth rounded folds, a small lightbulb-like sparkle floating above it. Cute, not anatomical. |
| `slide.png` | Playground slide | A small kids' playground slide in baby blue with a cream ladder and rounded edges. Toy-like. |

---

## Alternatives, if you want a different feel

Positioning is "product designer → design engineer", so the objects should hint at both **craft** and **code**.

**Set A, "Toybox" (recommended; it's what the prompts above generate).**
Folder, cube, plane, laptop, brain, slide. Playful and approachable, in the same soft-clay style as the reference you liked.

**Set B, "Maker's desk" (more design-engineer).**
Mechanical keyboard with pastel keycaps, a pen and tablet or stylus, a stack of sticky notes with a tiny wireframe on top, a retro handheld/Gameboy-style device (side projects), a laptop, and a `</>` chip or block (code).

**Set C, "Glass" (ties in with the glass nav).**
The same objects as Set A, but rendered as translucent frosted glass with iridescent edges: *"frosted translucent glass material with subtle iridescent rim light, soft refraction"* replaces the material phrase in the style block. It's the most distinctive option, but harder to get consistent across six images.

**Swap ideas for individual objects**
- Instead of the slide: a spinning top, a yo-yo, or a Lego brick (building things).
- Instead of the brain: a lightbulb, a stack of books, or a thought bubble.
- Instead of the folder: a sketchbook with a pencil, or a bezier-pen-tool icon.

If you want a different set, tell me the filenames and I'll update `Hero.tsx`. Each object only needs an id, a label, a target section and a click animation.

## Tips

- Generate at 2048 px and downscale, which keeps edges clean.
- Remove the background with the generator's transparent option, or run the result through a background remover.
- Keep file sizes under about 300 KB each (use WebP or PNG-8 if needed, and tell me so I can adjust the extension).
