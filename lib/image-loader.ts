/**
 * next/image loader for the static export. There is no image server, so
 * scripts/make-image-variants.py pre-generates `name-{w}.webp` files and this
 * maps each width next/image asks for to the smallest variant that covers it.
 */
const WIDTHS = [128, 400, 800, 1200, 1600]; // keep in sync with scripts/make-image-variants.py

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/") || !/\.(webp|jpe?g|png)$/i.test(src)) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return src.replace(/\.(webp|jpe?g|png)$/i, `-${w}.webp`);
}
