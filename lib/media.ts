/**
 * Which media files exist in /public yet. Flip a flag to true once the file
 * is in place and the component swaps its grey placeholder for the real thing.
 */
export const MEDIA = {
  hero: {
    ready: false,
    mp4: "/media/hero.mp4",
    webm: "/media/hero.webm",
    poster: "/media/hero-poster.jpg",
  },
  servicesBg: { ready: false, mp4: "/media/services-bg.mp4" },
  founders: { ready: false, src: "/images/founders.webp" },
  reels: { ready: true }, // /media/reel-1..6.mp4 + .webp posters
  posts: { ready: false }, // /media/post-1..4.webp
  covers: { ready: true }, // /images/projects/*.webp
  clientLogos: { ready: true }, // /images/clients/*.webp
  // Light (#f6f6f6) version of the site logo, made for the dark page
  logo: { ready: true, src: "/images/logo.png", width: 400, height: 120 },
} as const;
