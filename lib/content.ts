/**
 * ALL page copy lives here. Edit text, swap A/B headlines, confirm facts.
 * Rule: never invent stats, awards or client results. Anything marked
 * `TBC` is waiting for confirmation from the founders.
 */
import { asset } from "@/lib/base-path";

export const CONTACT = {
  phoneDisplay: "+91 70121 51014",
  phoneHref: "tel:+917012151014",
  whatsappHref:
    "https://wa.me/917012151014?text=" +
    encodeURIComponent("Hi Insights Marketers, I'd like to talk about growing my business."),
  email: "dm@insightsmarketers.com",
  social: {
    instagram: "https://www.instagram.com/insightsmarketers/",
    linkedin: "https://www.linkedin.com/company/insights-marketers/",
    facebook: "https://www.facebook.com/insights.marketers",
  },
} as const;

export const NAV = {
  cta: "Get Proposal",
} as const;

export const HERO = {
  badge: "Since 2024 · Kerala",
  /** Default H1. `markWord` is wrapped in the accent mark. */
  headline: { before: "Your ", mark: "Growth", after: ". Our Business." },
  /** Message-match variants for Google Ads (?s=… or utm_term). Wired in Phase 5. */
  variants: {
    brand: { before: "Brands people ", mark: "remember", after: "." },
    ads: { before: "Ads that bring ", mark: "enquiries", after: "." },
  },
  /** A/B alternates for later tests. */
  alternates: ["Be seen. Be chosen.", "Less noise. More business.", "Make your brand matter."],
  sublinePrefix: "A founder-led studio in Kerala for",
  rotatingWords: ["Marketing", "Branding", "Social Media", "Google Ads", "Content"],
  tags: ["Marketing", "Branding", "Social Media"],
  form: {
    title: "Get your growth plan",
    intro: "Tell us how to reach you and what you need help with.",
  },
  secondaryCta: "WhatsApp Us",
  proof: [
    { value: "60+", label: "brands partnered" },
    { value: "2", label: "core pillars" },
    { value: "2", label: "founders on every project" },
  ],
} as const;

export type Client = { name: string; logo?: string };

export const CLIENTS: Client[] = [
  { name: "Beyond Borders", logo: "/images/clients/beyond-borders.webp" },
  { name: "Arena Animation Thrissur", logo: "/images/clients/arena-animation-thrissur.webp" },
  { name: "Arena Animation Thiruvananthapuram", logo: "/images/clients/arena-animation-thiruvananthapuram.webp" },
  { name: "Arena Animation Koramangala", logo: "/images/clients/arena-animation-koramangala.webp" },
  { name: "Arena Animation Kannur", logo: "/images/clients/arena-animation-kannur.webp" },
  { name: "ZICA Calicut", logo: "/images/clients/zica-calicut-smm.webp" },
  { name: "Clear 2 Start", logo: "/images/clients/clear-2-start.webp" },
  { name: "La Via Deux", logo: "/images/clients/la-via-deux-smm.webp" },
  { name: "dHub", logo: "/images/clients/dhub.webp" },
  { name: "Palqar", logo: "/images/clients/palqar.webp" },
  { name: "Golden Hill", logo: "/images/clients/golden-hill.webp" },
  { name: "IKON Engineering", logo: "/images/clients/ikon-engineering.webp" },
  { name: "Dezwell", logo: "/images/clients/dezwell.webp" },
];

export const LOGO_STRIP = {
  caption: "Trusted by growing brands across Kerala & Bengaluru",
} as const;

export const TESTIMONIALS = [
  {
    quote: "The enquiries started coming in faster than our counsellors could call them back.",
    name: "Rafeek",
    company: "Beyond Borders",
  },
  // Two more slots: the founders will supply these.
  null,
  null,
] as const;

