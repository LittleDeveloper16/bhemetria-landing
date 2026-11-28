#!/usr/bin/env python3
"""
BHEMETRIA Research — placeholder figure generator.

Creates deliberately empty, clearly-stamped PNG plates for every research
figure in the dossier. They contain NO plotted data, NO micrograph content and
NO fabricated measurements. Replace each PNG at the same path with the verified
instrument export before publication.

Usage:  python3 scripts/make-placeholders.py
Requires: Pillow, ImageMagick (optional), Manrope/Inter TTFs at /tmp/opencode/fonts
Falls back to Liberation fonts when the brand fonts are unavailable.
"""
from __future__ import annotations

import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "figures"
OUT.mkdir(parents=True, exist_ok=True)

FONT_DIR = Path("/tmp/opencode/fonts")
FALLBACK_SANS = "/usr/share/fonts/liberation/LiberationSans-Regular.ttf"
FALLBACK_SANS_BOLD = "/usr/share/fonts/liberation/LiberationSans-Bold.ttf"
FALLBACK_MONO = "/usr/share/fonts/liberation/LiberationMono-Regular.ttf"

PAPER = "#F1EEE4"
PAPER_RAISED = "#F8F6EF"
INK = "#17332A"
MUTED = "#6C7A70"
LINE = "#CEC9B9"
FAINT = "#DFDACB"
LIME = "#CDEA6E"
PENDING = "#9A5F26"


def font(kind: str, size: int, weight: str = "Regular") -> ImageFont.FreeTypeFont:
    """Load a brand font if available, else a system fallback."""
    sans = FONT_DIR / "Manrope.ttf" if kind == "sans" else FONT_DIR / "Inter.ttf"
    if sans.exists():
        f = ImageFont.truetype(str(sans), size)
        try:
            if kind == "inter":
                f.set_variation_by_axes([size, 400 if weight == "Regular" else 600])
            else:
                f.set_variation_by_name(weight)
        except Exception:
            pass
        return f
    path = {
        ("sans", "Regular"): FALLBACK_SANS,
        ("sans", "SemiBold"): FALLBACK_SANS_BOLD,
        ("sans", "Bold"): FALLBACK_SANS_BOLD,
        ("inter", "Regular"): FALLBACK_SANS,
        ("mono", "Regular"): FALLBACK_MONO,
        ("mono", "SemiBold"): FALLBACK_MONO,
    }[(kind, weight)]
    return ImageFont.truetype(path, size)


def mono(size: int, weight: str = "Regular") -> ImageFont.FreeTypeFont:
    return font("mono", size, weight)


def sans(size: int, weight: str = "Regular") -> ImageFont.FreeTypeFont:
    return font("sans", size, weight)


