#!/usr/bin/env python3
"""Extract first PNG from PPTX as template background."""

import argparse
import os
import sys
import zipfile


def extract(pptx_path: str, out_dir: str, pick: str = "largest") -> str:
    """Extract slide background PNG from PPTX media.

    pick=largest: prefer biggest PNG (full-bleed backgrounds)
    pick=first: first PNG in sorted order (legacy, often wrong side-panel photo)
    """
    os.makedirs(out_dir, exist_ok=True)
    out_png = os.path.join(out_dir, "template_bg.png")
    with zipfile.ZipFile(pptx_path, "r") as z:
        media = [n for n in z.namelist() if "media" in n and n.lower().endswith(".png")]
        if not media:
            raise SystemExit("no PNG found in pptx media/")
        if pick == "largest":
            media.sort(key=lambda n: z.getinfo(n).file_size, reverse=True)
        else:
            media.sort()
        src = media[0]
        print(f"using media: {src} ({z.getinfo(src).file_size // 1024}KB)", file=sys.stderr)
        z.extract(src, out_dir)
        extracted = os.path.join(out_dir, src)
        if os.path.exists(out_png):
            os.remove(out_png)
        os.replace(extracted, out_png)
        # cleanup nested dirs
        parts = src.split("/")
        if len(parts) > 1:
            nested = os.path.join(out_dir, parts[0])
            if os.path.isdir(nested) and not os.listdir(nested):
                os.rmdir(nested)
    print(f"extracted: {out_png}")
    return out_png


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("pptx")
    p.add_argument("out_dir", default=".", nargs="?")
    args = p.parse_args()
    extract(args.pptx, args.out_dir)


if __name__ == "__main__":
    main()
