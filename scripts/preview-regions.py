#!/usr/bin/env python3
"""Playground de calibração do regions.json (issue #6).

Desenha os círculos de cada região sobre as imagens base e gera uma folha por
gênero x vista em .reports/regions/<gender>-<view>.png (8 faixas lado a lado).
Uso: make preview-regions (precisa de Pillow; fora do build e dos testes).
"""

import json
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
OUT = ROOT / ".reports" / "regions"
BUCKETS = ["lt10", "10-15", "15-20", "20-25", "25-30", "30-35", "35-40", "gte40"]
COLORS = {
    "chest": "red", "abdomen": "orange", "waist": "yellow", "hip": "lime",
    "thigh": "cyan", "arm": "blue", "back": "magenta",
}
THUMB = 0.5

regions = json.loads((ASSETS / "regions.json").read_text())
OUT.mkdir(parents=True, exist_ok=True)
for gender, views in regions.items():
    if gender.startswith("_"):
        continue
    for view, coords in views.items():
        tiles = []
        for b in BUCKETS:
            path = ASSETS / f"{gender}-{b}-{view}.webp"
            if not path.exists():
                continue
            im = Image.open(path).convert("RGBA")
            bg = Image.new("RGBA", im.size, "white")
            im = Image.alpha_composite(bg, im)
            d = ImageDraw.Draw(im)
            w, h = im.size
            for name, c in coords.items():
                x, y, r = c["cx"] * w, c["cy"] * h, c["radius"] * w
                d.ellipse((x - r, y - r, x + r, y + r), outline=COLORS[name], width=4)
                d.text((x - 12, y - 6), name[:3], fill=COLORS[name])
            tiles.append(im.resize((int(w * THUMB), int(h * THUMB))))
        if not tiles:
            continue
        tw, th = tiles[0].size
        sheet = Image.new("RGB", (tw * len(tiles), th), "white")
        for i, t in enumerate(tiles):
            sheet.paste(t, (i * tw, 0))
        sheet.save(OUT / f"{gender}-{view}.png")
        print(OUT / f"{gender}-{view}.png")
