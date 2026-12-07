import type { Contrast, Deadline, Service, Site, Sprint, StackGroup, Step } from "@/lib/types";

export const site: Site = {
  name: "Grajol",
  headlines: [
    "Your Shopify theme is costing you more than it should. We'll show you where.",
    "Some of your Shopify apps may stop loading on March 1, 2027. Find out which.",
    "Shoppers now ask ChatGPT what to buy. Does it know your products exist?",
  ],
  description:
    "We read your store's code before we quote a thing, and the engineer who finds the problem is the one who fixes it. No account managers, no hand-offs.",
  cutoffNote:
    "Shopify stops loading storefront script tags on March 1, 2027. Apps that still rely on them will quietly stop working.",
  kicker: "Founder-led Shopify engineering studio · For brands in the US, UK, Canada & Australia",
  // Add your Cal.com (or similar) link here to make "Book a call" open a calendar.
  bookingUrl: undefined,
  replyTime: "the same working day",
  location: "Lagos, Nigeria",
  email: "team@grajol.com",
  available: true,
  glance: [
    { key: "focus", value: "Shopify themes, apps, CRO & Plus" },
    { key: "base", value: "Lagos, Nigeria · remote" },
    { key: "hours", value: "WAT (UTC+1) · overlaps US mornings and the full UK day" },
    { key: "experience", value: "5+ years in production" },
    { key: "capacity", value: "Two client projects at a time" },
    { key: "replies", value: "Same working day" },
  ],
  founder: {
    name: "Olawale Adedeko",
    role: "Founder & Principal Engineer",
    photo: "/team/olawale-adedeko.png",
    socials: [
      { label: "LinkedIn", url: "https://linkedin.com/in/olawale-adedeko" },
      { label: "GitHub", url: "https://github.com/OlawaleJoseph" },
    ],
    intro:
      "Grajol is led by a senior engineer with over five years of production experience, from banking APIs to high-traffic Shopify Plus storefronts. You work with that engineer directly, not through layers of account management. Grajol is now the founder's full-time work, with no more than two client projects at a time so each one gets proper attention.",
    roles: [
      {
        period: "2022 — 2026",
        title: "Fullstack Web Developer, Latori GmbH",
        note: "",
        body: "Shopify Plus storefronts, headless React / Next.js builds and storefront performance at a German commerce agency.",
      },
      {
        period: "2021 — 2022",
        title: "Software Developer, Ecomexperts",
        body: "Shopify performance optimisation, custom theme sections and landing pages.",
      },
      {
        period: "2020",
        title: "Mentor, Microverse",
        body: "Code reviews and coaching on Git, pair programming and TDD.",
      },
      {
        period: "2018 — 2020",
        title: "Software Developer, Calmerc Global ITech",
        body: "REST APIs and production support for a banking application.",
      },
    ],
  },
};

export const services: Service[] = [
  {
    icon: "layout",
    title: "Theme rebuilds",
    body: "Slow, patched-together themes rebuilt on Online Store 2.0: clean sections your team can edit, and pages that load fast on a phone.",
  },
  {
    icon: "layers",
    title: "App & script-tag cleanup",
    body: "We find the apps and leftover scripts weighing your store down, move what you keep onto app embeds before March 1, 2027, and remove the rest.",
  },
  {
    icon: "chart",
    title: "Conversion optimisation",
    body: "Product, collection and cart pages fixed where shoppers actually drop off, with speed and Core Web Vitals treated as part of conversion.",
  },
  {
    icon: "bag",
    title: "Shopify Plus upgrades",
    body: "Checkout extensibility, Shopify Functions for discount and delivery logic, and B2B or multi-market setup, whether you're moving to Plus or already on it.",
  },
  {
    icon: "spark",
    title: "AI shopping readiness",
    body: "Product data, structured data and store settings that let ChatGPT, Copilot and Google's AI Mode find your products, describe them correctly and send shoppers to buy.",
  },
];

