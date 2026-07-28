#!/bin/bash
# Optional: convert PPTX to PDF via LibreOffice (install: brew install --cask libreoffice)
set -euo pipefail
PPTX="${1:?usage: export_pdf.sh input.pptx [out_dir]}"
OUT_DIR="${2:-$(dirname "$PPTX")}"
if command -v soffice >/dev/null 2>&1; then
  soffice --headless --convert-to pdf --outdir "$OUT_DIR" "$PPTX"
  echo "pdf: $OUT_DIR/$(basename "${PPTX%.pptx}.pdf")"
elif command -v /Applications/LibreOffice.app/Contents/MacOS/soffice >/dev/null 2>&1; then
  /Applications/LibreOffice.app/Contents/MacOS/soffice --headless --convert-to pdf --outdir "$OUT_DIR" "$PPTX"
  echo "pdf: $OUT_DIR/$(basename "${PPTX%.pptx}.pdf")"
else
  echo "LibreOffice not found. Install: brew install --cask libreoffice" >&2
  echo "Or open $PPTX in Keynote/PowerPoint and export PDF manually." >&2
  exit 1
fi
