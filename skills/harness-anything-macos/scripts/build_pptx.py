#!/usr/bin/env python3
"""Build PPTX from harness-anything JSON schema (macOS / cross-platform)."""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Emu, Pt

# 960x540 pt canvas at 72 DPI -> EMU conversion: 1 pt = 12700 EMU
PT = 12700


def pt(v: float) -> int:
    return int(v * PT)


def hex_rgb(h: str) -> RGBColor:
    h = h.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def set_slide_bg_image(slide, bg_path: str, width: int, height: int) -> None:
    if not bg_path or not os.path.isfile(bg_path):
        return
    slide.shapes.add_picture(bg_path, 0, 0, width=width, height=height)


def add_text(slide, e: dict, default_font: str) -> None:
    x, y, w, h = pt(e["x"]), pt(e["y"]), pt(e["w"]), pt(e["h"])
    box = slide.shapes.add_textbox(x, y, w, h)
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.text = e.get("text", "")
    align = e.get("align", 1)
    p.alignment = {1: PP_ALIGN.CENTER, 2: PP_ALIGN.CENTER, 0: PP_ALIGN.LEFT}.get(align, PP_ALIGN.CENTER)
    run = p.runs[0] if p.runs else p.add_run()
    if not p.runs:
        run.text = e.get("text", "")
    run.font.size = Pt(e.get("fs", 18))
    run.font.bold = e.get("bold", False)
    run.font.color.rgb = hex_rgb(e.get("color", "#333333"))
    font = e.get("font", default_font)
    for fallback in (font, "PingFang SC", "Heiti SC", "Arial Unicode MS"):
        try:
            run.font.name = fallback
            break
        except Exception:
            continue
    spacing = e.get("line_spacing", 1.4)
    p.line_spacing = spacing


def add_line(slide, e: dict) -> None:
    x, y, w, h = pt(e["x"]), pt(e["y"]), pt(e["w"]), pt(e["h"])
    shape = slide.shapes.add_shape(1, x, y, w, h)  # rectangle
    shape.fill.solid()
    shape.fill.fore_color.rgb = hex_rgb(e.get("color", "#333333"))
    shape.line.fill.background()


def add_image(slide, e: dict, base_dir: Path) -> None:
    path = e.get("path", "")
    if not os.path.isabs(path):
        path = str(base_dir / path)
    if not os.path.isfile(path):
        print(f"warn: image not found: {path}", file=sys.stderr)
        return
    slide.shapes.add_picture(path, pt(e["x"]), pt(e["y"]), pt(e["w"]), pt(e["h"]))


def add_table(slide, e: dict) -> None:
    rows = e.get("rows", [])
    if not rows:
        return
    cols = len(rows[0])
    x, y, w, h = pt(e["x"]), pt(e["y"]), pt(e["w"]), pt(e["h"])
    table = slide.shapes.add_table(len(rows), cols, x, y, w, h).table
    for ri, row in enumerate(rows):
        for ci, cell_text in enumerate(row):
            cell = table.cell(ri, ci)
            cell.text = str(cell_text)
            for p in cell.text_frame.paragraphs:
                p.font.size = Pt(e.get("fs", 12))


def rrect_fill(slide, x, y, w, h, color: str):
    shape = slide.shapes.add_shape(5, x, y, w, h)  # rounded rectangle
    shape.fill.solid()
    shape.fill.fore_color.rgb = hex_rgb(color)
    shape.line.fill.background()
    return shape


def add_cards_2x3(slide, e: dict) -> None:
    items = e["items"]
    sy = e.get("start_y", 72)
    cw, ch, gx, gy = pt(290), pt(208), pt(8), pt(8)
    for i, item in enumerate(items):
        r, c = divmod(i, 3)
        x = pt(30) + c * (cw + gx)
        y = pt(sy) + r * (ch + gy)
        col = item["color"]
        rrect_fill(slide, x, y, cw, ch, "#F2F4F7")
        add_line(slide, {"x": x / PT, "y": y / PT, "w": cw / PT, "h": 4 / PT, "color": col})
        add_text(slide, {"x": x / PT, "y": y / PT + 12, "w": cw / PT, "h": 28, "text": item["title"],
                        "fs": 18, "color": col, "bold": True, "align": 2}, "PingFang SC")
        add_text(slide, {"x": x / PT + 14, "y": y / PT + 44, "w": (cw - pt(28)) / PT, "h": (ch - pt(54)) / PT,
                        "text": item["desc"], "fs": 14, "color": "#333333", "align": 2, "line_spacing": 1.3}, "PingFang SC")


