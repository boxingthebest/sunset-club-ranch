#!/usr/bin/env bash
# Builds the web version of the owner's flagship promo film
# (original: incoming-media/flagship/sunset-club-ranch-flagship-original.mp4,
# 1920x1080, 25fps, 89s, with the owner-added TikTok soundtrack).
# Picture is untouched apart from a 720p H.264 re-encode; audio is kept.
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"
SRC="incoming-media/flagship/sunset-club-ranch-flagship-original.mp4"
OUT="public/media/video/sunset-club-ranch-flagship-film.mp4"
POSTER="public/media/video/sunset-club-ranch-flagship-poster.webp"
test -f "$SRC" || { echo "Missing original: $SRC" >&2; exit 1; }

ffmpeg -y -v error -i "$SRC" \
  -vf "scale=1280:720:flags=lanczos" \
  -c:v libx264 -profile:v high -preset slower -crf 27 -maxrate 1000k -bufsize 2000k -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 2 -movflags +faststart "$OUT"
ffmpeg -y -v error -ss 84 -i "$SRC" -frames:v 1 -vf "scale=1600:900" "$POSTER.tmp.png"
convert "$POSTER.tmp.png" -strip -define webp:method=6 -quality 82 "$POSTER" && rm -f "$POSTER.tmp.png"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUT"
identify "$POSTER"
