#!/usr/bin/env bash
# Builds the homepage "day-to-night" hero film from actual ranch photographs
# supplied by the owner in December 2026. Gentle zooms and crossfades only: no
# added scenery, people or effects. 1280x720, 24fps, silent, faststart.
#
# The film opens on Photo 01 (the Main Backyard), which is also the still
# behind it, so the first photo visitors see on desktop and mobile is Photo 01.
# Frames are rendered with bicubic subpixel transforms
# (scripts/render_hero_film.py); the old ffmpeg zoompan version stepped the
# zoom by whole pixels and made the hero visibly shake.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"
SRC="$PROJECT_DIR/incoming-media/december-2026"
OUT="$PROJECT_DIR/public/media/video/hero-day-to-night-20261222.mp4"

photo() { find "$SRC" -maxdepth 1 -type f -name "Photo $1[ -]*" | head -1; }

# Main Backyard (day) -> pool at dusk -> outdoor movie night -> lawn under string lights.
python3 scripts/render_hero_film.py \
  "$(photo 01)" "$(photo 27)" "$(photo 20)" "$(photo 24)" "$OUT"

ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUT"
