import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Agents() {
  return (
    <section id="agents" className={styles.section}>
      <h2 className={styles.heading}>{messages.heading}</h2>
      <div className={styles.feature}>
        <div
          className={styles.featureImage}
          aria-label="R&D Analysis Agent screenshot"
        />
        <div className={styles.featureContent}>
          <h3 className={styles.featureTitle}>{messages.title}</h3>
          <p className={styles.featureDescription}>{messages.description}</p>
        </div>
      </div>
    </section>
  );
}
