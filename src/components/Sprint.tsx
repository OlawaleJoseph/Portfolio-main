import Link from "next/link";
import type { Sprint as SprintData } from "@/lib/types";
import styles from "./Sprint.module.css";

export function Sprint({ sprint }: { sprint: SprintData }) {
  return (
    <div className={styles.sprint}>
      <div className={styles.intro}>
        <p className="eyebrow">Start small</p>
        <h2 className="display">
          The {sprint.name}: {sprint.price}, fixed.
        </h2>
        <p className={styles.lede}>{sprint.summary}</p>
        <p className={styles.founding}>{sprint.foundingOffer}</p>
      </div>
      <div className={styles.card}>
        <div className={styles.cardHead}>
          <span className={styles.price}>{sprint.price}</span>
          <span className="muted">{sprint.duration} · fixed scope</span>
        </div>
        <ul className={styles.scope}>
          {sprint.scope.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <Link href="/checkup" className="btn">
          Start with the free checkup
        </Link>
      </div>
    </div>
  );
}
