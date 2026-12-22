#!/usr/bin/env bash
# Builds the homepage "day-to-night" hero film from four actual ranch photographs
# supplied by the owner in December 2026. Gentle zooms and fades only: no added
# scenery, people or effects. 1280x720, 24fps, silent, faststart.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"
SRC="$PROJECT_DIR/incoming-media/december-2026"
OUT="$PROJECT_DIR/public/media/video/hero-day-to-night-20261222.mp4"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

photo() { find "$SRC" -maxdepth 1 -type f -name "Photo $1[ -]*" | head -1; }

# Pool in daylight -> pool at dusk -> outdoor movie night -> the lawn under string lights.
FRAMES=( "$(photo 04)" "$(photo 27)" "$(photo 20)" "$(photo 24)" )
ZOOMS=( "in" "in" "in" "in" )
i=0
for f in "${FRAMES[@]}"; do
  ffmpeg -y -loop 1 -i "$f" -vf "\
scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,\
zoompan=z='min(zoom+0.00045,1.12)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=108:s=1280x720:fps=24,\
format=yuv420p" -frames:v 108 -c:v libx264 -preset medium -crf 20 "$TMP/clip$i.mp4" \
    -loglevel error
  i=$((i+1))
done

ffmpeg -y -i "$TMP/clip0.mp4" -i "$TMP/clip1.mp4" -i "$TMP/clip2.mp4" -i "$TMP/clip3.mp4" \
  -filter_complex "\
[0:v][1:v]xfade=transition=fade:duration=1:offset=3.5[a];\
[a][2:v]xfade=transition=fade:duration=1:offset=7[b];\
[b][3:v]xfade=transition=fade:duration=1:offset=10.5[v]" \
  -map "[v]" -an -c:v libx264 -profile:v high -preset slow -crf 23 -pix_fmt yuv420p \
  -movflags +faststart "$OUT" -loglevel error

ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUT"
