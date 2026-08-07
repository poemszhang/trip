#!/usr/bin/env python3
"""Export August 2026 nafuda to PDF via headless Chrome."""

from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent
HTML = ROOT / "export-print.html"
PDF = ROOT / "august-2026-nafuda.pdf"
URL = HTML.as_uri()
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def main():
    subprocess.run([
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={PDF}",
        URL,
    ], check=True)
    print(f"PDF exported: {PDF}")


if __name__ == "__main__":
    main()