def tracked(draw: ImageDraw.ImageDraw, xy, text: str, f, fill, tracking: int = 2, anchor=None):
    """Draw letter-spaced text (PIL has no native tracking)."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill, anchor=anchor)
        x += draw.textlength(ch, font=f) + tracking
    return x


def stamp(img: Image.Image, xy, text: str = "PENDING VERIFICATION"):
    """Rotated, outlined verification stamp."""
    f = mono(17, "SemiBold")
    tmp = Image.new("RGBA", (460, 120), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    d.rounded_rectangle((8, 18, 440, 92), radius=4, outline=PENDING, width=3)
    d.text((28, 40), text, font=f, fill=PENDING)
    tmp = tmp.rotate(-5, expand=True, resample=Image.BICUBIC)
    img.paste(tmp, xy, tmp)


def base_plate(w: int, h: int, fig_no: str, title: str, method: str, kind: str):
    img = Image.new("RGB", (w, h), PAPER)
    d = ImageDraw.Draw(img)

    # Outer frame and header rule
    d.rectangle((40, 40, w - 40, h - 40), outline=LINE, width=2)
    d.line((40, 112, w - 40, 112), fill=LINE, width=1)

    # Masthead
    d.text((72, 66), "BHEMETRIA RESEARCH", font=sans(19, "Bold"), fill=INK)
    right = f"DOSSIER PLATE  ·  {fig_no}  ·  2026"
    d.text((w - 72, 70), right, font=mono(14), fill=MUTED, anchor="ra")

    # Figure number + title
    d.text((72, 142), fig_no, font=mono(17, "SemiBold"), fill=PENDING)
    d.text((72, 166), title, font=sans(42, "SemiBold"), fill=INK)
    d.text((72, 224), method.upper(), font=mono(13), fill=MUTED)
    stamp(img, (w - 540, 150))

    # Footer
    fy = h - 104
    d.line((40, fy, w - 40, fy), fill=LINE, width=1)
    d.text((72, fy + 20), "PLACEHOLDER — NOT EXPERIMENTAL DATA", font=mono(14, "SemiBold"), fill=PENDING)
    d.text(
        (72, fy + 46),
        "No measurements, spectra, micrographs or elemental maps are represented in this file.",
        font=sans(12),
        fill=MUTED,
    )
    d.text((w - 72, fy + 20), f"{w} × {h} PX  ·  PNG", font=mono(12), fill=MUTED, anchor="ra")
    d.text((w - 72, fy + 46), "Replace file; keep filename.", font=mono(12), fill=MUTED, anchor="ra")
    return img, d


def empty_plot(d: ImageDraw.ImageDraw, box, xlabel: str, ylabel: str, x_slots=8, bars=False):
    x0, y0, x1, y1 = box
    # grid
    for i in range(1, 8):
        x = x0 + (x1 - x0) * i / 8
        d.line((x, y0, x, y1), fill=FAINT, width=1)
    for i in range(1, 6):
        y = y0 + (y1 - y0) * i / 6
        d.line((x0, y, x1, y), fill=FAINT, width=1)
    # axes
    d.line((x0, y0, x0, y1), fill=INK, width=2)
    d.line((x0, y1, x1, y1), fill=INK, width=2)
    # ticks — intentionally unlabelled: no scale is asserted
    for i in range(9):
        x = x0 + (x1 - x0) * i / 8
        d.line((x, y1, x, y1 + 9), fill=INK, width=2)
    for i in range(7):
        y = y1 - (y1 - y0) * i / 6
        d.line((x0 - 9, y, x0, y), fill=INK, width=2)

    if bars:
        slot = (x1 - x0) / (x_slots + 1)
        for i in range(1, x_slots + 1):
            cx = x0 + slot * i
            bw = slot * 0.42
            d.rectangle((cx - bw / 2, y0 + 60, cx + bw / 2, y1 - 2), outline=LINE, width=2)
            d.text((cx, y1 + 16), f"S-{i:02d}", font=mono(11), fill=MUTED, anchor="ma")

    # Axis titles (no numeric values)
    d.text(((x0 + x1) / 2, y1 + 44), xlabel, font=mono(13), fill=MUTED, anchor="ma")
    yl = Image.new("RGBA", (500, 30), (0, 0, 0, 0))
    ImageDraw.Draw(yl).text((250, 4), ylabel, font=mono(13), fill=MUTED, anchor="ma")
    yl = yl.rotate(90, expand=True)
    img = d._image
    img.paste(yl, (int(x0 - 56), int((y0 + y1) / 2 - yl.height / 2)), yl)

    # Watermark
    wm = "NO VERIFIED DATASET"
    f = mono(25, "SemiBold")
    tw = d.textlength(wm, font=f) + 22 * len(wm)
    d.text(((x0 + x1) / 2 - tw / 2, (y0 + y1) / 2 - 40), wm, font=f, fill=LINE)
    d.text(
        ((x0 + x1) / 2, (y0 + y1) / 2 + 4),
        "PLOT RENDERS ONLY WHEN VERIFIED DATA IS SUPPLIED",
        font=mono(12),
        fill=LINE,
        anchor="ma",
    )


def aas_calibration():
    w, h = 1600, 1000
    img, d = base_plate(
        w, h, "FIG. 01", "AAS — Calibration series", "Atomic absorption spectrometry", "aas"
    )
    d.rectangle((72, 286, w - 72, h - 150), outline=LINE, width=1)
    empty_plot(d, (232, 356, w - 150, h - 250), "CONCENTRATION (mg L⁻¹)", "ABSORBANCE (a.u.)")
    d.text((232, h - 172), "CALIBRANT LEVELS, REAGENTS AND INSTRUMENT CONDITIONS TO BE ENTERED FROM THE VALIDATED METHOD.",
           font=mono(11), fill=MUTED)
    img.save(OUT / "fig-01-aas-calibration.png", optimize=True)


def aas_samples():
    w, h = 1600, 1000
    img, d = base_plate(
        w, h, "FIG. 02", "AAS — Sample quantification", "Atomic absorption spectrometry", "aas"
    )
    d.rectangle((72, 286, w - 72, h - 150), outline=LINE, width=1)
    empty_plot(d, (232, 356, w - 150, h - 250), "SAMPLE ID", "CONCENTRATION (mg L⁻¹)", x_slots=8, bars=True)
    d.text((232, h - 172), "SAMPLE IDENTIFIERS ARE PLACEHOLDERS. NO MEASURED CONCENTRATIONS ARE SHOWN.",
           font=mono(11), fill=MUTED)
    img.save(OUT / "fig-02-aas-samples.png", optimize=True)


def ftir():
    w, h = 1600, 1000
    img, d = base_plate(
        w, h, "FIG. 03", "FT-IR — Functional group survey", "Fourier-transform infrared spectroscopy", "ftir"
    )
    d.rectangle((72, 286, w - 72, h - 150), outline=LINE, width=1)
    empty_plot(d, (232, 356, w - 150, h - 250), "WAVENUMBER (cm⁻¹) — HIGH TO LOW", "TRANSMITTANCE (%)")
    # reverse arrow on x axis to signal conventional FT-IR direction
    d.line((w - 178, h - 202, w - 198, h - 202), fill=MUTED, width=1)
    d.polygon([(w - 200, h - 202), (w - 193, h - 206), (w - 193, h - 198)], fill=MUTED)
    d.text((232, h - 172), "BAND ASSIGNMENTS ARE NOT PUBLISHED UNTIL EACH PEAK IS VERIFIED AGAINST PRIMARY LITERATURE.",
           font=mono(11), fill=MUTED)
    img.save(OUT / "fig-03-ftir-spectrum.png", optimize=True)


def sem(kind: str, fig_no: str, title: str):
    w, h = 1400, 1100
    img, d = base_plate(w, h, fig_no, title, "Scanning electron microscopy", "sem")
    field = (72, 286, w - 72, h - 170)
    d.rectangle(field, outline=LINE, width=1)
    # inner frame + centre crosshair
    x0, y0, x1, y1 = 150, 340, w - 150, h - 250
    d.rectangle((x0, y0, x1, y1), outline=LINE, width=1)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    d.line((cx - 26, cy, cx + 26, cy), fill=INK, width=1)
    d.line((cx, cy - 26, cx, cy + 26), fill=INK, width=1)
    d.ellipse((cx - 90, cy - 90, cx + 90, cy + 90), outline=FAINT, width=1)
    # corner metadata, intentionally pending
    d.text((x0 + 16, y0 + 14), "DETECTOR — PENDING", font=mono(11), fill=MUTED)
    d.text((x1 - 16, y0 + 14), "MAG / kV / WD — PENDING", font=mono(11), fill=MUTED, anchor="ra")
    # scale bar without a numeric value
    d.line((x0 + 20, y1 - 26, x0 + 190, y1 - 26), fill=INK, width=5)
    d.text((x0 + 20, y1 - 54), "SCALE SET FROM VERIFIED EXPORT", font=mono(10), fill=MUTED)
    d.text((x1 - 16, y1 - 54), "FIELD OF VIEW — PENDING", font=mono(10), fill=MUTED, anchor="ra")

    d.text((cx, cy - 130), "MICROGRAPH PENDING", font=mono(22, "SemiBold"), fill=LINE, anchor="ma")
    d.text((cx, cy + 118), "NO IMAGE CONTENT IN THIS PLACEHOLDER", font=mono(11), fill=LINE, anchor="ma")
    d.text((72, h - 150), "ACQUISITION PARAMETERS, CROPPING AND ANY IMAGE PROCESSING MUST BE DISCLOSED WITH THE FINAL PLATE.",
           font=mono(10), fill=MUTED)
    img.save(OUT / f"{fig_no.lower().replace('. ', '-')}-{kind}.png", optimize=True)


def eds():
    w, h = 1600, 1100
    img, d = base_plate(
        w, h, "FIG. 06", "SEM–EDS — Elemental map set", "Energy-dispersive X-ray spectroscopy", "eds"
    )
    d.rectangle((72, 286, w - 72, h - 170), outline=LINE, width=1)
    labels = ["MAP 01 — CHANNEL TBD", "MAP 02 — CHANNEL TBD", "MAP 03 — CHANNEL TBD"]
    size = 330
    gap = 60
    total = size * 3 + gap * 2
    sx = (w - total) // 2
    sy = 350
    for i, label in enumerate(labels):
        x = sx + i * (size + gap)
        d.rectangle((x, sy, x + size, sy + size), outline=LINE, width=2)
        # dashed inner field
        dash = 14
        for t in range(x + 20, x + size - 20, dash * 2):
            d.line((t, sy + 20, min(t + dash, x + size - 20), sy + 20), fill=FAINT)
            d.line((t, sy + size - 20, min(t + dash, x + size - 20), sy + size - 20), fill=FAINT)
        d.text((x + size / 2, sy + size / 2), "NO MAP", font=mono(20, "SemiBold"), fill=LINE, anchor="ma")
        d.text((x + size / 2, sy + size / 2 + 26), "ACQUIRED DATA PENDING", font=mono(10), fill=LINE, anchor="ma")
        d.text((x, sy + size + 16), label, font=mono(11), fill=MUTED)
    d.text((sx, sy + size + 74), "ELEMENT CHANNELS, ACCELERATING VOLTAGE, PIXEL SIZE AND QUANTIFICATION METHOD TO BE DOCUMENTED WITH THE VERIFIED EXPORT.",
           font=mono(10), fill=MUTED)
    img.save(OUT / "fig-06-sem-eds-map.png", optimize=True)


def og_image():
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), PAPER)
    d = ImageDraw.Draw(img)
    for x in range(0, w, 40):
        d.line((x, 0, x, h), fill="#EAE6D8", width=1)
    for y in range(0, h, 40):
        d.line((0, y, w, y), fill="#EAE6D8", width=1)
    d.rectangle((32, 32, w - 32, h - 32), outline=LINE, width=1)

    # Mark
    d.rectangle((72, 64, 108, 100), fill=INK)
    for i, y in enumerate(range(72, 96, 7)):
        d.line((80, y, 98 if i < 3 else 90, y), fill=LIME if i == 3 else PAPER, width=2)
    d.text((124, 66), "BHEMETRIA RESEARCH", font=sans(22, "Bold"), fill=INK)
    d.text((w - 72, 72), "RESEARCH DOSSIER · 2026", font=mono(13), fill=MUTED, anchor="ra")

    d.text((72, 196), "Water research,", font=sans(78, "SemiBold"), fill=INK)
    d.text((72, 282), "held to evidence.", font=sans(78, "SemiBold"), fill=INK)
    d.rectangle((72, 400, 210, 409), fill=LIME)
    d.text((72, 436), "Research-driven sustainable water innovation.", font=sans(26), fill="#3F4F46")
    d.text((72, h - 84), "I2ASPO 2026  ·  FIGURES PENDING VERIFICATION", font=mono(12), fill=PENDING)
    d.text((w - 72, h - 84), "RESEARCH.BHEMETRIA", font=mono(12), fill=MUTED, anchor="ra")
    img.save(ROOT / "public" / "og.png", optimize=True)


if __name__ == "__main__":
    aas_calibration()
    aas_samples()
    ftir()
    sem("sem-surface", "FIG. 04", "SEM — Surface morphology")
    sem("sem-cross-section", "FIG. 05", "SEM — Cross-section")
    eds()
    og_image()
    for p in sorted(OUT.glob("*.png")):
        print(f"{p.name:36} {p.stat().st_size / 1024:6.1f} KB")
    og = ROOT / "public" / "og.png"
    print(f"{og.name:36} {og.stat().st_size / 1024:6.1f} KB")
