"""
Pre-generate responsive WebP sizes for every raster image in public/images
and public/media, for the custom next/image loader (lib/image-loader.ts).

  name.webp -> name-128.webp, name-400.webp, name-800.webp, name-1200.webp, name-1600.webp

Widths above the original are saved at the original size, so every variant
the loader can ask for exists. Re-run after adding or replacing images:

  python scripts/make-image-variants.py
"""
import re
import sys
from pathlib import Path

from PIL import Image

WIDTHS = [128, 400, 800, 1200, 1600]  # keep in sync with lib/image-loader.ts
QUALITY = 78
ROOTS = [Path("public/images"), Path("public/media")]
VARIANT = re.compile(r"-(\d+)$")


def main() -> int:
    made = 0
    for root in ROOTS:
        if not root.exists():
            continue
        for src in sorted(root.rglob("*")):
            if src.suffix.lower() not in {".webp", ".jpg", ".jpeg", ".png"}:
                continue
            if VARIANT.search(src.stem) and int(VARIANT.search(src.stem).group(1)) in WIDTHS:
                continue  # already a variant
            with Image.open(src) as im:
                im.load()
                for w in WIDTHS:
                    out = src.with_name(f"{src.stem}-{w}.webp")
                    target = min(w, im.width)
                    h = round(im.height * target / im.width)
                    resized = im if target == im.width else im.resize((target, h), Image.LANCZOS)
                    keep_alpha = resized.mode in ("RGBA", "LA", "P")
                    resized.convert("RGBA" if keep_alpha else "RGB").save(out, "WEBP", quality=QUALITY, method=6)
                    made += 1
    print(f"wrote {made} variants")
    return 0


if __name__ == "__main__":
    sys.exit(main())