export const PAIN = {
  eyebrow: "01 — The problem",
  title: { before: "Your business deserves ", mark: "better", after: "." },
  points: [
    {
      title: "Spending without seeing returns?",
      body: "Your budget should create enquiries, not just likes and impressions.",
      fix: "We track spend against real enquiries and calls, and move budget to what converts.",
    },
    {
      title: "Competitors getting noticed first?",
      body: "A great business means little if customers can't find it.",
      fix: "We put you in front of people searching for what you sell, on Google, Instagram and Facebook.",
    },
    {
      title: "Getting enquiries, but not customers?",
      body: "More leads don't mean more sales. Quality matters.",
      fix: "We aim ads at buyers, not browsers, and shape the offer and form to bring serious enquiries.",
    },
    {
      title: "Tired of chasing your agency?",
      body: "Work directly with the people doing your strategy, creative and execution.",
      fix: "A founder runs your account and answers your calls. No relays.",
    },
  ],
  closing: "We build strategies that turn attention into business.",
} as const;

export const MARQUEE = {
  items: ["Marketing", "Branding", "Social Media", "Mark your signature"],
  srText: "Marketing, branding, social media. Mark your signature.",
} as const;

export const SERVICES = {
  eyebrow: "02 — Services",
  title: { before: "Two disciplines, run as ", mark: "one", after: "." },
  cta: "Find the Right Strategy",
  pillars: [
    {
      id: "marketing",
      name: "Marketing",
      tagline: "Campaigns that convert.",
      items: [
        { name: "Social Media Marketing", benefit: "Consistent posts and reels that keep you top of mind." },
        { name: "Google Ads (SEM)", benefit: "Show up the moment someone searches for what you sell." },
        { name: "SEO", benefit: "Rank for the searches your customers already make." },
        { name: "Content Marketing", benefit: "Content that answers buyers' questions and builds trust." },
        { name: "Video Production", benefit: "Reels and videos that stop the scroll." },
      ],
      cover: "/images/projects/performance-marketing-cover.webp",
      coverAlt: "Performance marketing campaign dashboard for an Insights Marketers client",
    },
    {
      id: "branding",
      name: "Branding",
      tagline: "Identity with intention.",
      items: [
        { name: "Corporate Branding & Identity", benefit: "A name, logo and look people recognise and remember." },
        { name: "Packaging Design", benefit: "Packs that stand out on the shelf and in the photo." },
        { name: "Graphic Design", benefit: "Ads, posts and print that all look like one brand." },
      ],
      cover: "/images/projects/brand-identity.webp",
      coverAlt: "Brand identity system designed by Insights Marketers",
    },
  ],
} as const;

export const WORK = {
  eyebrow: "03 — Work",
  title: "Projects that speak for themselves.",
  // Latest reels from instagram.com/insightsmarketers (downloaded, re-encoded to 540p
  // muted MP4 + a poster frame each). `href` is the reel on Instagram.
  reels: ["Dg-MbXZhO4R", "Dgm9zb-BXor", "DgAZShEhpa_", "DfrxL7SBQgH", "DfkTa6kIO48", "DfcSvvqhhKA"].map((code, i) => ({
    id: `reel-${i + 1}`,
    src: asset(`/media/reel-${i + 1}.mp4`),
    poster: asset(`/media/reel-${i + 1}.webp`),
    href: `https://www.instagram.com/reel/${code}/`,
    label: `Instagram reel ${i + 1} from Insights Marketers`,
  })),
  cases: [
    { client: "Beyond Borders", logo: "/images/clients/beyond-borders.webp", tags: ["Performance Marketing", "SMM"], years: "TBC" },
    { client: "Arena Animation (4 centres)", logo: "/images/clients/arena-animation-thrissur.webp", tags: ["Social Media Management"], years: "TBC" },
  ],
  cta: "Let's Talk About Your Brand",
} as const;

export const WHY = {
  eyebrow: "04 — Why us",
  title: "You work with us. Not an account manager.",
  tabs: [
    {
      id: "founders",
      label: "Founder-led",
      heading: "The founders work on every account.",
      body: "Nived A. Sumithran & Nuhman Daris work on every account. No hand-offs, no juniors relaying messages.",
    },
    {
      id: "testimonials",
      label: "Testimonials",
      heading: "In our clients' words.",
      body: "",
    },
    {
      id: "team",
      label: "One team, 8 disciplines",
      heading: "Marketing and branding under one roof.",
      body: "So your ads, your content and your brand all say the same thing.",
    },
    {
      id: "industries",
      label: "Industries",
      heading: "Who we work with.",
      body: "",
      // TBC: the founders will confirm this list.
      list: [
        "Education & Study Abroad",
        "Animation & Training",
        "Engineering",
        "Real Estate",
        "F&B / Hospitality",
        "Retail",
      ],
    },
  ],
  stats: [
    { value: 60, suffix: "+", label: "brands" },
    { value: 8, suffix: "", label: "disciplines" },
    { value: 2, suffix: "", label: "pillars" },
    { value: 2, suffix: "", label: "founders" },
  ],
} as const;

