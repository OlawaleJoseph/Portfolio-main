export type ServiceIcon = "bag" | "layers" | "layout" | "chart" | "spark";

export interface Service {
  icon: ServiceIcon;
  title: string;
  body: string;
}

export interface Step {
  title: string;
  body: string;
}

/** One row of the "usual agency route vs. how we work" comparison. */
export interface Contrast {
  usual: string;
  ours: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface Role {
  period: string;
  title: string;
  /** Shown after the title, e.g. "(contract)". */
  note?: string;
  body: string;
}

export interface Site {
  name: string;
  /** Hero headlines; more than one rotates. */
  headlines: string[];
  description: string;
  /** One-line note under the hero buttons. */
  cutoffNote: string;
  /** Short line above the headline. */
  kicker: string;
  /** Calendar link (e.g. Cal.com). While unset, "Book a call" scrolls to the contact form. */
  bookingUrl?: string;
  /** Promise shown next to forms, e.g. "the same working day". */
  replyTime: string;
  location: string;
  email: string;
  available: boolean;
  /** Key/value rows in the hero "studio.config" card. */
  glance: { key: string; value: string }[];
  founder: {
    name: string;
    role: string;
    /** Personal profiles; shown with the founder, not as company channels. */
    socials: { label: string; url: string }[];
    /** Path under /public; a placeholder renders while unset. */
    photo?: string;
    intro: string;
    roles: Role[];
  };
}

/** One dated Shopify platform change, shown in the deadline strip. */
export interface Deadline {
  date: string;
  /** ISO date, for <time dateTime>. */
  iso: string;
  title: string;
  body: string;
}

/** The fixed-scope, fixed-price first engagement. */
export interface Sprint {
  name: string;
  price: string;
  duration: string;
  summary: string;
  scope: string[];
  /** Offer for the first few clients, traded for permission to publish results. */
  foundingOffer: string;
}

export type Severity = "high" | "medium" | "low";

export interface Finding {
  severity: Severity;
  title: string;
  /** What we saw, with the evidence. */
  evidence: string;
  /** What to do about it. */
  fix: string;
}

/** An anonymised checkup of a real, public storefront. */
export interface SampleReport {
  store: string;
  inspected: string;
  method: string;
  summary: { label: string; value: string }[];
  scriptTags: { app: string; role: string; status: string }[];
  findings: Finding[];
  /** What a public-URL checkup can't see, stated plainly. */
  limits: string[];
}

/** A public, dated, anonymised teardown of a real store, built from what its storefront loads. */
export interface Teardown {
  slug: string;
  /** A description, never the brand: "A US menswear brand". */
  name: string;
  category: string;
  inspected: string;
  /** Drafts render in development only, until reviewed. */
  draft: boolean;
  headline: string;
  stats: { label: string; value: string }[];
  findings: Finding[];
  takeaway: string;
}
