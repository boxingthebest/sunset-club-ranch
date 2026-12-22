#!/usr/bin/env bash
# Export selected December 2026 originals to the same web derivatives used by
# scripts/process-december-photos.sh (max 2400px, WebP quality 84).
#
# Usage: scripts/export-december-photo.sh 05 31 88
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"
SRC="$PROJECT_DIR/incoming-media/december-2026"
OUT="$PROJECT_DIR/public/media/december-2026"
mkdir -p "$OUT"

# Reuse the canonical photo-number -> slug map from the full pipeline.
PHOTOS=$(awk "/^PHOTOS='/{f=1;next} f&&/^'$/{exit} f" scripts/process-december-photos.sh)

test "$#" -gt 0 || { echo "Usage: $0 <photo number> [photo number ...]" >&2; exit 1; }

for raw in "$@"; do
  num=$(printf '%02d' "$((10#$raw))")
  slug=$(awk -v n="$num" '$1==n{print $2}' <<< "$PHOTOS")
  test -n "$slug" || { echo "No slug for photo $num" >&2; exit 1; }
  src=$(find "$SRC" -maxdepth 1 -type f -name "Photo ${num}[ -]*" | head -1)
  test -n "$src" || { echo "Missing original for photo $num" >&2; exit 1; }
  convert "$src" -auto-orient -strip -resize '2400x2400>' -define webp:method=6 \
    -quality 84 "$OUT/$num-$slug.webp"
  echo "exported $num-$slug.webp"
done
