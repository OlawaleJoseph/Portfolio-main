import Image from "next/image";
import type { Site } from "@/lib/types";
import styles from "./Team.module.css";

export function Team({ founder }: { founder: Site["founder"] }) {
  return (
    <div className={styles.team}>
      <div className={styles.profile}>
        {founder.photo ? (
          // Source is a 300×300 circular cut-out, so show it round and never larger than that.
          <Image src={founder.photo} alt={founder.name} width={240} height={240} className={styles.portrait} />
        ) : (
          <div className={styles.photo}>
            <span aria-hidden="true">
              {founder.name
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
          </div>
        )}
        <div>
          <h2 className={styles.name}>{founder.name}</h2>
          <p className="muted">{founder.role}</p>
          <ul className={styles.socials}>
            {founder.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.intro}>{founder.intro}</p>

        <h3 className={styles.label}>Founder&apos;s background</h3>
        <ul>
          {founder.roles.map((r) => (
            <li key={r.title} className={styles.role}>
              <span className={styles.period}>{r.period}</span>
              <span className={styles.detail}>
                <strong>{r.title}</strong>
                {r.note && ` ${r.note}`}
                <br />
                <span className="muted">{r.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
