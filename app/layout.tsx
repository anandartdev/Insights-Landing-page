import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { CONTACT } from "@/lib/content";
import { MEDIA } from "@/lib/media";
import "./globals.css";

/**
 * Inter 4 ships an optical-size axis (opsz). At display sizes it renders the
 * "Inter Display" cut used on insightsmarketers.com, so one variable file
 * covers both families. Headings set `font-variation-settings: "opsz" 32`.
 */
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

/** Runs before first paint: hides [data-reveal] text only if motion is allowed. See globals.css. */
const MOTION_GATE = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion-ok');setTimeout(function(){d.classList.remove('motion-ok')},4000)}}catch(e){}})();`;

/** Google Tag Manager container (one). Set NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX to enable. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** Where the page is hosted. Used for absolute share/canonical URLs. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.insightsmarketers.com";

const TITLE = "Insights Marketers | Founder-led marketing & branding studio in Kerala";
const DESCRIPTION =
  "A founder-led studio in Kerala for marketing and branding: social media, Google Ads, SEO, content and brand identity. You work with us, not an account manager.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  // og.png: 1200×630 share preview (black, "YOUR GROWTH. OUR BUSINESS." with the green mark)
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Insights Marketers",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Insights Marketers: Your growth. Our business." }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.png"] },
};

/**
 * LocalBusiness structured data. Only facts we know: no street address,
 * opening hours or ratings are claimed. (FAQPage JSON-LD lives in Faq.tsx.)
 */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Insights Marketers",
  slogan: "Mark Your Signature",
  description: DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  email: CONTACT.email,
  telephone: "+917012151014",
  foundingDate: "2024",
  founder: [
    { "@type": "Person", name: "Nived A. Sumithran" },
    { "@type": "Person", name: "Nuhman Daris" },
  ],
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  areaServed: ["Kerala", "Bengaluru"],
  knowsAbout: ["Digital marketing", "Google Ads", "SEO", "Social media marketing", "Content marketing", "Video production", "Branding", "Brand identity"],
  sameAs: [CONTACT.social.instagram, CONTACT.social.linkedin, CONTACT.social.facebook],
};

export const viewport: Viewport = {
  themeColor: "#0f0f0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the head script adds .motion-ok to <html> before React hydrates
    <html lang="en-IN" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_GATE }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        {/* The hero poster is the LCP element: fetch it first */}
        {MEDIA.hero.ready && <link rel="preload" as="image" href={MEDIA.hero.poster} fetchPriority="high" />}
      </head>
      <body>
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        {children}
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