def add_cards_2x2_four(slide, e: dict) -> None:
    items = e["items"]
    sy = e.get("start_y", 72)
    cw, ch, gx, gy = pt(440), pt(220), pt(15), pt(10)
    for i, item in enumerate(items):
        r, c = divmod(i, 2)
        x = pt(30) + c * (cw + gx)
        y = pt(sy) + r * (ch + gy)
        col = item["color"]
        rrect_fill(slide, x, y, cw, ch, "#F2F4F7")
        add_line(slide, {"x": x / PT, "y": y / PT, "w": cw / PT, "h": 4 / PT, "color": col})
        add_text(slide, {"x": x / PT + 16, "y": y / PT + 14, "w": (cw - pt(32)) / PT, "h": 28,
                        "text": item["title"], "fs": 20, "color": col, "bold": True, "align": 2}, "PingFang SC")
        add_text(slide, {"x": x / PT + 16, "y": y / PT + 48, "w": (cw - pt(32)) / PT, "h": (ch - pt(60)) / PT,
                        "text": item["desc"], "fs": 15, "color": "#333333", "align": 2, "line_spacing": 1.35}, "PingFang SC")


def add_cards_1x4_info(slide, e: dict) -> None:
    items = e["items"]
    sy = e.get("start_y", 390)
    cw, ch, gap = pt(220), pt(120), pt(8)
    brand = e.get("brand_color", "#660874")
    for i, item in enumerate(items):
        x = pt(30) + i * (cw + gap)
        y = pt(sy)
        rrect_fill(slide, x, y, cw, ch, "#F2F4F7")
        add_line(slide, {"x": x / PT, "y": y / PT, "w": cw / PT, "h": 4 / PT, "color": brand})
        add_text(slide, {"x": x / PT, "y": y / PT + 18, "w": cw / PT, "h": 48,
                        "text": item["num"], "fs": 30, "color": brand, "bold": True, "align": 2}, "PingFang SC")
        add_text(slide, {"x": x / PT, "y": y / PT + 68, "w": cw / PT, "h": 48,
                        "text": item["label"], "fs": 15, "color": "#333333", "align": 2, "line_spacing": 1.3}, "PingFang SC")


def add_card_list_wide(slide, e: dict) -> None:
    items = e["items"]
    sy = e.get("start_y", 85)
    ih = e.get("item_h", 48)
    gap = e.get("gap", 2)
    cols = ["#660874", "#8B1A6B", "#D2691E", "#2E5090", "#3A6B2C", "#B8860B", "#B22222"]
    title_c = e.get("title_color", "#1A1A1A")
    sub_c = e.get("sub_color", "#555555")
    for i, item in enumerate(items):
        y = sy + i * (ih + gap)
        col = cols[i % len(cols)]
        # number circle approximated as small rounded box
        cx, cy, cs = pt(150), pt(y + 8), pt(30)
        circ = slide.shapes.add_shape(9, cx, cy, cs, cs)
        circ.fill.solid()
        circ.fill.fore_color.rgb = hex_rgb(col)
        circ.line.fill.background()
        add_text(slide, {"x": 150, "y": y + 8, "w": 30, "h": 30, "text": item["num"],
                        "fs": 11, "color": "#FFFFFF", "bold": True, "align": 2}, "PingFang SC")
        add_text(slide, {"x": 195, "y": y + 6, "w": 260, "h": 26, "text": item["title"],
                        "fs": 19, "color": title_c, "bold": True, "align": 0}, "PingFang SC")
        add_text(slide, {"x": 195, "y": y + 34, "w": 600, "h": 15, "text": item["sub"],
                        "fs": 14, "color": sub_c, "align": 0}, "PingFang SC")


def add_tagline_bar(slide, e: dict) -> None:
    col = e.get("color", "#660874")
    x, y, w, h = pt(e["x"]), pt(e["y"]), pt(e["w"]), pt(e["h"])
    rrect_fill(slide, x, y, w, h, col)
    add_text(slide, {"x": e["x"] + 10, "y": e["y"] + 6, "w": e["w"] - 20, "h": e["h"] - 12,
                    "text": e["text"], "fs": 14, "color": "#FFFFFF", "align": 2}, "PingFang SC")


