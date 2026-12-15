import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { CONTACT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy | Insights Marketers",
  description: "How Insights Marketers handles the details you send through this page.",
  alternates: { canonical: "/privacy/" },
};

/**
 * DRAFT written from what the page actually does (form fields, attribution,
 * Formspree, Google Tag Manager / Google Ads). The founders should review it,
 * and confirm the retention period, before the page goes live.
 */
const UPDATED = "15 December 2026";

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="t-h3 mb-4 mt-12 text-paper">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-hairline">
        <div className="container-page flex h-[var(--nav-h)] items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center" aria-label="Insights Marketers, back to the main page">
            <Logo className="h-7 md:h-8" />
          </Link>
          <Link href="/" className="flex min-h-11 items-center text-[15px] font-medium text-muted-5 transition-colors duration-200 hover:text-paper">
            ← Back
          </Link>
        </div>
      </header>

      <main className="container-page py-16 md:py-24">
        <article className="t-body mx-auto text-muted-5 [&_a]:text-paper [&_a]:underline [&_a]:underline-offset-2 [&_li]:mt-2 [&_strong]:text-paper [&_ul]:list-disc [&_ul]:pl-6">
          <p className="t-eyebrow mb-6">[ Last updated {UPDATED} ]</p>
          <h1 className="t-h2 mb-8 text-paper">Privacy policy</h1>
          <p>
            This page is run by Insights Marketers, a studio in Kerala, India. This policy explains what we collect when
            you use this page, why, and what you can ask us to do with it.
          </p>

          <H2>What we collect</H2>
          <ul>
            <li>
              <strong>What you type into our forms:</strong> your name, phone number, business name, the service you
              need and your message.
            </li>
            <li>
              <strong>How you found us:</strong> if you arrived from an ad, the ad-click reference and campaign tags in
              the link (such as <code>gclid</code> and <code>utm_source</code>), plus the page address and the site that
              sent you.
            </li>
            <li>
              <strong>Site measurement:</strong> Google Tag Manager records visits and actions such as form submissions,
              WhatsApp taps and call taps, and may set cookies to do so.
            </li>
          </ul>

          <H2>Why we use it</H2>
          <ul>
            <li>To call or message you back about your enquiry.</li>
            <li>To understand which of our ads bring real enquiries, so we spend our budget better.</li>
          </ul>
          <p className="mt-4">We do not sell your details, and we do not add you to a mailing list.</p>

          <H2>Who else handles it</H2>
          <ul>
            <li>
              <strong>Formspree</strong> receives form submissions and forwards them to our email.
            </li>
            <li>
              <strong>Google</strong> (Tag Manager, Google Ads) processes measurement data. You can limit ad
              personalisation at <a href="https://adssettings.google.com" target="_blank" rel="noopener">adssettings.google.com</a>.
            </li>
            <li>
              <strong>WhatsApp</strong>, if you choose to message us there; WhatsApp&apos;s own policy applies.
            </li>
          </ul>

          <H2>How long we keep it</H2>
          {/* TBC: confirm this period with the founders */}
          <p>
            We keep enquiry details only as long as we need them to respond to you and for our normal business records,
            then delete them.
          </p>

          <H2>Your choices</H2>
          <p>
            You can ask us to show you, correct or delete the details we hold about you. Email{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
            <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
          </p>
        </article>
      </main>
    </>
  );
}
