#!/usr/bin/env bash
# Rebuilds a styled CV .docx from a Markdown master, archives the previous .docx,
# and produces the PDF that the website links to.
#
# Nothing here is specific to one person or one machine: everything the script
# needs is read from cv-config.env, which sits next to this file.
#
# Requirements (see README.md in this folder):
#   bash, node + npm, and LibreOffice (the `soffice` command).
#
# Usage:
#   ./update-cv.sh            rebuild only if the Markdown master changed
#   ./update-cv.sh --force    rebuild regardless

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# ---------- configuration ----------
CONFIG="${CV_CONFIG:-$HERE/cv-config.env}"
if [ ! -f "$CONFIG" ]; then
  echo "ERROR: no config found at $CONFIG"
  echo "Copy cv-config.env.example to cv-config.env and edit it first."
  exit 1
fi
# shellcheck disable=SC1090
source "$CONFIG"

: "${CV_DIR:?CV_DIR must be set in $CONFIG}"
: "${SITE_DIR:?SITE_DIR must be set in $CONFIG}"
: "${CV_MD_PATTERN:=^CV-Master.*\.md$}"
: "${DOCX_NAME:=CV-Master.docx}"
: "${PDF_NAME:=CV.pdf}"
: "${CV_HEADER:=Curriculum Vitae}"
export CV_MD_PATTERN CV_HEADER

WORK="${WORK_DIR:-/tmp/cv-build}"

# ---------- locate the Markdown master (most recently modified match) ----------
MD=$(ls -t "$CV_DIR"/*.md 2>/dev/null \
     | while read -r f; do
         if basename "$f" | grep -qE "$CV_MD_PATTERN"; then echo "$f"; fi
       done | head -1 || true)
if [ -z "${MD:-}" ]; then
  echo "ERROR: no Markdown master matching /$CV_MD_PATTERN/ found in $CV_DIR"
  exit 1
fi

# ---------- skip if unchanged ----------
HASH=$(sha256sum "$MD" | awk '{print $1}')
HASHFILE="$CV_DIR/.cv-md-hash"
if [ "${1:-}" != "--force" ] && [ -f "$HASHFILE" ] && [ "$(cat "$HASHFILE")" = "$HASH" ]; then
  echo "NOCHANGE (master unchanged since the last run)"
  exit 0
fi

# ---------- prepare the build directory ----------
mkdir -p "$WORK"
cd "$WORK"
if ! node -e "require.resolve('docx')" 2>/dev/null; then
  echo "Installing the 'docx' npm library (first run only)..."
  npm init -y >/dev/null 2>&1
  npm install docx@8 >/dev/null 2>&1
fi
cp "$HERE/build-cv.js" "$WORK/build-cv.js"

# ---------- archive the previous .docx ----------
TS=$(date +%Y%m%d-%H%M%S)
mkdir -p "$CV_DIR/archive"
if [ -f "$CV_DIR/$DOCX_NAME" ]; then
  cp "$CV_DIR/$DOCX_NAME" "$CV_DIR/archive/${DOCX_NAME%.docx}-$TS.docx"
fi

# ---------- Markdown -> DOCX ----------
CV_DIR="$CV_DIR" MD_PATH="$MD" OUT_DOCX="$CV_DIR/$DOCX_NAME" node "$WORK/build-cv.js"

# ---------- DOCX -> PDF (LibreOffice headless) ----------
if ! command -v soffice >/dev/null 2>&1; then
  echo "WARNING: LibreOffice ('soffice') was not found. The .docx was rebuilt, but no PDF was produced."
  echo "Either install LibreOffice, or open the .docx yourself and use File > Export as PDF, saving it to:"
  echo "  $SITE_DIR/$PDF_NAME"
  echo "$HASH" > "$HASHFILE"
  exit 0
fi
export HOME="${HOME:-/tmp}"
timeout 150 soffice --headless --convert-to pdf --outdir "$WORK" "$CV_DIR/$DOCX_NAME" >/dev/null 2>&1
BUILT_PDF="$WORK/${DOCX_NAME%.docx}.pdf"
if [ ! -f "$BUILT_PDF" ]; then
  echo "ERROR: LibreOffice did not produce a PDF. Is another LibreOffice window open? Close it and retry."
  exit 1
fi
cp "$BUILT_PDF" "$SITE_DIR/$PDF_NAME"
cp "$BUILT_PDF" "$CV_DIR/$PDF_NAME"

echo "$HASH" > "$HASHFILE"
echo "UPDATED: rebuilt $DOCX_NAME and $PDF_NAME from $(basename "$MD"); previous docx archived with timestamp $TS"
echo "Next: commit $SITE_DIR/$PDF_NAME to your repository so the website serves the new file."
