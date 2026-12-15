#!/usr/bin/env python3
"""Build one-row WebP sprite sheets for the hero objects from PNG sequences.

Usage: python3 scripts/build-sprites.py
Reads  design-assets/Icon PNG Sequence/<Name>/*.png   (transparent frames, sorted by name)
Writes public/objects/<name>-sprite.webp               (frames side by side, one row)
Frames are cleaned (faint alpha removed), cropped to the same box, squared and resized.
"""
import glob, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "design-assets", "Icon PNG Sequence")
OUT = os.path.join(ROOT, "public", "objects")
FRAME = 384        # px per frame (objects show at ~110-230 css px)
PAD = 0.05         # breathing room around the object
MIN_ALPHA = 16     # alpha below this is leftover haze from the green-screen key

os.makedirs(OUT, exist_ok=True)
for name in sorted(d for d in os.listdir(SRC) if os.path.isdir(os.path.join(SRC, d))):
    files = sorted(glob.glob(os.path.join(SRC, name, "*.png")))
    if not files:
        print(f"skip {name}: no frames"); continue
    frames = []
    for f in files:
        im = Image.open(f).convert("RGBA")
        r, g, b, a = im.split()
        a = a.point(lambda v: 0 if v < MIN_ALPHA else v)
        im = Image.merge("RGBA", (r, g, b, a))
        frames.append(im)
    # one crop box for every frame so the object doesn't jitter
    boxes = [im.getchannel("A").getbbox() for im in frames]
    x0 = min(b[0] for b in boxes); y0 = min(b[1] for b in boxes)
    x1 = max(b[2] for b in boxes); y1 = max(b[3] for b in boxes)
    side = max(x1 - x0, y1 - y0) * (1 + PAD * 2)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    box = (round(cx - side / 2), round(cy - side / 2), round(cx + side / 2), round(cy + side / 2))
    sheet = Image.new("RGBA", (FRAME * len(frames), FRAME), (0, 0, 0, 0))
    for i, im in enumerate(frames):
        fr = im.crop(box).resize((FRAME, FRAME), Image.LANCZOS)
        sheet.paste(fr, (i * FRAME, 0))
    out = os.path.join(OUT, f"{name.lower()}-sprite.webp")
    sheet.save(out, "WEBP", quality=82, alpha_quality=92, method=6)
    print(f"{name.lower():7} {len(frames)} frames  {os.path.getsize(out)/1024:.0f} KB  -> {os.path.relpath(out, ROOT)}")
