#!/usr/bin/env python3
"""Generate BHEMETRIA Research — local placeholder assets under public/assets/.

Creates the placeholder WebP files required by the asset management plan
(PR: single-page landing website), plus the branding files. Placeholders are
clearly marked and must be replaced by verified research documentation before
publication.

Usage:  python3 scripts/generate-asset-placeholders.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "assets"

PALETTE = {
    "paper": "#F7F8F3",
    "deep": "#ECEEE4",
    "ink": "#202820",
    "muted": "#5C6758",
    "line": "#DEE1D6",
    "accent": "#C6E86B",
}


def font(kind: str, size: int, weight: str = "Regular") -> ImageFont.FreeTypeFont:
    paths = {
        ("sans", "Regular"): "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ("sans", "SemiBold"): "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ("mono", "Regular"): "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        ("mono", "SemiBold"): "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
    }
    return ImageFont.truetype(paths[(kind, weight)], size)


def plate(path: Path, w: int, h: int, title: str, status: str) -> None:
    img = Image.new("RGB", (w, h), PALETTE["paper"])
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=PALETTE["line"], width=2)
    d.line((30, 110, w - 30, 110), fill=PALETTE["line"], width=1)
    d.text((50, 60), "BHEMETRIA RESEARCH", font=font("sans", 18, "SemiBold"), fill=PALETTE["ink"])
    d.text((w - 50, 66), f"PLACEHOLDER · {status.upper()}", font=font("mono", 12), fill=PALETTE["muted"], anchor="ra")
    d.text((50, 140), title, font=font("sans", 40, "SemiBold"), fill=PALETTE["ink"])
    d.text((50, 200), "PLACEHOLDER — NOT EXPERIMENTAL DATA", font=font("mono", 13, "SemiBold"), fill=PALETTE["muted"])
    d.text((50, h - 90), "Verified research documentation replaces this file before publication.",
          font=font("sans", 12), fill=PALETTE["muted"])
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "WEBP", quality=82)


def simple(path: Path, w: int, h: int, label: str) -> None:
    img = Image.new("RGB", (w, h), PALETTE["paper"])
    d = ImageDraw.Draw(img)
    d.rectangle((20, 20, w - 20, h - 20), outline=PALETTE["line"], width=2)
    d.line((20, 100, w - 20, 100), fill=PALETTE["line"], width=1)
    d.text((40, 60), label, font=font("sans", 34, "SemiBold"), fill=PALETTE["ink"])
    d.text((40, h - 70), "PLACEHOLDER", font=font("mono", 12, "SemiBold"), fill=PALETTE["muted"])
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "WEBP", quality=82)


def copy_brand() -> None:
    assets = ROOT / "public" / "assets"
    for name in ("logo.svg", "favicon.svg"):
        src = ROOT / "public" / "brand" / name
        if src.exists():
            (assets / "brand").mkdir(parents=True, exist_ok=True)
            (assets / "brand" / name).write_bytes(src.read_bytes())


def main() -> None:
    copy_brand()

    plate(OUT / "hero" / "hero-placeholder.webp", 1448, 1086, "BHEMETRIA — modified banana pseudostem", "PLACEHOLDER")
    plate(OUT / "about" / "about-placeholder.webp", 1448, 1086, "Banana pseudostem material", "PLACEHOLDER")
    plate(OUT / "problem" / "problem-placeholder.webp", 1448, 1086, "Heavy metal contamination", "PLACEHOLDER")

    simple(OUT / "innovation" / "banana-pseudostem-placeholder.webp", 1448, 1086, "Banana pseudostem (BPs)")
    simple(OUT / "innovation" / "modified-material-placeholder.webp", 1448, 1086, "Modified BPs — urea + CuSO4")
    simple(OUT / "innovation" / "product-concept-placeholder.webp", 1536, 2048, "BHEMETRIA filter pouch (CONCEPT)")

    simple(OUT / "process" / "preparation-placeholder.webp", 1448, 1086, "Pseudostem preparation")
    simple(OUT / "process" / "modification-placeholder.webp", 1448, 1086, "Urea / CuSO4 modification")
    simple(OUT / "process" / "testing-placeholder.webp", 1448, 1086, "Adsorption & antibacterial testing")

    simple(OUT / "research" / "adsorption" / "pb-results-placeholder.webp", 1448, 1086, "Pb adsorption results")
    simple(OUT / "research" / "adsorption" / "fe-results-placeholder.webp", 1448, 1086, "Fe adsorption results")
    simple(OUT / "research" / "characterization" / "ftir-placeholder.webp", 764, 560, "FT-IR spectrum")
    simple(OUT / "research" / "characterization" / "sem-placeholder.webp", 1448, 1086, "SEM micrograph")
    simple(OUT / "research" / "antibacterial" / "antibacterial-placeholder.webp", 1536, 832, "Antibacterial assay")

    simple(OUT / "team" / "team-photo-placeholder.webp", 1536, 832, "Research team")
    simple(OUT / "team" / "member-placeholder.webp", 900, 900, "Research member")


if __name__ == "__main__":
    main()
    for path in sorted(OUT.rglob("*.webp")):
        print(f"{path.relative_to(ROOT)}  {path.stat().st_size / 1024:.1f} KB")
