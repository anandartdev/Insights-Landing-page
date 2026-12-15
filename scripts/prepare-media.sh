#!/usr/bin/env bash
# Compress the Instagram downloads into web-ready files in public/media/.
#
# 1. Install ffmpeg (Windows: `winget install Gyan.FFmpeg`, then reopen the terminal).
# 2. Put the raw downloads in ./media-raw/ with these names (any common video/image type):
#      hero.mp4            reel 6 Dec  /reel/Dgm9zb-BXor/   (trim to an 8–12s loop first, or use HERO_START/HERO_LEN)
#      services-bg.mp4     reel 29 Oct /reel/DfFLBGKht9Z/
#      reel-1.mp4 … reel-6.mp4  (21 Nov, 13 Nov, 10 Nov, 7 Nov, 6 Nov, 3 Nov)
#      post-1.jpg … post-4.jpg  (30 Nov, 19 Nov, 11 Oct, 8 Oct)
# 3. Run from the project root:  bash scripts/prepare-media.sh
# 4. Flip the matching `ready` flags to true in lib/media.ts and rebuild.
set -euo pipefail

RAW="media-raw"
OUT="public/media"
HERO_START="${HERO_START:-0}"   # seconds into the source to start the hero loop
HERO_LEN="${HERO_LEN:-10}"      # loop length in seconds (8–12)

command -v ffmpeg >/dev/null || { echo "ffmpeg not found. Install it first (see top of this file)."; exit 1; }
mkdir -p "$OUT"

find_raw() { ls "$RAW/$1".* 2>/dev/null | head -n1 || true; }
size_kb() { echo $(( $(wc -c <"$1") / 1024 )); }

# --- Hero: 720p grayscale, no audio, H.264 CRF 28 + VP9 WebM + poster (target < 2.5 MB) ---
if src=$(find_raw hero) && [ -n "$src" ]; then
  ffmpeg -y -loglevel error -ss "$HERO_START" -t "$HERO_LEN" -i "$src" \
    -vf "scale=-2:720,format=gray" -an -c:v libx264 -crf 28 -preset veryfast -pix_fmt yuv420p -movflags +faststart "$OUT/hero.mp4"
  ffmpeg -y -loglevel error -ss "$HERO_START" -t "$HERO_LEN" -i "$src" \
    -vf "scale=-2:720,format=gray" -an -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 "$OUT/hero.webm"
  # Poster = first frame of the loop. It is the LCP element, so keep it small.
  ffmpeg -y -loglevel error -i "$OUT/hero.mp4" -frames:v 1 -q:v 5 "$OUT/hero-poster.jpg"
  echo "hero.mp4 $(size_kb "$OUT/hero.mp4") KB · hero.webm $(size_kb "$OUT/hero.webm") KB · poster $(size_kb "$OUT/hero-poster.jpg") KB"
  [ "$(size_kb "$OUT/hero.mp4")" -lt 2560 ] || echo "  ! hero.mp4 is over 2.5 MB: shorten HERO_LEN or raise -crf"
fi

# --- Services background: 720p grayscale, very low bitrate (shown at 20% opacity) ---
if src=$(find_raw services-bg) && [ -n "$src" ]; then
  ffmpeg -y -loglevel error -t 12 -i "$src" \
    -vf "scale=-2:720,format=gray" -an -c:v libx264 -crf 32 -preset veryfast -pix_fmt yuv420p -movflags +faststart "$OUT/services-bg.mp4"
  echo "services-bg.mp4 $(size_kb "$OUT/services-bg.mp4") KB"
fi

# --- Reels: 9:16 at 540×960, muted, CRF 28 ---
for n in 1 2 3 4 5 6; do
  if src=$(find_raw "reel-$n") && [ -n "$src" ]; then
    ffmpeg -y -loglevel error -i "$src" \
      -vf "scale=540:960:force_original_aspect_ratio=increase,crop=540:960" -an -c:v libx264 -crf 28 -preset veryfast -pix_fmt yuv420p -movflags +faststart "$OUT/reel-$n.mp4"
    echo "reel-$n.mp4 $(size_kb "$OUT/reel-$n.mp4") KB"
  fi
done

# --- Stills → WebP, max 1600px wide ---
for n in 1 2 3 4; do
  if src=$(find_raw "post-$n") && [ -n "$src" ]; then
    ffmpeg -y -loglevel error -i "$src" -vf "scale='min(1600,iw)':-2" -c:v libwebp -quality 78 "$OUT/post-$n.webp"
    echo "post-$n.webp $(size_kb "$OUT/post-$n.webp") KB"
  fi
done

echo "Done. Now set the matching flags to ready: true in lib/media.ts and run: npm run build"
