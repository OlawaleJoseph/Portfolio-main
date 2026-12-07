import type { Metadata } from "next";
import Link from "next/link";
import { sampleReport as r } from "@/content/sample-report";
import styles from "./page.module.css";

const description =
  "A real Shopify script-tag checkup of a live store, anonymised: the apps that break on March 1, 2027, duplicate tracking, and what each fix takes.";

export const metadata: Metadata = {
  title: "Sample script-tag checkup",
  description,
  alternates: { canonical: "/checkup/sample" },
  openGraph: { title: "Sample Shopify script-tag checkup", description, url: "/checkup/sample" },
};

const severityLabel = { high: "Fix before March 1", medium: "Worth fixing", low: "Housekeeping" } as const;

export default function SampleReportPage() {
  return (
    <article className={`container section ${styles.page}`}>
      <p className="eyebrow">Sample checkup · real store, anonymised</p>
      <h1 className={`display ${styles.title}`}>{r.store}</h1>
      <p className={styles.meta}>
        Inspected {r.inspected}. {r.method}
      </p>

      <dl className={styles.summary}>
        {r.summary.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <h2 className={styles.h2}>Script tags on the storefront</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">App</th>
              <th scope="col">What it does</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {r.scriptTags.map((t) => (
              <tr key={t.app}>
                <td>{t.app}</td>
                <td>{t.role}</td>
                <td>{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={styles.h2}>Findings</h2>
      <ol className={styles.findings}>
        {r.findings.map((f, i) => (
          <li key={f.title} className={styles.finding}>
            <div className={styles.findingHead}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.severity} data-severity={f.severity}>
                {severityLabel[f.severity]}
              </span>
            </div>
            <h3 className={styles.findingTitle}>{f.title}</h3>
            <p>
              <strong>What we saw.</strong> {f.evidence}
            </p>
            <p>
              <strong>The fix.</strong> {f.fix}
            </p>
          </li>
        ))}
      </ol>

      <h2 className={styles.h2}>What a public checkup can&apos;t see</h2>
      <ul className={styles.limits}>
        {r.limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>

      <div className={styles.cta}>
        <p>This is what you get for your store: free, written, and with no call required.</p>
        <Link href="/checkup" className="btn">
          Get my free script-tag checkup
        </Link>
      </div>
    </article>
  );
}
