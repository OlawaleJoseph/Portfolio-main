import type { Deadline } from "@/lib/types";
import styles from "./Deadlines.module.css";

/** Dated Shopify platform changes, earliest first. */
export function Deadlines({ items }: { items: Deadline[] }) {
  return (
    <ol className={styles.list}>
      {items.map((d) => (
        <li key={d.iso} className={styles.item}>
          <time dateTime={d.iso} className={styles.date}>
            {d.date}
          </time>
          <strong className={styles.title}>{d.title}</strong>
          <span className="muted">{d.body}</span>
        </li>
      ))}
    </ol>
  );
}
