#!/bin/sh
# Renders the film and the poster into ../public/film. PY = a Python with numpy, skia-python, uharfbuzz.
set -e
cd "$(dirname "$0")"
PY=${PY:-python3}
export PYTHONDONTWRITEBYTECODE=1
OUT=../public/film
mkdir -p "$OUT"
rm -f "$OUT/.new.mp4" "$OUT/.poster.png"
"$PY" film.py "$OUT/.new.mp4"                 # H.264 yuv420p bt709, +faststart, no audio (stage.py)
"$PY" film.py --still 36 "$OUT/.poster.png"
ffmpeg -v error -y -i "$OUT/.poster.png" -q:v 4 "$OUT/poster.jpg"
rm "$OUT/.poster.png"
mv "$OUT/.new.mp4" "$OUT/ag-agencies.mp4"    # the old master stays until the new render is complete
