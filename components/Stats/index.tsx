import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Stats() {
  return (
    <section id="results" className={styles.section}>
      <div className={styles.wrapper}>
        <div className={styles.statsCol}>
          {messages.stats.map((stat) => (
            <div key={stat.value} className={styles.stat}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
        <div className={styles.testimonialCol}>
          <div className={styles.testimonialImage} aria-label="Testimonial avatar" />
          <p className={styles.quote}>{messages.testimonial.quote}</p>
          <p className={styles.author}>{messages.testimonial.author}</p>
        </div>
      </div>
    </section>
  );
}