export const PROCESS = {
  eyebrow: "05 — Process",
  title: "From ambition to action.",
  steps: [
    { name: "Discover", body: "Your business, customers, competitors and goals." },
    { name: "Strategise", body: "A roadmap around your objectives and budget." },
    { name: "Execute", body: "Campaigns, creative and content brought to life." },
    { name: "Optimise", body: "Measure, refine and improve every month." },
  ],
  next: "What happens after you get in touch: a founder calls you within one working day. That call is step 01.",
  cta: "Start With Step 01",
} as const;

export const CONTACT_SECTION = {
  eyebrow: "06 — Contact",
  title: { before: "Talk to the ", mark: "founders", after: "." },
  intro: "Tell us where your business is and where you want it to be. We'll reply within one working day.",
  founders: "Nived A. Sumithran & Nuhman Daris",
  foundersRole: "Founders, Insights Marketers",
  online: "Online now",
  form: {
    name: { label: "Name", autoComplete: "name" },
    phone: { label: "Phone", prefix: "+91", hint: "10-digit mobile number" },
    business: { label: "Business name", autoComplete: "organization" },
    industry: {
      label: "Business type",
      placeholder: "Choose one",
      options: ["Education & Study Abroad", "Animation & Training", "Engineering", "Real Estate", "F&B / Hospitality", "Retail", "Other"],
    },
    privacy: "We'll call you within one working day. No spam, ever.",
    service: {
      label: "Service needed",
      placeholder: "Choose one",
      options: ["Marketing", "Branding", "Both", "Not sure"],
    },
    message: { label: "Message", optional: "Optional" },
    submit: "Get My Growth Plan",
    sending: "Sending…",
    success: "Thanks! We'll call you within one working day.",
    error: "Something went wrong and your details weren't sent. Please try again, or message us on WhatsApp.",
  },
} as const;

export const FAQ = {
  eyebrow: "07 — FAQ",
  title: "Questions, answered.",
  items: [
    {
      q: "How much does digital marketing cost?",
      a: "It depends on goals, scope and ad budget. We build a tailored plan instead of selling fixed packages.",
    },
    {
      q: "How soon will I see results?",
      a: "Google Ads can bring enquiries within days of launch. SEO and brand-building compound over 3–6 months. We set expectations in the first call.",
    },
    {
      q: "Do you work with small businesses?",
      a: "Yes. Most of our clients are growing Kerala businesses and institutes.",
    },
    {
      q: "Can you handle both our marketing and our branding?",
      a: "Yes: social media, Google Ads, SEO, content, video and brand identity, under one team.",
    },
    {
      q: "Who will manage my project?",
      a: "The founders, directly. You won't be handed to an account manager.",
    },
    {
      q: "Do you work outside Kochi?",
      a: "Yes, across Kerala and beyond. We work with brands in Thrissur, Calicut, Kannur, Thiruvananthapuram and Bengaluru.",
    },
    {
      q: "Which industries do you work with?",
      a: "Education and study abroad, animation and training institutes, engineering, real estate, food and hospitality, and retail.",
    },
    // TBC: hidden on the page until the founders confirm the answer.
    { q: "Is there a minimum contract?", a: "TBC", tbc: true },
    { q: "How do you report results?", a: "TBC", tbc: true },
  ],
} as const;

export const FINAL_CTA = {
  title: { before: "Ready to ", mark: "mark your signature", after: "?" },
  primary: "Let's Grow Your Business",
  secondary: "WhatsApp Us",
} as const;

export const FOOTER = {
  line: "You work with us, not an account manager.",
  privacy: "Privacy",
  copyright: "© 2026 Insights Marketers.",
} as const;

export const STICKY = {
  call: "Call",
  whatsapp: "WhatsApp",
  proposal: "Get Proposal",
} as const;