/** Shown under the service cards. */
export const servicesSupporting =
  "Outgrown a theme? We also build headless storefronts on Hydrogen or Next.js, and React apps for what Shopify can't do.";

/** What the free script-tag checkup covers. */
export const checkupItems: string[] = [
  "Every script tag your storefront loads, and which app put it there",
  "Which of those apps already offer an app-embed replacement, and which don't",
  "Leftover code from apps you've already uninstalled",
  "What each script costs in load time on mobile",
  "Tracking that should move to web pixels before the cutoff",
  "Duplicate tracking that inflates your ad numbers",
  "Whether AI shopping assistants can read your product data",
];

/** The fixed-price first engagement. */
export const sprint: Sprint = {
  name: "Cleanup Sprint",
  price: "$950",
  duration: "3–5 working days",
  summary:
    "A fixed-scope, fixed-price fix for the problems the checkup finds. Everything happens on a preview theme, so your live store isn't touched until you approve it.",
  scope: [
    "Move every at-risk script tag onto an app embed or web pixel before March 1, 2027",
    "Remove duplicate tracking and code left behind by uninstalled apps",
    "Fix the two biggest mobile speed problems on your key pages",
    "A before/after report: script count, mobile LCP and INP, PageSpeed score",
  ],
  foundingOffer:
    "Founding clients: the first three stores get 20% off in exchange for permission to publish the before/after numbers and a short named quote.",
};

/** Shopify platform dates that affect storefronts and agency-built apps. Source: shopify.dev. */
export const deadlines: Deadline[] = [
  {
    date: "Jan 1, 2027",
    iso: "2027-01-01",
    title: "Custom apps need an IP allowlist",
    body: "Agency-built custom apps installed on your store must have an IP allowlist, or the agency can't install apps on any store.",
  },
  {
    date: "Jan 15, 2027",
    iso: "2027-01-15",
    title: "Warnings appear in your admin",
    body: "Apps without an IP allowlist or expiring offline tokens get flagged to you in the Shopify admin.",
  },
  {
    date: "Mar 1, 2027",
    iso: "2027-03-01",
    title: "Script tags stop loading",
    body: "Shopify stops injecting script tags into storefronts. Any app still using one disappears from your store.",
  },
  {
    date: "Apr 1, 2027",
    iso: "2027-04-01",
    title: "Non-compliant apps lose API access",
    body: "Admin API requests fail for apps that still lack an IP allowlist or expiring offline tokens.",
  },
];

export const contrast: Contrast[] = [
  { usual: "Your first call is with a salesperson", ours: "Your first call is with the engineer who'll do the work" },
  { usual: "A quote written before anyone opens your theme", ours: "We read your code before we quote" },
  { usual: "Your brief is handed to a developer you never meet", ours: "The person who finds the problem fixes it" },
  { usual: "Updates relayed through an account manager", ours: "Questions answered directly, the same working day" },
];

export const approach: Step[] = [
  { title: "Read", body: "We go through your theme, apps and scripts first, so the quote is based on your actual code." },
  { title: "Scope", body: "Findings become scoped, estimated tickets, so you know what ships and when before work starts." },
  { title: "Fix", body: "Changes ship in short cycles on a preview theme, checked for speed before anything goes live." },
  { title: "Support", body: "Retainers for ongoing features and fixes, from the engineer who already knows your store." },
];

export const stack: StackGroup[] = [
  {
    label: "Commerce",
    items: ["Shopify Plus", "Liquid", "Storefront API", "Hydrogen", "Shopify Functions", "Checkout extensions"],
  },
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Three.js"] },
  { label: "Backend & data", items: ["Node.js", "Ruby on Rails", "GraphQL", "REST", "PostgreSQL", "Prisma"] },
  {
    label: "Quality & delivery",
    items: ["Jest", "RSpec", "Playwright", "GitHub Actions", "Docker", "Vercel", "AWS"],
  },
];
