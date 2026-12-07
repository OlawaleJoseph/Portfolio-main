import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Findings } from "@/components/Findings";
import { site } from "@/content/site";
import { publishedTeardowns, teardowns } from "@/content/teardowns";
import styles from "./page.module.css";

const title = "Shopify store teardowns";
const description =
  "What real Shopify stores load on their storefronts, anonymised: script tags that stop working on March 1, 2027, duplicate tracking, and what we'd fix first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/teardowns" },
  openGraph: { title, description, url: "/teardowns", type: "article" },
};

// Drafts are visible in `next dev` only, so they can be reviewed before anything about a named brand goes live.
const showDrafts = process.env.NODE_ENV === "development";

export default function TeardownsPage() {
  const items = showDrafts ? teardowns : publishedTeardowns;
  if (items.length === 0) notFound();

  return (
    <article className={`container section ${styles.page}`}>
      <p className="eyebrow">Teardowns</p>
      <h1 className={`display ${styles.title}`}>What real Shopify stores are loading.</h1>
      <p className={styles.lede}>
        Short teardowns of real, well-known storefronts: what still relies on script tags before March 1, 2027,
        what&apos;s loaded twice, and what we&apos;d fix first. Everything comes from the public site on the date
        shown. The stores are anonymised, we haven&apos;t worked with them, and they may have fixed things since.
      </p>

      <nav aria-label="Teardowns" className={styles.toc}>
        {items.map((t) => (
          <a key={t.slug} href={`#${t.slug}`}>
            {t.category}
          </a>
        ))}
      </nav>

      {items.map((t) => (
        <section key={t.slug} id={t.slug} className={styles.teardown} aria-labelledby={`${t.slug}-title`}>
          {t.draft && <p className={styles.draft}>Draft: not shown on the live site until published</p>}
          <p className={styles.meta}>
            {t.category} · inspected {t.inspected}
          </p>
          <h2 id={`${t.slug}-title`} className={styles.brand}>
            {t.name}
          </h2>
          <p className={styles.headline}>{t.headline}</p>

          <dl className={styles.stats}>
            {t.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <Findings items={t.findings} />
          <p className={styles.takeaway}>{t.takeaway}</p>
        </section>
      ))}

      <p className={`muted ${styles.correction}`}>
        Think one of these is your store? Email <a href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll talk
        you through it privately.
      </p>

      <div className={styles.cta}>
        <p>Want the same look at your store? It&apos;s free, written, and stays private.</p>
        <Link href="/checkup" className="btn">
          Get my free checkup
        </Link>
      </div>
    </article>
  );
}
