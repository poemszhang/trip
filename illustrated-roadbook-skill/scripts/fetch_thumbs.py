#!/usr/bin/env python3
"""Download Wikipedia page-image thumbs for a roadbook.

Usage:
  python3 fetch_thumbs.py /path/to/assets/manifest.json

manifest.json maps filename → English Wikipedia title:
  {"hero.jpg": "Palace of Westminster", "big-ben.jpg": "Big Ben"}

Writes files next to the manifest (or into the folder named in the JSON path).
Requires a real User-Agent; anonymous requests get 403.
"""
from __future__ import annotations

import json
import ssl
import sys
import urllib.parse
import urllib.request
from pathlib import Path

UA = "PeishiTravelRoadbook/1.0 (https://localhost; personal itinerary; contact=local)"
CTX = ssl.create_default_context()


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, context=CTX, timeout=40) as r:
        return r.read()


def thumb_for(title: str) -> str | None:
    q = urllib.parse.quote(title)
    api = (
        "https://en.wikipedia.org/w/api.php"
        f"?action=query&titles={q}&prop=pageimages"
        "&format=json&pithumbsize=1400&piprop=thumbnail"
    )
    data = json.loads(fetch(api).decode())
    page = next(iter(data["query"]["pages"].values()))
    return page.get("thumbnail", {}).get("source")


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: fetch_thumbs.py assets/manifest.json", file=sys.stderr)
        return 2
    manifest_path = Path(sys.argv[1]).expanduser().resolve()
    pages = json.loads(manifest_path.read_text(encoding="utf-8"))
    out = manifest_path.parent
    out.mkdir(parents=True, exist_ok=True)
    failed = 0
    for fname, title in pages.items():
        dest = out / fname
        try:
            thumb = thumb_for(title)
            if not thumb:
                print("NOIMG", fname, title)
                failed += 1
                continue
            dest.write_bytes(fetch(thumb))
            print("OK", fname, dest.stat().st_size, title)
        except Exception as e:
            print("FAIL", fname, type(e).__name__, e)
            failed += 1
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
