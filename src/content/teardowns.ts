import type { Teardown } from "@/lib/types";

/**
 * Anonymised teardowns of real Shopify stores. Every claim was observed on the public storefront on the
 * `inspected` date (page source, Shopify's injected script-tag list, the web-pixel config and the browser
 * network tab). Never name the store, link to it, or add details that would identify it.
 *
 * `draft: true` hides a teardown in production; drafts only render in `next dev`.
 */
export const teardowns: Teardown[] = [
  {
    slug: "menswear",
    name: "A US menswear brand",
    category: "Menswear",
    inspected: "7 December 2026",
    draft: false,
    headline: "Product reviews are one deadline away from disappearing.",
    stats: [
      { label: "Script tags", value: "7" },
      { label: "App embeds", value: "4" },
      { label: "JS files, product page", value: "171" },
      { label: "Third-party script hosts", value: "26" },
    ],
    findings: [
      {
        severity: "high",
        title: "Stamped reviews load only from a script tag",
        evidence:
          "Product pages show a Stamped.io reviews widget. The only thing loading it is a script tag, and the same tag is registered twice. There is no Stamped app embed in the theme.",
        fix: "Switch on Stamped's theme app extension on a preview theme, check reviews and star ratings render, then delete both script tags.",
      },
      {
        severity: "high",
        title: "NoFraud's device check runs from a script tag",
        evidence:
          "NoFraud's device.js, which fingerprints the shopper's device for fraud screening, loads from a script tag. NoFraud also runs a web pixel; whether that replaces device.js isn't visible from outside the store.",
        fix: "Confirm with NoFraud how device checks work after March 1 and enable whatever replaces device.js before then.",
      },
      {
        severity: "medium",
        title: "One app's script is loaded twice",
        evidence:
          "The theme has its own loader for a customer-experience app's script, and a script tag loads it again. The production bundle is requested twice on a product page.",
        fix: "Keep the theme loader, which is already deferred, and delete the script tag.",
      },
      {
        severity: "medium",
        title: "Two recommendation-app scripts will stop loading",
        evidence: "A product-recommendations app's mini-cart tag and email cart updater both come from script tags.",
        fix: "If the recommendations are still earning their keep, move them to the vendor's current integration. If not, uninstall and delete the tags.",
      },
      {
        severity: "low",
        title: "A Yotpo loyalty tag alongside the theme's own Yotpo loader",
        evidence:
          "The theme already loads Yotpo widgets itself, with logic aimed at the loyalty loader, and a loyalty script tag is still registered.",
        fix: "Check whether the script tag is still needed. If the theme covers it, delete the tag.",
      },
    ],
    takeaway:
      "Seven script tags, and the most visible one is the reviews widget. Star ratings vanishing from product pages after March 1 is the kind of drop nobody traces back to a deprecation notice.",
  },
  {
    slug: "home-bedding",
    name: "A US home and bedding brand",
    category: "Home & bedding",
    inspected: "7 December 2026",
    draft: false,
    headline: "The SMS sign-up is loaded twice today, and won't load at all on March 1.",
    stats: [
      { label: "Script tags", value: "4" },
      { label: "Requests, product page", value: "500" },
      { label: "Third-party script hosts", value: "38" },
      { label: "Custom pixels", value: "17" },
    ],
    findings: [
      {
        severity: "high",
        title: "Attentive's SMS sign-up depends on script tags",
        evidence:
          "Attentive's tag is loaded by script tags, and there is no Attentive app embed in the theme.",
        fix: "Enable Attentive's app embed on a preview theme, confirm the sign-up unit fires, then delete the script tags.",
      },
      {
        severity: "medium",
        title: "The Attentive tag is downloaded twice",
        evidence:
          "The same Attentive script is registered as two separate script tags, and dtag.js is requested twice on a product page.",
        fix: "Fixed by the same change: one app embed, no script tags.",
      },
      {
        severity: "medium",
        title: "A product page talks to 38 third-party script hosts",
        evidence:
          "Loading one product page made 500 requests, with JavaScript from 38 third-party hosts. Each new host costs a connection before anything downloads, which hurts most on mobile.",
        fix: "List every host against the app or team that owns it. Remove what's unused, and delay non-essential widgets until the shopper interacts.",
      },
      {
        severity: "low",
        title: "17 custom pixels on top of 15 app pixels",
        evidence:
          "Alongside 15 app web pixels, the store runs 17 custom pixels. Consent runs through OneTrust, but every custom pixel is still code someone has to own.",
        fix: "Give each custom pixel an owner and a purpose, and merge the ones that duplicate an app pixel.",
      },
      {
        severity: "low",
        title: "Fomo and a telemetry script also use script tags",
        evidence:
          "Fomo's social-proof pop-ups and a third-party telemetry script load from script tags. Fomo already sends events through a web pixel; the pop-ups themselves still need storefront code.",
        fix: "Move Fomo to its app embed if the pop-ups stay, and confirm whether the telemetry script is still in use.",
      },
    ],
    takeaway:
      "Only four script tags, but two of them are the same SMS tool. The fix is small and the downside is large: a missing sign-up unit quietly shrinks the SMS list every day.",
  },
  {
    slug: "apparel",
    name: "A North American apparel brand",
    category: "Apparel",
    inspected: "7 December 2026",
    draft: false,
    headline: "Good loading discipline, but five apps still lean on script tags.",
    stats: [
      { label: "Script tags", value: "6" },
      { label: "App embeds", value: "4" },
      { label: "JS files, product page", value: "210" },
      { label: "Third-party script hosts", value: "22" },
    ],
    findings: [
      {
        severity: "high",
        title: "Five apps lose their storefront code on March 1",
        evidence:
          "Yotpo loyalty, Recharge's widget, a social-login app, AfterShip returns and a redirect app load only from script tags, with no app embed. Credit where it's due: the theme already holds several of them back until they're needed.",
        fix: "Go app by app on a preview theme: enable the app embed where one exists, ask the vendor where it doesn't, and uninstall anything no longer used.",
      },
      {
        severity: "medium",
        title: "Attentive is wired up three different ways",
        evidence:
          "Attentive loads from its app embed, from a script tag, and from a fallback in the theme code that injects the same dtag.js.",
        fix: "Keep the app embed. Delete the script tag and the theme fallback.",
      },
      {
        severity: "medium",
        title: "The Microsoft Ads pixel looks unconfigured",
        evidence:
          "A Microsoft (Bing UET) web pixel is installed, but its tag ID is set to \"-1\", a placeholder rather than a real UET tag.",
        fix: "Add the real UET tag ID in the Microsoft channel, or remove the pixel if Microsoft Ads isn't in use.",
      },
      {
        severity: "low",
        title: "Check which products rely on the Recharge widget",
        evidence:
          "Recharge's widget loads from a script tag. The product we checked had no subscription option, so it may only matter on some products.",
        fix: "If any product sells on subscription through this widget, move it to Recharge's theme app extension before March 1.",
      },
    ],
    takeaway:
      "The theme already holds third-party scripts back until they're needed, which most stores don't. What's left is mostly tidy-up: script tags that never got migrated, and one ad pixel that's installed but not pointed anywhere.",
  },
];

export const publishedTeardowns = teardowns.filter((t) => !t.draft);