def add_cards_1x3_big(slide, e: dict) -> None:
    items = e["items"]
    sy = e.get("start_y", 72)
    cw, ch, gap = pt(285), pt(250), pt(14)
    for i, item in enumerate(items):
        x = pt(40) + i * (cw + gap)
        y = pt(sy)
        col = item["color"]
        rrect_fill(slide, x, y, cw, ch, "#F2F4F7")
        add_line(slide, {"x": x / PT, "y": y / PT, "w": cw / PT, "h": 5 / PT, "color": col})
        add_text(slide, {"x": x / PT + 16, "y": y / PT + 20, "w": (cw - pt(32)) / PT, "h": 58,
                        "text": item["title"], "fs": 20, "color": col, "bold": True, "align": 2, "line_spacing": 1.2}, "PingFang SC")
        add_text(slide, {"x": x / PT + 16, "y": y / PT + 98, "w": (cw - pt(32)) / PT, "h": (ch - pt(112)) / PT,
                        "text": item["desc"], "fs": 16, "color": "#333333", "align": 2, "line_spacing": 1.4}, "PingFang SC")


def add_card_row_5(slide, e: dict) -> None:
    items = e["items"]
    sy = e.get("start_y", 72)
    cw, ch, gap = pt(172), pt(350), pt(5)
    for i, item in enumerate(items):
        x = pt(25) + i * (cw + gap)
        y = pt(sy)
        col = item["color"]
        rrect_fill(slide, x, y, cw, ch, "#F2F4F7")
        add_line(slide, {"x": x / PT, "y": y / PT, "w": cw / PT, "h": 4 / PT, "color": col})
        add_text(slide, {"x": x / PT + 10, "y": y / PT + 86, "w": (cw - pt(20)) / PT, "h": 40,
                        "text": item["title"], "fs": 15, "color": col, "bold": True, "align": 2, "line_spacing": 1.2}, "PingFang SC")
        add_text(slide, {"x": x / PT + 10, "y": y / PT + 140, "w": (cw - pt(20)) / PT, "h": (ch - pt(152)) / PT,
                        "text": item["desc"], "fs": 14, "color": "#555555", "align": 2, "line_spacing": 1.35}, "PingFang SC")


HANDLERS = {
    "text": lambda s, e, b: add_text(s, e, "PingFang SC"),
    "line": lambda s, e, b: add_line(s, e),
    "image": lambda s, e, b: add_image(s, e, b),
    "table": lambda s, e, b: add_table(s, e),
    "cards_2x3": lambda s, e, b: add_cards_2x3(s, e),
    "cards_2x2_four": lambda s, e, b: add_cards_2x2_four(s, e),
    "cards_1x4_info": lambda s, e, b: add_cards_1x4_info(s, e),
    "card_list_wide": lambda s, e, b: add_card_list_wide(s, e),
    "tagline_bar": lambda s, e, b: add_tagline_bar(s, e),
    "cards_1x3_big": lambda s, e, b: add_cards_1x3_big(s, e),
    "card_row_5": lambda s, e, b: add_card_row_5(s, e),
}


def build(json_path: str, out_path: str, bg_path: str | None = None) -> None:
    base_dir = Path(json_path).resolve().parent
    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    cw, ch = data["canvas"]["w"], data["canvas"]["h"]
    prs = Presentation()
    prs.slide_width = pt(cw)
    prs.slide_height = pt(ch)
    blank = prs.slide_layouts[6]

    for slide_data in data["slides"]:
        slide = prs.slides.add_slide(blank)
        if bg_path:
            set_slide_bg_image(slide, bg_path, pt(cw), pt(ch))
        for elem in slide_data.get("elements", []):
            t = elem.get("type")
            fn = HANDLERS.get(t)
            if fn:
                fn(slide, elem, base_dir)
            else:
                print(f"warn: unknown element type: {t}", file=sys.stderr)

    os.makedirs(os.path.dirname(os.path.abspath(out_path)) or ".", exist_ok=True)
    prs.save(out_path)
    print(f"saved: {out_path} ({len(data['slides'])} slides)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build PPTX from harness-anything JSON")
    parser.add_argument("json", help="Path to data.json")
    parser.add_argument("output", help="Output .pptx path")
    parser.add_argument("--bg", help="Background template image (template_bg.png)")
    args = parser.parse_args()
    build(args.json, args.output, args.bg)


if __name__ == "__main__":
    main()
