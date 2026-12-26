#!/usr/bin/env python3
"""Usage: python scripts/make-icons.py path/to/logo.png [site_icons_dir] [background_hex]
Needs: pip install pillow. The logo should be square, at least 1024x1024 (transparent PNG).
Creates: <site_icons_dir>/icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png,
         desktop/icon.png (512), mobile/assets/icon.png (1024). Background defaults to UNMUTE. navy."""
import os, sys
from PIL import Image
src = Image.open(sys.argv[1]).convert("RGBA")
out = sys.argv[2] if len(sys.argv) > 2 else "icons"
h = (sys.argv[3] if len(sys.argv) > 3 else "#101A24").lstrip("#")
BG = tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) + (255,)
def icon(size, scale, bg=BG):
    c = Image.new("RGBA", (size, size), bg)
    l = src.resize((int(size * scale),) * 2, Image.LANCZOS)
    o = (size - l.width) // 2
    c.paste(l, (o, o), l)
    return c.convert("RGB")
for d in (out, "desktop", "mobile/assets"): os.makedirs(d, exist_ok=True)
icon(192, 1).save(f"{out}/icon-192.png"); icon(512, 1).save(f"{out}/icon-512.png")
icon(512, .66).save(f"{out}/icon-maskable-512.png")   # extra padding so Android's round/squircle crop never cuts the logo
icon(180, 1).save(f"{out}/apple-touch-icon.png")
icon(512, 1).save("desktop/icon.png"); icon(1024, .8).save("mobile/assets/icon.png")
print("icons created")
