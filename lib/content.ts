/**
 * ALL page copy lives here. Edit text, swap A/B headlines, confirm facts.
 * Rule: never invent stats, awards or client results. Anything marked
 * `TBC` is waiting for confirmation from the founders.
 */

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
  links: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "Get Proposal",
} as const;

export const HERO = {
  badge: "Since 2024 · Kerala",
  /** Default H1. `markWord` is wrapped in the accent mark. */
  headline: { before: "Your ", mark: "Growth", after: ". Our Business." },
  /** Message-match variants for Google Ads (?s=… or utm_term). Wired in Phase 5. */
  variants: {
    web: { before: "Websites that ", mark: "sell", after: "." },
    brand: { before: "Brands people ", mark: "remember", after: "." },
    ads: { before: "Ads that bring ", mark: "enquiries", after: "." },
  },
  /** A/B alternates for later tests. */
  alternates: ["Be seen. Be chosen.", "Less noise. More business.", "Make your brand matter."],
  sublinePrefix: "A founder-led studio in Kerala for",
  rotatingWords: ["Marketing", "Branding", "Websites", "Video", "Apps"],
  tags: ["Marketing", "Branding", "Build"],
  primaryCta: "Let's Grow Your Business",
  secondaryCta: "WhatsApp Us",
  proof: [
    { value: "12+", label: "brands partnered" },
    { value: "3", label: "core pillars" },
    { value: "2", label: "founders on every project" },
  ],
  scrollCue: "Scroll",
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
    },
    {
      title: "Competitors getting noticed first?",
      body: "A great business means little if customers can't find it.",
    },
    {
      title: "Getting enquiries, but not customers?",
      body: "More leads don't mean more sales. Quality matters.",
    },
    {
      title: "Tired of chasing your agency?",
      body: "Work directly with the people doing your strategy, creative and execution.",
    },
  ],
  closing: "We build strategies that turn attention into business.",
} as const;

export const MARQUEE = {
  items: ["Marketing", "Branding", "Build", "Mark your signature"],
  srText: "Marketing, branding, build. Mark your signature.",
} as const;

export const SERVICES = {
  eyebrow: "02 — Services",
  title: { before: "Three disciplines, run as ", mark: "one", after: "." },
  cta: "Find the Right Strategy",
  pillars: [
    {
      id: "marketing",
      name: "Marketing",
      tagline: "Campaigns that convert.",
      items: ["Social Media Marketing", "SEO", "Google Ads (SEM)", "Content Marketing"],
      cover: "/images/projects/performance-marketing-cover.webp",
      coverAlt: "Performance marketing campaign dashboard for an Insights Marketers client",
    },
    {
      id: "branding",
      name: "Branding",
      tagline: "Identity with intention.",
      items: ["Corporate Branding & Identity", "Packaging Design", "Graphic Design"],
      cover: "/images/projects/brand-identity.webp",
      coverAlt: "Brand identity system designed by Insights Marketers",
    },
    {
      id: "build",
      name: "Build",
      tagline: "Platforms built to scale.",
      items: ["Website Development", "Video Production", "App Development", "Automations", "Custom Software"],
      cover: "/images/projects/web-app-development.webp",
      coverAlt: "Web app built by Insights Marketers shown on desktop and mobile",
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
    src: `/media/reel-${i + 1}.mp4`,
    poster: `/media/reel-${i + 1}.webp`,
    href: `https://www.instagram.com/reel/${code}/`,
    label: `Instagram reel ${i + 1} from Insights Marketers`,
  })),
  cases: [
    { client: "Beyond Borders", logo: "/images/clients/beyond-borders.webp", tags: ["Web App", "Performance Marketing", "SMM"], years: "TBC" },
    { client: "Arena Animation (4 centres)", logo: "/images/clients/arena-animation-thrissur.webp", tags: ["Social Media Management"], years: "TBC" },
    { client: "IKON Engineering", logo: "/images/clients/ikon-engineering.webp", tags: ["Website"], years: "TBC" },
    { client: "Dezwell", logo: "/images/clients/dezwell.webp", tags: ["Website"], years: "TBC" },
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
      label: "One team, 12 disciplines",
      heading: "Marketing, branding and build under one roof.",
      body: "So the ads, the brand and the website all agree.",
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
    { value: 12, suffix: "+", label: "brands" },
    { value: 12, suffix: "", label: "disciplines" },
    { value: 3, suffix: "", label: "pillars" },
    { value: 2, suffix: "", label: "founders" },
  ],
} as const;

export const PROCESS = {
  eyebrow: "05 — Process",
  title: "From ambition to action.",
  steps: [
    { name: "Discover", body: "Your business, customers, competitors and goals." },
    { name: "Strategise", body: "A roadmap around your objectives and budget." },
    { name: "Execute", body: "Campaigns, creative and digital builds brought to life." },
    { name: "Optimise", body: "Measure, refine and improve every month." },
  ],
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
    service: {
      label: "Service needed",
      placeholder: "Choose one",
      options: ["Marketing", "Branding", "Website", "Video", "App", "Not sure"],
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
      q: "Can you handle our entire digital presence?",
      a: "Yes: marketing, branding, website, video and apps, under one team.",
    },
    {
      q: "Who will manage my project?",
      a: "The founders, directly. You won't be handed to an account manager.",
    },
    {
      q: "Do you work outside Kochi?",
      a: "Yes, across Kerala and beyond. We work with brands in Thrissur, Calicut, Kannur, Thiruvananthapuram and Bengaluru.",
    },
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
