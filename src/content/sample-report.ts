import type { SampleReport } from "@/lib/types";

/**
 * A real checkup of a live, public Shopify storefront, anonymised. Every number below was measured
 * from the public site on the date shown. Replace with a fresh one when the findings go stale.
 */
export const sampleReport: SampleReport = {
  store: "A US women's fashion boutique running paid social ads",
  inspected: "7 December 2026",
  method:
    "Public storefront only: page source, the script-tag list Shopify injects, the web-pixel config and the network tab in Chrome. No admin access.",
  summary: [
    { label: "Script tags", value: "6" },
    { label: "Break on March 1", value: "1 app" },
    { label: "Duplicates", value: "3 apps" },
    { label: "JS files on the homepage", value: "186" },
    { label: "Third-party script hosts", value: "27" },
  ],
  scriptTags: [
    { app: "Smile.io (loyalty)", role: "Rewards launcher and panel", status: "Script tag only: stops loading March 1" },
    { app: "Snapchat", role: "Ad tracking", status: "Also running as a web pixel: duplicate" },
    { app: "Attentive", role: "SMS sign-up", status: "Also running as an app embed: duplicate" },
    { app: "Bundler", role: "Product bundles", status: "Also running as an app embed: duplicate" },
    { app: "Postscript", role: "SMS on-site SDK", status: "Script tag for the SDK; tracking already on a web pixel" },
    { app: "Microsoft (Bing UET)", role: "Ad tracking", status: "Script tag via Shopify's proxy" },
  ],
  findings: [
    {
      severity: "high",
      title: "The loyalty widget disappears on March 1, 2027",
      evidence:
        "Smile.io is loaded only through a script tag. There is no Smile app embed in the theme. Its one loader file pulls in 23 more JavaScript files, about 141 KB compressed (463 KB uncompressed).",
      fix: "Turn on Smile's app embed in the theme editor on a preview theme, confirm the launcher and points panel work, then delete the script tag. About an hour, including testing.",
    },
    {
      severity: "high",
      title: "Snapchat is probably counting events twice",
      evidence:
        "The same Snapchat pixel ID is loaded by a script tag and by a Snapchat web pixel. Both fire on page view, so ad reporting and Snap's optimisation can see inflated numbers.",
      fix: "Keep the web pixel, which runs sandboxed and respects consent. Delete the script tag and check Snap Events Manager for a drop to a single event per action.",
    },
    {
      severity: "medium",
      title: "Two apps are registered twice",
      evidence:
        "Attentive and Bundler each appear as a script tag and as an app embed. The embeds already do the job, so the script tags are left over from before the apps were updated.",
      fix: "Delete both script tags. Nothing changes for shoppers, and the store is ready for March 1 sooner.",
    },
    {
      severity: "medium",
      title: "A whole jQuery library is loaded for one app",
      evidence:
        "Bundler's script loads jQuery 3.7.1 (29 KB compressed, 85 KB uncompressed). It is the only jQuery on the page, loaded on every page for one widget.",
      fix: "Ask Bundler whether their app embed can run without jQuery, or load the bundle widget only on product and cart pages instead of every page.",
    },
    {
      severity: "medium",
      title: "The homepage asks the phone to do a lot of work",
      evidence:
        "186 JavaScript files from 27 third-party hosts, about 4.7 MB of JavaScript once decompressed, across 449 requests. The largest content painted at 3.9 s and the page finished loading at 16.7 s, measured on fast desktop broadband. Phones on mobile data will be slower.",
      fix: "After the script-tag cleanup, delay non-essential widgets (loyalty, reviews carousel, session recording) until the shopper interacts, and remove apps nobody is using.",
    },
    {
      severity: "low",
      title: "Eight custom pixels running in lax mode",
      evidence:
        "Alongside 21 app web pixels, the store has eight custom pixels with lax privacy settings. Each one is code that someone has to own.",
      fix: "Name each custom pixel's owner and purpose. Merge or remove the ones that duplicate app pixels.",
    },
  ],
  limits: [
    "Code left in the theme by uninstalled apps can only be confirmed with theme access. We list candidates in a real checkup and confirm them on a preview theme.",
    "Custom apps and their API tokens aren't visible from the storefront. If an agency built you a private app, we ask about it.",
  ],
};
