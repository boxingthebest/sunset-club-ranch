#!/usr/bin/env bash
# Builds every web derivative from the owner-supplied December 2026 photo set.
#
# Originals stay outside version control in incoming-media/december-2026/.
# Do not retouch, synthesize, or replace architecture, amenities or flooring.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"
SRC="$PROJECT_DIR/incoming-media/december-2026"
OUT="$PROJECT_DIR/public/media/december-2026"
OG="$PROJECT_DIR/public/media/og"
EO="$PROJECT_DIR/public/media/estate-overview"
GG="$PROJECT_DIR/public/media/guest-guide/current-listing"
mkdir -p "$OUT" "$OG" "$EO" "$GG"

if ! command -v convert >/dev/null 2>&1; then
  sudo apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y imagemagick >/tmp/sunset-imagemagick-install.log
fi

# photo number -> published slug
PHOTOS='
01 main-backyard
02 aerial-property
03 aerial-labeled
04 pool-fringe-umbrellas
05 backyard-courts-soccer
06 outdoor-bar-guests
07 front-entrance-night
08 wellness-spa
09 living-room-game
10 lawn-dinner
11 front-entrance-day
12 dining-room-screen
13 giant-chess-night
14 giant-chess-day
15 sign-night
16 gate
17 sign-day
18 game-room-pool-table
19 movie-screen-twilight
20 movie-screen-night
21 outdoor-kitchen-pergola
22 outdoor-kitchen-grill
23 pizza-oven
24 bocce-beanbag-night
25 outdoor-seating-pergola
26 putting-green
27 pool-dusk
28 backyard-dusk
29 courts-night
30 courts-day
31 volleyball-court
32 backyard-fireplace
33 pool-big-screen
34 living-room
35 living-room-wide
36 living-room-tv-wall
37 dining-room
38 kitchen-area
39 kitchen
40 kitchen-main
41 coffee-makers
42 bathroom-1
43 bedroom-1
44 bedroom-1-detail
45 bedroom-2
46 bedroom-2-ensuite
47 master-suite
48 master-suite-vanity
49 master-suite-sitting
50 master-suite-dresser
51 longhorn-art
52 master-bathroom
53 bedroom-4
54 bedroom-4-tv
55 bathroom-3
56 laundry
57 ping-pong
58 gh1-bathroom-4
59 gh1-bathroom-5
60 gh1-bunk-shuffleboard
61 gh1-bunks
62 gh1-bunk-lounge
63 gh1-bunk-sofa
64 gh1-bunk-ladder
65 gh1-shuffleboard
66 gh1-arcade
67 gh1-bunk-art
68 gh2-living
69 gh2-dining
70 gh2-kitchen
71 gh2-bedroom-6
72 gh2-bathroom-6
73 gh2-bedroom-7
74 gh2-bedroom-8
75 gh2-bedroom-9
76 outdoor-bar
77 palapa-putting-green
78 beer-taps
79 pool-table-detail
80 dining-table-detail
81 cowboy-art
82 dog-statue
83 coffee-station
84 master-suite-living
85 master-bath-art
86 aerial-dusk
88 soccer-field-day
89 soccer-field-dusk
90 pink-casita
91 wallpaper-pattern
92 outside-bathroom
'

source_for() {
  local num="$1"
  local found
  found=$(find "$SRC" -maxdepth 1 -type f -name "Photo ${num}[ -]*" | head -1)
  test -n "$found" || { echo "Missing original for photo $num" >&2; exit 1; }
  echo "$found"
}

echo "Exporting web photos..."
while read -r num slug; do
  [ -z "${num:-}" ] && continue
  src="$(source_for "$num")"
  convert "$src" -auto-orient -strip -resize '2400x2400>' -define webp:method=6 \
    -quality 84 "$OUT/$(printf '%02d' "$((10#$num))")-$slug.webp"
done <<< "$PHOTOS"

echo "Exporting labeled estate aerial (3:2 preview and full size)..."
convert "$(source_for 03)" -auto-orient -strip -resize '2304x1536^' -gravity center \
  -extent 2304x1536 -quality 86 "$EO/sunset-club-ranch-aerial-view-20261222-full.jpg"
convert "$EO/sunset-club-ranch-aerial-view-20261222-full.jpg" -strip -resize 1536x1024 \
  -define webp:method=6 -quality 82 "$EO/sunset-club-ranch-aerial-view-20261222.webp"

# Open Graph cards (1200x630), one per primary landing page.
og() {
  local num="$1" name="$2" gravity="${3:-center}"
  convert "$(source_for "$num")" -auto-orient -strip -resize '1600x1600>' \
    -gravity "$gravity" -resize '1200x630^' -extent 1200x630 -quality 82 "$OG/$name.jpg"
}
echo "Exporting social preview cards..."
og 01 home
og 34 stay
og 10 weddings north
og 25 corporate
og 27 festival
og 86 book-direct
og 20 after-dark
og 08 vision-2027

# Guest guide images keep their existing filenames and aspect ratios so every
# reference in src/guest-guide.js picks up the new photography automatically.
gg() {
  local num="$1" name="$2" w="$3" h="$4" gravity="${5:-center}"
  convert "$(source_for "$num")" -auto-orient -strip -resize "1440x1440>" \
    -gravity "$gravity" -resize "${w}x${h}^" -extent "${w}x${h}" -strip -quality 80 "$GG/$name.jpg"
}
echo "Exporting guest-guide photography..."
gg 01 01-pool-media-wall-hero 720 405
gg 86 02-night-arrival-aerial 720 540
gg 12 03-long-table-dinner 720 405
gg 26 04-putting-green-twilight 720 480
gg 30 05-recreation-courts 720 480
gg 35 06-lounge 720 540
gg 39 07-kitchen-bright 720 480
gg 40 08-kitchen-warm 720 540
gg 37 09-dining-long-table 720 540
gg 34 10-dining-lounge 720 540
gg 19 11-patio-media-wall-night 720 540
gg 11 12-exterior-arrival 720 480
gg 27 13-pool-twilight 720 480
gg 08 14-hot-tub-twilight 720 540
gg 25 15-lounge-wide 720 540

printf '\nPublished December photos: '
find "$OUT" -maxdepth 1 -type f -name '*.webp' | wc -l
du -sh "$OUT" "$OG" "$EO" "$GG"
