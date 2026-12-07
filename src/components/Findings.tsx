import type { Finding } from "@/lib/types";
import styles from "./Findings.module.css";

const severityLabel = { high: "Fix before March 1", medium: "Worth fixing", low: "Housekeeping" } as const;

/** Numbered checkup findings: severity, what we saw, and the fix. */
export function Findings({ items }: { items: Finding[] }) {
  return (
    <ol className={styles.findings}>
      {items.map((f, i) => (
        <li key={f.title} className={styles.finding}>
          <div className={styles.head}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.severity} data-severity={f.severity}>
              {severityLabel[f.severity]}
            </span>
          </div>
          <h3 className={styles.title}>{f.title}</h3>
          <p>
            <strong>What we saw.</strong> {f.evidence}
          </p>
          <p>
            <strong>The fix.</strong> {f.fix}
          </p>
        </li>
      ))}
    </ol>
  );
}
