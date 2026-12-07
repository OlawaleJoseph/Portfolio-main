import type { Metadata } from "next";
import Link from "next/link";
import { aiChecklist } from "@/content/ai-shopping";
import styles from "./page.module.css";

const title = "How to make AI find your Shopify products";
const description =
  "Shoppers now ask ChatGPT, Copilot and Google's AI Mode what to buy. An 8-point checklist for getting your Shopify products found, described correctly and bought.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai-shopping" },
  openGraph: { title, description, url: "/ai-shopping", type: "article" },
};

export default function AiShoppingPage() {
  return (
    <article className={`container section ${styles.page}`}>
      <p className="eyebrow">Guide · AI shopping</p>
      <h1 className={`display ${styles.title}`}>How to make AI find your products.</h1>
      <div className={styles.lede}>
        <p>
          More shoppers now start by asking an assistant: &ldquo;find me running shoes for flat feet under
          $150&rdquo;. Through Shopify&apos;s Agentic Storefronts, products in Shopify Catalog can show up in ChatGPT,
          Microsoft Copilot and Google&apos;s AI Mode and Gemini, and in some of those, shoppers can buy without
          leaving the chat.
        </p>
        <p>
          The assistant only knows what your product data tells it. Two stores selling the same dress can get very
          different results: one is recommended with the right price and sizes, the other never comes up. Nobody can
          promise you a placement, but these eight things decide whether you&apos;re in the running.
        </p>
      </div>

      <ol className={styles.list}>
        {aiChecklist.map((item, i) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className={styles.itemTitle}>{item.title}</h2>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.cta}>
        <div>
          <h2 className={styles.ctaTitle}>Want us to check your store?</h2>
          <p>
            Our free checkup now covers AI readiness as well as script tags: we look at your product data, structured
            data and crawler access, and send back a short written report. No call needed.
          </p>
        </div>
        <Link href="/checkup" className="btn">
          Get my free checkup
        </Link>
      </div>
    </article>
  );
}
