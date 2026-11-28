#!/usr/bin/env python3
"""Generate brand SVGs and favicons from the Manrope wordmark.

Text is outlined (no font dependency) so the downloadable logo renders
identically everywhere. Re-run after changing the brand typeface.
"""
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "public" / "brand"
BRAND.mkdir(parents=True, exist_ok=True)
MANROPE = Path("/tmp/opencode/fonts/Manrope.ttf")
FOREST = "#0B241A"
PAPER = "#F5F3EA"
LIME = "#CDEA6E"


def outlined(text: str, size: float, weight: int, tracking: float = 0.0):
    """Return SVG path data and width for text, baseline at y=0, origin x=0."""
    font = TTFont(str(MANROPE))
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font["head"].unitsPerEm
    scale = size / upm
    x = 0.0
    parts = []
    for char in text:
        name = cmap.get(ord(char))
        if not name:
            continue
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
        if pen.getCommands():
            parts.append(pen.getCommands())
        x += font["hmtx"][name][0] * scale + tracking * size
    return " ".join(parts), x


def wordmark_svg(width: int = 248, height: int = 64) -> str:
    name_path, name_w = outlined("BHEMETRIA", 20, 650, 0.0)
    sub_path, sub_w = outlined("RESEARCH", 6.4, 550, 0.34)
    mark = (
        f'<rect x="0" y="10" width="44" height="44" fill="{FOREST}"/>'
        f'<g fill="{PAPER}">'
        f'<rect x="9.5" y="19.5" width="19" height="3.1"/>'
        f'<rect x="9.5" y="26.4" width="25" height="3.1"/>'
        f'<rect x="9.5" y="33.3" width="14" height="3.1"/>'
        f'<rect x="9.5" y="40.2" width="17" height="3.1" fill="{LIME}"/>'
        f"</g>"
    )
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-label="BHEMETRIA Research">
  <title>BHEMETRIA Research</title>
  {mark}
  <g transform="translate(58 35.5)">
    <path d="{name_path}" fill="{FOREST}"/>
  </g>
  <g transform="translate(59 51.5)">
    <path d="{sub_path}" fill="#66766C"/>
  </g>
</svg>
"""


def mark_svg(size: int = 44) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="{size}" height="{size}" role="img" aria-label="BHEMETRIA Research mark">
  <title>BHEMETRIA Research mark</title>
  <rect width="32" height="32" fill="{FOREST}"/>
  <g fill="{PAPER}">
    <rect x="7" y="8" width="14" height="2.2"/>
    <rect x="7" y="13" width="18" height="2.2"/>
    <rect x="7" y="18" width="10" height="2.2"/>
    <rect x="7" y="23" width="12" height="2.2" fill="{LIME}"/>
  </g>
</svg>
"""


def apple_icon() -> None:
    s = 180
    img = Image.new("RGB", (s, s), FOREST)
    d = ImageDraw.Draw(img)
    bars = [(56, 45, 112, 13), (56, 74, 140, 13), (56, 103, 88, 13), (56, 132, 104, 13)]
    for i, (x, y, w, h) in enumerate(bars):
        d.rectangle((x, y, x + w, y + h), fill=LIME if i == 3 else PAPER)
    img.save(ROOT / "public" / "apple-touch-icon.png", optimize=True)


if __name__ == "__main__":
    (BRAND / "logo.svg").write_text(wordmark_svg(), encoding="utf-8")
    (BRAND / "logo-mark.svg").write_text(mark_svg(64), encoding="utf-8")
    (ROOT / "public" / "favicon.svg").write_text(mark_svg(32), encoding="utf-8")
    apple_icon()
    print("Wrote brand/logo.svg, brand/logo-mark.svg, favicon.svg, apple-touch-icon.png")
