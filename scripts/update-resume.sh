#!/bin/sh
# Usage: scripts/update-resume.sh "/path/to/new-resume.pdf"
# 1. Copies the PDF into private/ (only served by the tracked /resume/download route).
# The PDF is shown as-is by the browser's own viewer, so there is nothing else to generate.
set -e
[ -f "$1" ] || { echo "Usage: $0 path/to/resume.pdf"; exit 1; }
cd "$(dirname "$0")/.."
cp "$1" private/prince-pal-resume.pdf
echo "Done: private/prince-pal-resume.pdf updated"
