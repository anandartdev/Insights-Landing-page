/**
 * Sub-path the site is served from. Empty for a root domain; set
 * NEXT_PUBLIC_BASE_PATH=/Insights-Landing-page for GitHub Pages
 * (the deploy workflow does this). next.config.ts reads the same variable.
 *
 * Next adds the base path to <Link>, next/font and its own chunks, but not to
 * plain <img>, <video>, <a> or CSS url() values: wrap those with asset().
 * next/image goes through lib/image-loader.ts, which prefixes for itself.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => (path.startsWith("/") ? BASE_PATH + path : path);
