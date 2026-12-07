/**
 * "How to make AI find your products": the AI-shopping guide. Facts checked against shopify.dev and
 * Shopify's Agentic Storefronts pages in December 2026. Channel lists change; re-check before editing.
 */
export const aiChecklist: { title: string; body: string }[] = [
  {
    title: "Make sure you're in Shopify Catalog",
    body: "Eligible products are listed in Shopify Catalog by default, and that's what AI assistants search. Check the Agentic Storefronts settings in your admin to see which AI channels you're on and whether shoppers can check out there directly.",
  },
  {
    title: "Pick the right product category",
    body: "Assign every product a category from Shopify's standard product taxonomy, then fill in the category metafields it unlocks (colour, size, material, fit). Agents filter on these fields, not on your tags.",
  },
  {
    title: "Add barcodes (GTINs) to your variants",
    body: "A GTIN lets an assistant match your product to the same item elsewhere and trust that it's real. If you make your own products, register barcodes for them.",
  },
  {
    title: "Write descriptions that answer questions",
    body: "Shoppers ask things like \"a linen dress for a summer wedding under $120\". Say what the product is, who it's for, what it's made of, how it fits and how to care for it, in text, not only in images.",
  },
  {
    title: "Keep variants, prices and stock accurate",
    body: "Assistants quote what your catalog says. A missing size, a stale price or an out-of-stock variant that shows as available costs you the sale and the shopper's trust.",
  },
  {
    title: "Fill in your shipping and returns policies",
    body: "Agents answer \"how fast does it ship?\" and \"can I return it?\" from your store policies. Put them in Shopify's policy settings, not only on a theme page.",
  },
  {
    title: "Fix your theme's structured data",
    body: "AI search tools also read your pages directly. Many themes output Product structured data with missing prices, the wrong availability or two conflicting copies. Each product page should describe one product, correctly.",
  },
  {
    title: "Don't block AI crawlers by accident",
    body: "A copied robots.txt rule or a bot-protection setting can stop crawlers like OpenAI's OAI-SearchBot from reading your store. Check what your robots.txt actually allows.",
  },
];
